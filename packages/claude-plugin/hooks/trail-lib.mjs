// Shared helpers for the Plasma prompt trail: the recording hook (hooks/trail.mjs) and the renderer
// (skills/plasma-trail/scripts/render.mjs). Node standard library only: the plugin has no install step.
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';
import path from 'node:path';
import process from 'node:process';

export const TRAIL_VERSION = 1;

/** Where trails live: PLASMA_TRAIL_DIR, else ~/.claude/plasma-trail. Never inside the project. */
export const trailDir = () => process.env.PLASMA_TRAIL_DIR || path.join(homedir(), '.claude', 'plasma-trail');

/** PLASMA_TRAIL=off (or 0, false, no) stops recording. */
export const trailDisabled = () => /^(off|0|false|no)$/i.test(process.env.PLASMA_TRAIL ?? '');

export const git = (args, cwd) => {
    const result = spawnSync('git', args, {cwd, encoding: 'utf8', windowsHide: true});
    return result.status === 0 ? result.stdout.trim() : null;
};

/** Repo folder name, branch and root for a working directory. Outside Git: the folder name and "no-git". */
export const repoInfo = (cwd) => {
    const root = git(['rev-parse', '--show-toplevel'], cwd);
    const branch = root ? (git(['rev-parse', '--abbrev-ref', 'HEAD'], cwd) ?? 'detached') : 'no-git';
    return {root: root ?? cwd, repo: path.basename(root ?? cwd), branch};
};

const safe = (name) => name.replace(/[^\w.-]+/g, '_');

export const trailFile = (repo, branch) => path.join(trailDir(), safe(repo), `${safe(branch)}.jsonl`);

export const truncate = (text, max) => (text.length > max ? `${text.slice(0, max)}… [${text.length} chars]` : text);
