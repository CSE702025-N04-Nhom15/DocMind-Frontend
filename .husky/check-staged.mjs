import { execFileSync } from 'node:child_process';

// lint-staged 16 can leave unstaged edits hidden when a check fails without a stash.
const status = execFileSync(
  'git',
  ['status', '--porcelain=v1', '--no-renames', '--untracked-files=no'],
  { encoding: 'utf8' },
);
const partial = status.split('\n').filter((line) => /^\S\S /.test(line));
if (partial.length) {
  console.error(
    'Refusing partially staged or conflicted files. Review both diffs before retrying.',
  );
  console.error(partial.join('\n'));
  process.exitCode = 1;
}
