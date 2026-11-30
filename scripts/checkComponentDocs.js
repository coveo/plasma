import {readdirSync, readFileSync} from 'node:fs';
import {basename, dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Checks that component guidance has a single source.
 *
 * Specs in packages/llms/src/components/ hold the guidance: a `# Guidelines` section, rendered on the
 * Storybook Docs page and served to agents, and a `# API reference` section for agents only.
 * Storybook pages render the spec through the ComponentIntro and ComponentGuidelines blocks and must
 * not hand-write their own copy.
 *
 * Usage: `pnpm component-docs:check`
 */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPECS_DIR = join(ROOT, 'packages/llms/src/components');
const PAGES_DIR = join(ROOT, 'packages/storybook/src/components');

// Section indexes and Foundations pages, not components.
const NON_COMPONENT_SPECS = new Set(['ComponentsOverview']);
const NON_COMPONENT_PAGES = new Set(['ComponentsOverview.mdx']);
const NON_COMPONENT_DIRS = [join(PAGES_DIR, 'foundation')];

const REQUIRED_GUIDELINES = ['Overview', 'When to use', 'When not to use', 'Best practices'];
const RFC_2119 = /\b(MUST|SHOULD|MAY|REQUIRED|RECOMMENDED|OPTIONAL)\b/;

const errors = [];
const fail = (file, message) => errors.push(`${relative(ROOT, file)}: ${message}`);

/** Splits Markdown into sections at the given heading level, skipping code fences. */
const splitSections = (markdown, level) => {
    const marker = `${'#'.repeat(level)} `;
    const sections = new Map();
    let current;
    let inFence = false;
    for (const line of markdown.split('\n')) {
        if (line.trimStart().startsWith('```')) inFence = !inFence;
        if (!inFence && line.startsWith(marker)) {
            current = line.slice(marker.length).trim();
            sections.set(current, []);
        } else if (current !== undefined) {
            sections.get(current).push({line, inFence});
        }
    }
    return sections;
};

const stripFrontmatter = (raw) => raw.replace(/^﻿?---\n[\s\S]*?\n---\n/, '');

const checkSpec = (file) => {
    const raw = readFileSync(file, 'utf8');
    if (!/^﻿?---\n[\s\S]*?^description: .+$/m.test(raw)) fail(file, 'frontmatter has no `description`');

    const top = splitSections(stripFrontmatter(raw), 1);
    const guidelines = top.get('Guidelines');
    const api = top.get('API reference');
    if (!guidelines) fail(file, 'missing `# Guidelines`');
    if (!api) fail(file, 'missing `# API reference`');
    const keys = [...top.keys()];
    if (keys[0] !== 'Guidelines' || keys[1] !== 'API reference' || keys.length !== 2) {
        fail(
            file,
            `top-level headings must be exactly \`# Guidelines\` then \`# API reference\`, found: ${keys.join(', ')}`,
        );
    }

    if (api) {
        const apiText = api.map(({line}) => line).join('\n');
        if (!/^## Props$/m.test(apiText)) fail(file, '`# API reference` has no `## Props`');
    }
    if (!guidelines) return;

    const text = guidelines.map(({line}) => line).join('\n');
    const sections = splitSections(text, 2);
    if (!sections.has('Deprecation')) {
        for (const name of REQUIRED_GUIDELINES) {
            if (!sections.has(name)) fail(file, `\`# Guidelines\` has no \`## ${name}\``);
        }
    }

    guidelines.forEach(({line, inFence}) => {
        if (inFence) return;
        // Ignore inline code before checking prose.
        const prose = line.replace(/`[^`]*`/g, '');
        const keyword = prose.match(RFC_2119);
        if (keyword)
            fail(
                file,
                `\`# Guidelines\` uses the RFC 2119 keyword "${keyword[1]}"; write "Always"/"Never" or plain advice: ${line.trim()}`,
            );
        if (/<\/?[A-Za-z]/.test(prose))
            fail(
                file,
                `\`# Guidelines\` has a bare tag outside backticks, which Storybook parses as HTML: ${line.trim()}`,
            );
        if (prose.includes('{{BASE_URL}}'))
            fail(file, '`# Guidelines` uses `{{BASE_URL}}`, which Storybook does not substitute');
        if (prose.includes('—')) fail(file, `\`# Guidelines\` uses an em dash: ${line.trim()}`);
    });
};

const listFiles = (dir, extension) =>
    readdirSync(dir, {withFileTypes: true, recursive: true})
        .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
        .map((entry) => join(entry.parentPath, entry.name));

const specNames = new Set(listFiles(SPECS_DIR, '.md').map((file) => basename(file, '.md')));

for (const name of specNames) {
    if (!NON_COMPONENT_SPECS.has(name)) checkSpec(join(SPECS_DIR, `${name}.md`));
}

for (const file of listFiles(PAGES_DIR, '.mdx')) {
    if (NON_COMPONENT_PAGES.has(basename(file)) || NON_COMPONENT_DIRS.some((dir) => file.startsWith(dir))) continue;
    const page = readFileSync(file, 'utf8');
    for (const heading of ['## Overview', '## Guidelines']) {
        if (new RegExp(`^${heading}\\s*$`, 'm').test(page)) {
            fail(file, `hand-written \`${heading}\`; edit the spec in packages/llms/src/components/ instead`);
        }
    }
    for (const block of ['ComponentIntro', 'ComponentGuidelines']) {
        const match = page.match(new RegExp(`<${block} of="([^"]+)"`));
        if (!match) fail(file, `does not render \`<${block} of="..." />\``);
        else if (!specNames.has(match[1]))
            fail(file, `\`<${block} of="${match[1]}" />\` names no spec in packages/llms/src/components/`);
    }
}

if (errors.length) {
    console.error(`✗ Component docs check failed:\n\n${errors.map((error) => `  ${error}`).join('\n')}\n`);
    console.error('See the plasma-component-docs skill (.claude/skills/plasma-component-docs/references/format.md).');
    process.exit(1);
}
console.log(
    `✓ ${specNames.size - NON_COMPONENT_SPECS.size} component specs and their Storybook pages share one source.`,
);
