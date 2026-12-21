/**
 * 构建脚本：Tailwind 编译 → esbuild 打包（服务端渲染入口 + 浏览器脚本）→ React 静态渲染 → 写出单文件 dist/index.html。
 * 依赖全部借用 xpeng-health-demo 的 node_modules（只读），本目录不安装任何包。
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = 'D:/桌面/HealthCopilot_V1_80a44f0';
const app = `${root}/xpeng-health-demo`;
const here = `${root}/subjects-viz`;

const requireApp = createRequire(`${app}/package.json`);
const esbuild = requireApp('esbuild');
const requireHere = createRequire(`${here}/package.json`);

mkdirSync(`${here}/_build`, { recursive: true });
mkdirSync(`${here}/dist`, { recursive: true });

// 1) Tailwind：content 相对路径按进程工作目录解析，因此固定 cwd 为本目录
execFileSync(
  process.execPath,
  [
    `${app}/node_modules/tailwindcss/lib/cli.js`,
    '-c',
    `${here}/tailwind.config.js`,
    '-i',
    `${here}/src/styles.css`,
    '-o',
    `${here}/_build/tailwind.css`,
    '--minify',
  ],
  { stdio: 'inherit', cwd: here },
);

// 2) 服务端渲染入口：输出 CJS，避免 react-dom/server 在 ESM 产物里动态 require 内置模块
await esbuild.build({
  entryPoints: [`${here}/src/entry.tsx`],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  jsx: 'automatic',
  nodePaths: [`${app}/node_modules`],
  outfile: `${here}/_build/entry.cjs`,
  logLevel: 'warning',
});

// 3) 浏览器脚本：页签、受试者切换、语音播报、右侧助手
await esbuild.build({
  entryPoints: [`${here}/src/client.ts`],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  minify: true,
  nodePaths: [`${app}/node_modules`],
  outfile: `${here}/_build/client.js`,
  logLevel: 'warning',
});

// 4) 渲染并写出单文件页面
const mod = requireHere(`${here}/_build/entry.cjs`);
const css = readFileSync(`${here}/_build/tailwind.css`, 'utf8');
const clientJs = readFileSync(`${here}/_build/client.js`, 'utf8');
const html = mod.renderHtml(css, clientJs);
writeFileSync(`${here}/dist/index.html`, html, 'utf8');

console.log(`dist/index.html ${Buffer.byteLength(html, 'utf8')} bytes`);
console.log(`client.js ${Buffer.byteLength(clientJs, 'utf8')} bytes`);
