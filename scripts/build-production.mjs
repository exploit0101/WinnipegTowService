import { spawnSync } from 'node:child_process';

const operation = process.argv[2] === 'start' ? 'start' : 'build';
const args = operation === 'start' ? ['start', '--hostname', '127.0.0.1', '--port', process.env.PORT || '3001'] : ['build'];
const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', ...args], {
  stdio: 'inherit',
  env: { ...process.env, SITE_DEPLOYMENT: 'production' },
});
process.exit(result.status ?? 1);
