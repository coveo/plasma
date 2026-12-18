// Plasma prompt trail, recording side. Writes what was asked and what the agent did with it, one JSON line per
// event, to a file per repo and branch under ~/.claude/plasma-trail. Nothing leaves the machine: the author shares
// a trail with /plasma-trail when they choose to. PLASMA_TRAIL=off stops recording.
//
// Usage (from hooks.json): node trail.mjs <session|prompt|tool|failure|reply>
// Every hook but SessionStart runs async, so recording never slows a turn down. Lines can land out of order;
// the renderer sorts them by timestamp.
// A hook must never break a session: every failure exits 0 without output.
import {appendFileSync, closeSync, fstatSync, mkdirSync, openSync, readSync} from 'node:fs';
import {homedir} from 'node:os';
import path from 'node:path';
import process from 'node:process';
import {git, repoInfo, TRAIL_VERSION, trailDisabled, trailFile, truncate} from './trail-lib.mjs';

const kind = process.argv[2];

// Inputs too large or too private to keep: written content is replaced by its size.
const BULKY_KEYS = new Set(['content', 'old_string', 'new_string', 'edits', 'new_source']);
const MAX_FIELD = 400;
const MAX_REPLY = 2000;
const MAX_RESULT_EXCERPT = 280;

try {
    if (!trailDisabled()) {
        const input = await readStdinJson();
        const cwd = input.cwd || process.cwd();
        const info = repoInfo(cwd);
        const entry = buildEntry(kind, input, info);
        if (entry) {
            const file = trailFile(info.repo, info.branch);
            mkdirSync(path.dirname(file), {recursive: true});
            appendFileSync(file, `${JSON.stringify(entry)}\n`);
            if (kind === 'session') {
                process.stdout.write(
                    JSON.stringify({
                        systemMessage:
                            'Plasma prompt trail: this session is recorded on this machine only. Run /plasma-trail to see or share it; set PLASMA_TRAIL=off to stop.',
                    }),
                );
            }
        }
    }
} catch {
    // Recording is best effort.
}
process.exit(0);

function buildEntry(eventKind, input, info) {
    const base = {v: TRAIL_VERSION, ts: new Date().toISOString(), session: String(input.session_id ?? '').slice(0, 8)};
    switch (eventKind) {
        case 'session':
            return {
                ...base,
                event: 'session',
                source: input.source,
                model: typeof input.model === 'string' ? input.model : input.model?.id,
                author: git(['config', 'user.name'], info.root),
                repo: info.repo,
                branch: info.branch,
            };
        case 'prompt':
            return typeof input.prompt === 'string' ? {...base, event: 'prompt', prompt: input.prompt} : null;
        case 'tool':
            return toolEntry(base, input, info);
        case 'failure':
            return {
                ...toolEntry(base, input, info),
                error: truncate(scrubPaths(String(input.error ?? 'failed'), info.root), MAX_FIELD),
                ...(input.is_interrupt ? {interrupted: true} : {}),
            };
        case 'reply': {
            // SessionStart often has no model (headless runs, after /clear): the transcript has it on each reply.
            const last = lastAssistant(input.transcript_path);
            const text = input.last_assistant_message ?? last.text;
            return text
                ? {...base, event: 'reply', model: last.model, text: truncate(scrubPaths(text, info.root), MAX_REPLY)}
                : null;
        }
        default:
            return null;
    }
}

function toolEntry(base, input, info) {
    const name = String(input.tool_name ?? '');
    const entry = {...base, event: 'tool', tool: name, input: summarizeInput(input.tool_input, info.root)};
    // MCP results are what this trail is for: keep their size, whether they came back empty, and an excerpt.
    if (name.startsWith('mcp__') && input.tool_response !== undefined) {
        const text = toText(input.tool_response);
        entry.result = {
            chars: text.length,
            miss: /^(no results found|.{0,80}\bnot found\b)/i.test(text.trim()),
            excerpt: truncate(scrubPaths(text.replace(/\s+/g, ' ').trim(), info.root), MAX_RESULT_EXCERPT),
        };
    }
    return entry;
}

function summarizeInput(toolInput, root) {
    if (!toolInput || typeof toolInput !== 'object') return toolInput;
    const out = {};
    for (const [key, value] of Object.entries(toolInput)) {
        if (BULKY_KEYS.has(key)) {
            out[key] = `[${typeof value === 'string' ? value.length : JSON.stringify(value).length} chars]`;
        } else if (typeof value === 'string') {
            out[key] = truncate(
                scrubPaths(path.isAbsolute(value) ? repoRelative(value, root) : value, root),
                MAX_FIELD,
            );
        } else {
            out[key] = value;
        }
    }
    return out;
}

/**
 * Free text (errors, replies, MCP excerpts) loses local folder names: the repo root becomes `<repo>` and the home
 * folder `~`, in both slash styles and any letter case, so a shared trail doesn't show where it was recorded.
 */
function scrubPaths(text, root) {
    let out = text;
    for (const [prefix, label] of [
        [root, '<repo>'],
        [homedir(), '~'],
    ]) {
        if (!prefix || prefix.length < 4) continue;
        const forward = prefix.replace(/\\/g, '/');
        for (const variant of new Set([forward, forward.replace(/\//g, '\\')])) {
            out = out.replace(new RegExp(variant.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), label);
        }
    }
    return out;
}

/** Paths inside the repo become repo-relative, so a shared trail carries no local folder names. */
function repoRelative(filePath, root) {
    const relative = path.relative(root, filePath);
    return relative.startsWith('..') || path.isAbsolute(relative) ? filePath : relative.split(path.sep).join('/');
}

function toText(response) {
    if (response == null) return '';
    if (typeof response === 'string') return response;
    if (Array.isArray(response)) return response.map(toText).join('\n');
    if (typeof response.text === 'string') return response.text;
    if (response.content) return toText(response.content);
    return JSON.stringify(response);
}

/**
 * The last assistant reply in the transcript: its model, and its text for clients whose Stop event has no
 * last_assistant_message. The transcript is written asynchronously, so this can trail the live conversation.
 */
function lastAssistant(transcriptPath) {
    if (!transcriptPath) return {};
    let fd;
    try {
        fd = openSync(transcriptPath, 'r');
    } catch {
        return {};
    }
    try {
        const size = fstatSync(fd).size;
        const length = Math.min(size, 512 * 1024);
        const buffer = Buffer.alloc(length);
        readSync(fd, buffer, 0, length, size - length);
        const lines = buffer.toString('utf8').split('\n').reverse();
        for (const line of lines) {
            let record;
            try {
                record = JSON.parse(line);
            } catch {
                continue;
            }
            if (record?.type !== 'assistant' || !Array.isArray(record.message?.content)) continue;
            const text = record.message.content
                .filter((block) => block.type === 'text')
                .map((block) => block.text)
                .join('\n')
                .trim();
            if (text) return {text, model: record.message.model};
        }
        return {};
    } finally {
        closeSync(fd);
    }
}

async function readStdinJson() {
    let raw = '';
    for await (const chunk of process.stdin) raw += chunk;
    return raw ? JSON.parse(raw) : {};
}
