import { execFileSync } from 'node:child_process';

import packageJson from './package.json' with { type: 'json' };

/**
 * Turns the output of `git describe --long` into the version shown to users:
 * `v0.1.0-0-gb4731cc` (commit is tagged) becomes `v0.1.0`, and
 * `v0.1.0-26-gb4731cc` (26 commits after the tag) becomes `v0.1.0-b4731cc`.
 */
export const formatVersion = (describe: string): string => {
    const match = /^(.+)-(\d+)-g([0-9a-f]+)$/.exec(describe.trim());
    if (!match) {
        throw new Error(`Unexpected git describe output: ${describe}`);
    }
    const [, tag, commitsSinceTag, commit] = match;
    return commitsSinceTag === '0' ? tag : `${tag}-${commit}`;
};

export const getAppVersion = (): string => {
    try {
        const describe = execFileSync(
            'git',
            ['describe', '--tags', '--long', '--abbrev=7', '--match=v[0-9]*'],
            { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
        );
        return formatVersion(describe);
    } catch {
        // not a git checkout (e.g. a source archive) or tags were not fetched
        return `v${packageJson.version}`;
    }
};
