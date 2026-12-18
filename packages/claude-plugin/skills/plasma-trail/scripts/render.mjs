// Plasma prompt trail, reading side: renders a branch's trail as Markdown (or JSON) for its author to read or share.
// Usage: node render.mjs [--repo <name>] [--branch <name>] [--session <id>] [--format md|json] [--list]
// Defaults: the repo and branch of the current folder, every session, Markdown.
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import {parseArgs} from 'node:util';
import {repoInfo, trailDir, trailFile, truncate} from '../../../hooks/trail-lib.mjs';

const {values: args} = parseArgs({
    options: {
        repo: {type: 'string'},
        branch: {type: 'string'},
        session: {type: 'string'},
        format: {type: 'string', default: 'md'},
        list: {type: 'boolean', default: false},
    },
});

if (args.list) {
    process.stdout.write(listTrails());
    process.exit(0);
}

const here = repoInfo(process.cwd());
const repo = args.repo ?? here.repo;
const branch = args.branch ?? here.branch;
const file = trailFile(repo, branch);

if (!existsSync(file)) {
    process.stderr.write(
        `No trail for ${repo} @ ${branch} (looked in ${file}). Run with --list to see recorded trails.\n`,
    );
    process.exit(1);
}

const entries = readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => {
        try {
            return JSON.parse(line);
        } catch {
            return null;
        }
    })
    .filter((entry) => entry && (!args.session || entry.session.startsWith(args.session)))
    // Hooks run async, so lines can land out of order. The sort is stable for equal timestamps.
    .sort((a, b) => String(a.ts).localeCompare(String(b.ts)));

// A session that never got a prompt (a run that failed at start) has nothing to show.
const sessions = groupSessions(entries).filter((session) => session.turns.length > 0);

if (args.format === 'json') {
    process.stdout.write(`${JSON.stringify({repo, branch, sessions}, null, 2)}\n`);
} else {
    process.stdout.write(renderMarkdown(repo, branch, sessions));
}

/** Sessions in first-seen order, each split into turns: a prompt, the tools it led to, the reply. */
function groupSessions(list) {
    const byId = new Map();
    for (const entry of list) {
        if (!byId.has(entry.session)) byId.set(entry.session, {id: entry.session, meta: null, turns: []});
        const session = byId.get(entry.session);
        if (entry.event === 'session') {
            session.meta ??= entry;
            continue;
        }
        if (entry.event === 'prompt' || session.turns.length === 0) {
            session.turns.push({
                ts: entry.ts,
                prompt: entry.event === 'prompt' ? entry.prompt : null,
                tools: [],
                reply: null,
                model: null,
            });
            if (entry.event === 'prompt') continue;
        }
        const turn = session.turns.at(-1);
        if (entry.event === 'tool') turn.tools.push(entry);
        if (entry.event === 'reply') {
            turn.reply = entry.text;
            turn.model = entry.model ?? null;
        }
    }
    return [...byId.values()];
}

function isDsCall(tool) {
    return /^mcp__(plugin_[\w-]+_)?(plasma|mantine)__/.test(tool.tool);
}

function isUiEdit(tool) {
    return /^(Edit|Write|MultiEdit)$/.test(tool.tool) && /\.(tsx|jsx|css|scss)$/.test(tool.input?.file_path ?? '');
}

function stats(list) {
    const turns = list.flatMap((session) => session.turns);
    const dsCalls = turns.flatMap((turn) => turn.tools.filter(isDsCall));
    return {
        sessions: list.length,
        prompts: turns.filter((turn) => turn.prompt).length,
        dsCalls: dsCalls.length,
        misses: dsCalls.filter((tool) => tool.result?.miss || tool.error).length,
        uiTurnsWithoutDs: turns.filter((turn) => turn.tools.some(isUiEdit) && !turn.tools.some(isDsCall)).length,
    };
}

function renderMarkdown(repoName, branchName, list) {
    const s = stats(list);
    const lines = [
        `<details><summary>Prompt trail · ${repoName} @ ${branchName} · ${count(s.prompts, 'prompt')} · ${count(s.dsCalls, 'Plasma/Mantine MCP call')}</summary>`,
        '',
        `- Sessions: ${s.sessions}`,
        `- Plasma/Mantine MCP calls: ${s.dsCalls}, of which empty, not found or failed: ${s.misses}`,
        `- Turns that edited UI files without any Plasma/Mantine MCP call: ${s.uiTurnsWithoutDs}`,
        '',
    ];
    for (const session of list) {
        const meta = session.meta ?? {};
        const model = meta.model ?? session.turns.find((turn) => turn.model)?.model;
        const head = [`Session ${session.id}`, time(session.turns[0]?.ts ?? meta.ts, true), meta.author, model];
        lines.push(`### ${head.filter(Boolean).join(' · ')}`, '');
        for (const turn of session.turns) {
            lines.push(
                turn.prompt
                    ? `**${time(turn.ts)}** › ${quote(turn.prompt)}`
                    : `**${time(turn.ts)}** (no prompt recorded)`,
            );
            const flags = [];
            if (turn.tools.some(isUiEdit) && !turn.tools.some(isDsCall))
                flags.push('⚠ UI edited without a Plasma/Mantine MCP call');
            for (const flag of flags) lines.push(`- ${flag}`);
            // ToolSearch only loads deferred tool definitions: kept in the data, left out of the summary.
            for (const tool of turn.tools.filter((t) => t.tool !== 'ToolSearch')) lines.push(`- ${describeTool(tool)}`);
            if (turn.reply) lines.push('', `> ${quote(truncate(turn.reply, 400))}`);
            lines.push('');
        }
    }
    lines.push('</details>', '');
    return lines.join('\n');
}

function describeTool(tool) {
    const failed = tool.error ? ` → **failed**: ${quote(truncate(tool.error, 160))}` : '';
    const mcp = /^mcp__(?:plugin_[\w-]+?_)?([^_]+)__(.+)$/.exec(tool.tool);
    if (mcp) {
        const [, server, name] = mcp;
        const result = tool.result
            ? tool.result.miss
                ? ' → **no match**'
                : ` → ${tool.result.chars.toLocaleString('en-US')} chars`
            : '';
        return `\`${server} · ${name}\` \`${JSON.stringify(tool.input ?? {})}\`${result}${failed}`;
    }
    const input = tool.input ?? {};
    const target =
        input.file_path ?? input.path ?? input.command ?? input.pattern ?? input.skill ?? input.url ?? input.query;
    return `${target ? `${tool.tool} \`${truncate(String(target), 120)}\`` : tool.tool}${failed}`;
}

function count(n, noun) {
    return `${n} ${noun}${n === 1 ? '' : 's'}`;
}

/** Keeps a prompt on one Markdown line and stops it from closing the <details> block. */
function quote(text) {
    return text.replace(/\s*\n\s*/g, ' ⏎ ').replace(/<\/details>/gi, '&lt;/details&gt;');
}

function time(ts, withDate = false) {
    if (!ts) return '';
    const date = new Date(ts);
    const pad = (n) => String(n).padStart(2, '0');
    const clock = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    return withDate ? `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${clock}` : clock;
}

function listTrails() {
    const dir = trailDir();
    if (!existsSync(dir)) return `No trails recorded yet (${dir}).\n`;
    const rows = [];
    for (const repoDir of readdirSync(dir, {withFileTypes: true}).filter((d) => d.isDirectory())) {
        for (const name of readdirSync(path.join(dir, repoDir.name)).filter((n) => n.endsWith('.jsonl'))) {
            rows.push(`${repoDir.name} @ ${name.replace(/\.jsonl$/, '')}`);
        }
    }
    return rows.length ? `${rows.join('\n')}\n` : `No trails recorded yet (${dir}).\n`;
}
