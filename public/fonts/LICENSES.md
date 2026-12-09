# 内置字体来源与授权

为在 Windows / Linux / Web 上提供一致的字体切换效果，本项目内置了以下开源字体。
字体文件位于 `public/fonts/`，浏览器按需加载（未选中对应字体时不会下载）。

| 目录 | 字体 | 用于 | 来源 | 授权 |
|---|---|---|---|---|
| `yozai/` | 悠斋体 Yozai | 娃娃体 | https://github.com/lxgw/yozai-font | SIL Open Font License 1.1 |
| `honglei/` | 鸿雷行书 | 翩翩体 | cn-fontsource（作者声明免费商用）| 免费商用 |
| `xingshu/` | 瑞美加张清平硬笔行书 | 手札体 | npm `@fontpkg/ramega-zhang-qingping-yingbi-xingshu` | 作者声明免费商用 |
| `weibei/` | 王汉宗中魏碑简（修正版）| 魏碑 | npm `@fontpkg/han-wang-wei-bei-medium-gb5` | 王汉宗自由字型（免费使用）|
| `wenkai/` | 霞鹜文楷 屏幕版 LXGW WenKai Screen | 规范楷体 | https://github.com/lxgw/LxgwWenKai | SIL Open Font License 1.1 |
| `hengshui/` | Kalam（Latin） | 衡水体 | npm `@fontsource/kalam` | SIL Open Font License 1.1 |

说明：

- yozai / honglei 为 woff2 分片 + `font.css`（含 `unicode-range`），只下载页面中实际出现的字对应分片。
- xingshu / weibei 原为 TTF，已用 fonttools 转为 woff2 以减小体积（约 10MB → 5MB / 4MB）。
- 以上授权以各字体原始发布页为准；用于商业项目前请自行核实对应字体的商用条款。
