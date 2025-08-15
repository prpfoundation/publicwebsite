import { spawn } from 'child_process';

function run(command, args) {
  return spawn(command, args, { stdio: 'inherit', shell: true });
}

const seed = run('node', ['src/lib/db/seed.js']);

seed.on('exit', (code) => {
  if (code !== 0) {
    process.exit(code || 1);
  }

  const server = run('node', ['server.js']);
  const vite = run('vite', []);

  const shutdown = () => {
    server.kill('SIGINT');
    vite.kill('SIGINT');
  };

  process.on('SIGINT', () => {
    shutdown();
    process.exit();
  });

  process.on('exit', shutdown);
});

