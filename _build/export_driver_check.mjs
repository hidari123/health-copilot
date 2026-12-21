import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const project = 'D:/桌面/HealthCopilot_V1_80a44f0/xpeng-health-demo';
const require = createRequire(project + '/package.json');
const esbuild = require('esbuild');

const outfile = 'D:/桌面/HealthCopilot_V1_80a44f0/_build/export_driver_entry.mjs';

await esbuild.build({
  entryPoints: ['D:/桌面/HealthCopilot_V1_80a44f0/_build/export_driver_entry.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile,
  logLevel: 'warning',
});

await import(pathToFileURL(outfile).href);
