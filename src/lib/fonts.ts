export interface FontDef {
  id: string;
  label: string;
  group: '中文' | '英文';
  stack: string;
}

/**
 * 字体全部使用系统字体，不内置字体文件。
 *
 * 每个栈同时列出 macOS、Windows、Linux 的等价字体名：
 * - 只写 macOS 名称（如 Kaiti SC / Xingkai SC / Libian SC）时，
 *   Windows 上认不出、全部回退到同一种兜底字体，表现为「切换字体没变化」。
 * - 栈按「目标字体 → 同风格等价字体 → 通用兜底」排列，macOS 优先命中原名，
 *   其他平台命中各自的等价字体。
 * - Windows 确实没有等价字体的（手札体 / 翩翩体 / 魏碑 / 娃娃体），
 *   回退到最接近的楷体或行楷；如需完全还原，需改为内置 Web 字体（woff2）。
 */
export const FONTS: FontDef[] = [
  // 楷体：macOS Kaiti SC / Windows 楷体 KaiTi、华文楷体 STKaiti
  {
    id: 'kaiti',
    label: '楷体',
    group: '中文',
    stack: '"Kaiti SC", "STKaiti", "KaiTi", "楷体", "SimSun", serif',
  },
  // 行楷：macOS Xingkai SC / Windows 华文行楷 STXingkai
  {
    id: 'xingkai',
    label: '行楷',
    group: '中文',
    stack: '"Xingkai SC", "STXingkai", "华文行楷", "KaiTi", serif',
  },
  // 手札体：macOS HanziPen SC（Windows 无等价，回退楷体）
  {
    id: 'hanzipen',
    label: '手札体',
    group: '中文',
    stack: '"HanziPen SC", "STKaiti", "KaiTi", serif',
  },
  // 翩翩体：macOS Hannotate SC（Windows 无等价，回退楷体）
  {
    id: 'hannotate',
    label: '翩翩体',
    group: '中文',
    stack: '"Hannotate SC", "STKaiti", "KaiTi", serif',
  },
  // 魏碑：macOS Weibei SC（Windows 无等价，回退行楷/楷体）
  {
    id: 'weibei',
    label: '魏碑',
    group: '中文',
    stack: '"Weibei SC", "STXingkai", "华文行楷", "KaiTi", serif',
  },
  // 隶变：macOS Libian SC / Windows 隶书 LiSu、SimLi
  {
    id: 'libian',
    label: '隶变',
    group: '中文',
    stack: '"Libian SC", "LiSu", "SimLi", "隶书", "KaiTi", serif',
  },
  // 圆体：macOS Yuanti SC / Windows 幼圆 YouYuan
  {
    id: 'yuanti',
    label: '圆体',
    group: '中文',
    stack: '"Yuanti SC", "YouYuan", "SIMYOU", "幼圆", "Microsoft YaHei", sans-serif',
  },
  // 宋体：macOS Songti SC / Windows 宋体 SimSun
  {
    id: 'songti',
    label: '宋体',
    group: '中文',
    stack: '"Songti SC", "SimSun", "宋体", "NSimSun", "Noto Serif CJK SC", serif',
  },
  // 黑体
  {
    id: 'pingfang',
    label: '黑体',
    group: '中文',
    stack: '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif',
  },
  // 娃娃体：macOS Wawati SC（Windows 无等价，回退楷体）
  {
    id: 'wawati',
    label: '娃娃体',
    group: '中文',
    stack: '"Wawati SC", "STKaiti", "KaiTi", serif',
  },
  // 英文手写：macOS Bradley Hand / Windows Segoe Print、Ink Free
  {
    id: 'bradley',
    label: '手写体',
    group: '英文',
    stack: '"Bradley Hand", "Snell Roundhand", "Segoe Print", "Ink Free", cursive',
  },
  // 笔记体：macOS Noteworthy / Windows Comic Sans MS
  {
    id: 'noteworthy',
    label: '笔记体',
    group: '英文',
    stack: '"Noteworthy", "Comic Sans MS", "Chalkboard SE", cursive',
  },
  // 马克笔：macOS Marker Felt / Windows Segoe Script、Ink Free
  {
    id: 'marker',
    label: '马克笔',
    group: '英文',
    stack: '"Marker Felt", "Chalkboard SE", "Segoe Script", "Ink Free", cursive',
  },
  // 花体：macOS Apple Chancery / Windows Gabriola、Segoe Script
  {
    id: 'chancery',
    label: '花体',
    group: '英文',
    stack: '"Apple Chancery", "Snell Roundhand", "Gabriola", "Segoe Script", cursive',
  },
];

export function fontStack(id: string): string {
  return FONTS.find((f) => f.id === id)?.stack ?? FONTS[0].stack;
}

export const FONT_WEIGHTS = [
  { value: 300, label: 'Light' },
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semibold' },
  { value: 700, label: 'Bold' },
];
