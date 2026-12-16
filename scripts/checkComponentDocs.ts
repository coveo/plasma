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

/** A line of Markdown, and whether it sits inside a fenced code block. */
interface SectionLine {
    line: string;
    inFence: boolean;
}

/** Section title → the lines under it, up to the next heading of the same level. */
type Sections = Map<string, SectionLine[]>;

type Guideline = 'Overview' | 'When to use' | 'When not to use' | 'Best practices';
type SpecBlock = 'ComponentIntro' | 'ComponentGuidelines';
type HandWrittenHeading = 'Guidelines' | Guideline | 'Deprecation' | 'Content guidelines';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPECS_DIR = join(ROOT, 'packages/llms/src/components');
const PAGES_DIR = join(ROOT, 'packages/storybook/src/components');

// Section indexes and Foundations pages, not components.
const NON_COMPONENT_SPECS: ReadonlySet<string> = new Set(['ComponentsOverview']);
const NON_COMPONENT_PAGES: ReadonlySet<string> = new Set(['ComponentsOverview.mdx']);
const NON_COMPONENT_DIRS: readonly string[] = [join(PAGES_DIR, 'foundation')];

const REQUIRED_GUIDELINES: readonly Guideline[] = ['Overview', 'When to use', 'When not to use', 'Best practices'];
const SPEC_BLOCKS: readonly SpecBlock[] = ['ComponentIntro', 'ComponentGuidelines'];
// `##` headings that only the spec may write: the `# Guidelines` wrapper and its standard sections.
const HAND_WRITTEN_HEADINGS: readonly HandWrittenHeading[] = [
    'Guidelines',
    'Deprecation',
    ...REQUIRED_GUIDELINES,
    'Content guidelines',
];
const RFC_2119 = /\b(MUST|SHOULD|MAY|REQUIRED|RECOMMENDED|OPTIONAL)\b/;
const FRONTMATTER = /^﻿?---\n[\s\S]*?\n---\n/;
const FRONTMATTER_DESCRIPTION = /^﻿?---\n[\s\S]*?^description: .+$/m;

const errors: string[] = [];
const fail = (file: string, message: string): void => {
    errors.push(`${relative(ROOT, file)}: ${message}`);
};

/** Splits Markdown into sections at the given heading level, skipping code fences. */
const splitSections = (markdown: string, level: number): Sections => {
    const marker = `${'#'.repeat(level)} `;
    const sections: Sections = new Map();
    let current: SectionLine[] | undefined;
    let inFence = false;
    for (const line of markdown.split('\n')) {
        if (line.trimStart().startsWith('```')) inFence = !inFence;
        if (!inFence && line.startsWith(marker)) {
            current = [];
            sections.set(line.slice(marker.length).trim(), current);
        } else {
            current?.push({line, inFence});
        }
    }
    return sections;
};

const joinLines = (lines: readonly SectionLine[]): string => lines.map(({line}) => line).join('\n');

/** Flags prose in `# Guidelines` that breaks the shared Storybook rendering or the writing style. */
const checkGuidelineProse = (file: string, {line, inFence}: SectionLine): void => {
    if (inFence) return;
    // Ignore inline code before checking prose.
    const prose = line.replace(/`[^`]*`/g, '');
    const keyword = RFC_2119.exec(prose);
    if (keyword) {
        fail(
            file,
            `\`# Guidelines\` uses the RFC 2119 keyword "${keyword[1]}"; write "Always"/"Never" or plain advice: ${line.trim()}`,
        );
    }
    if (/<\/?[A-Za-z]/.test(prose)) {
        fail(file, `\`# Guidelines\` has a bare tag outside backticks, which Storybook parses as HTML: ${line.trim()}`);
    }
    if (prose.includes('{{BASE_URL}}')) {
        fail(file, '`# Guidelines` uses `{{BASE_URL}}`, which Storybook does not substitute');
    }
    if (prose.includes('—')) {
        fail(file, `\`# Guidelines\` uses an em dash: ${line.trim()}`);
    }
};

const checkSpec = (file: string): void => {
    const raw = readFileSync(file, 'utf8');
    if (!FRONTMATTER_DESCRIPTION.test(raw)) fail(file, 'frontmatter has no `description`');

    const top = splitSections(raw.replace(FRONTMATTER, ''), 1);
    const guidelines = top.get('Guidelines');
    const api = top.get('API reference');
    if (!guidelines) fail(file, 'missing `# Guidelines`');
    if (!api) fail(file, 'missing `# API reference`');
    const headings = [...top.keys()];
    if (headings.length !== 2 || headings[0] !== 'Guidelines' || headings[1] !== 'API reference') {
        fail(
            file,
            `top-level headings must be exactly \`# Guidelines\` then \`# API reference\`, found: ${headings.join(', ')}`,
        );
    }

    if (api && !/^## Props$/m.test(joinLines(api))) fail(file, '`# API reference` has no `## Props`');
    if (!guidelines) return;

    const sections = splitSections(joinLines(guidelines), 2);
    if (!sections.has('Deprecation')) {
        for (const name of REQUIRED_GUIDELINES) {
            if (!sections.has(name)) fail(file, `\`# Guidelines\` has no \`## ${name}\``);
        }
    }

    for (const sectionLine of guidelines) checkGuidelineProse(file, sectionLine);
};

const checkPage = (file: string, specNames: ReadonlySet<string>): void => {
    const page = readFileSync(file, 'utf8');
    const headings = splitSections(page, 2);
    for (const heading of HAND_WRITTEN_HEADINGS) {
        if (headings.has(heading)) {
            fail(file, `hand-written \`## ${heading}\`; edit the spec in packages/llms/src/components/ instead`);
        }
    }
    for (const block of SPEC_BLOCKS) {
        const spec = new RegExp(`<${block} of="([^"]+)"`).exec(page)?.[1];
        if (spec === undefined) {
            fail(file, `does not render \`<${block} of="..." />\``);
        } else if (!specNames.has(spec)) {
            fail(file, `\`<${block} of="${spec}" />\` names no spec in packages/llms/src/components/`);
        }
    }
};

const isComponentPage = (file: string): boolean =>
    !NON_COMPONENT_PAGES.has(basename(file)) && !NON_COMPONENT_DIRS.some((dir) => file.startsWith(dir));

const listFiles = (dir: string, extension: string): string[] =>
    readdirSync(dir, {withFileTypes: true, recursive: true})
        .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
        .map((entry) => join(entry.parentPath, entry.name));

const specNames: ReadonlySet<string> = new Set(listFiles(SPECS_DIR, '.md').map((file) => basename(file, '.md')));

for (const name of specNames) {
    if (!NON_COMPONENT_SPECS.has(name)) checkSpec(join(SPECS_DIR, `${name}.md`));
}
for (const file of listFiles(PAGES_DIR, '.mdx').filter(isComponentPage)) {
    checkPage(file, specNames);
}

if (errors.length > 0) {
    console.error(`✗ Component docs check failed:\n\n${errors.map((error) => `  ${error}`).join('\n')}\n`);
    console.error('See the plasma-component-docs skill (.claude/skills/plasma-component-docs/references/format.md).');
    process.exit(1);
}
console.log(
    `✓ ${specNames.size - NON_COMPONENT_SPECS.size} component specs and their Storybook pages share one source.`,
);
