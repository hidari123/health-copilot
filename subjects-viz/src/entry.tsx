import { renderToStaticMarkup } from 'react-dom/server';
import { Page } from './page';
import { buildChatData } from './chatData';

/**
 * 输出单文件页面：样式、对话数据、浏览器脚本全部内联，无外部依赖。
 * 对话数据里的 `<` 一律转成 \u003c，脚本里的 `</script` 一律转义，避免提前闭合标签。
 */
export function renderHtml(css: string, clientJs: string): string {
  const body = renderToStaticMarkup(<Page />);
  const json = JSON.stringify(buildChatData()).replace(/</g, '\\u003c');
  const js = clientJs.replace(/<\/script/gi, '<\\/script');
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>四位受试者 · 周期健康评分可视化</title>
<meta name="description" content="四位受试者的周期健康评分可视化：总分、维度分、指标明细分与口径说明，右侧助手可接入自己的大模型解读报告。仅作健康趋势参考，不构成临床诊断。" />
<style>${css}</style>
</head>
<body>
${body}
<script type="application/json" id="viz-data">${json}</script>
<script>${js}</script>
</body>
</html>
`;
}
