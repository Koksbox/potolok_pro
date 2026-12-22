import { cpSync, existsSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

execSync('npm run build:pages', { stdio: 'inherit' });

for (const name of ['assets', 'images', 'fonts']) {
  if (existsSync(name)) {
    rmSync(name, { recursive: true, force: true });
  }
  cpSync(`client/dist/${name}`, name, { recursive: true });
}

for (const name of ['index.html', '404.html', '.nojekyll']) {
  cpSync(`client/dist/${name}`, name);
}
