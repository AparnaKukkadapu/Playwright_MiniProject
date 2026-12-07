const { spawnSync } = require('node:child_process');

const [appEnv, ...playwrightArgs] = process.argv.slice(2);
const result = spawnSync(
  process.execPath,
  [process.env.npm_execpath, 'run', 'test:web', '--', '--project=chromium', ...playwrightArgs],
  { env: { ...process.env, APP_ENV: appEnv }, stdio: 'inherit' },
);

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
