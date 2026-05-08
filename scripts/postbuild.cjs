const { spawnSync } = require('node:child_process');

const shouldSkip = Boolean(
  process.env.SKIP_PRERENDER ||
  process.env.CF_PAGES ||
  process.env.NETLIFY
);

if (shouldSkip) {
  console.log('Skipping prerender (CI/Environment check)');
  process.exit(0);
}

const result = spawnSync(process.execPath, ['scripts/prerender.js'], {
  stdio: 'inherit',
  cwd: process.cwd(),
});

process.exit(result.status);
