/**
 * Patches yargs@16 inside typed-css-modules to remove the erroneous
 * "type": "module" declaration, which causes `require()` to fail in Node.js 26+.
 *
 * This runs automatically via the postinstall hook.
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const targets = [
  join(root, 'node_modules', 'typed-css-modules', 'node_modules', 'yargs', 'package.json'),
  join(root, 'node_modules', 'yargs', 'package.json'),
];

for (const target of targets) {
  if (!existsSync(target)) continue;
  try {
    const pkg = JSON.parse(readFileSync(target, 'utf8'));
    if (pkg.type === 'module') {
      delete pkg.type;
      writeFileSync(target, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
      console.log(`[patch-deps] Removed "type":"module" from ${target}`);
    }
  } catch (e) {
    console.warn(`[patch-deps] Could not patch ${target}:`, e.message);
  }
}
