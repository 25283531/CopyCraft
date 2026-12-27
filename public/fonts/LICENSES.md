# 内置字体来源与授权

为在 Windows / Linux / Web 上提供一致的字体切换效果，本项目内置了以下开源字体，
全部为 SIL OFL 1.1 或 MIT，可免费商用、可嵌入、可再分发。
字体文件位于 `public/fonts/`，浏览器按需加载（未选中对应字体时不会下载）。

| 目录 | 字体 | 用于 | 来源 | 授权 |
|---|---|---|---|---|
| `yozai/` | 悠斋体 Yozai | 娃娃体 | https://github.com/lxgw/yozai-font | SIL Open Font License 1.1 |
| `xiaolai/` | 小赖字体 Xiaolai SC | 小赖体 | npm `cn-fontsource-xiaolai-sc-regular` | SIL Open Font License 1.1 |
| `zhimangxing/` | 钟齐志莽行书 Zhi Mang Xing | 行书体 | Google Fonts (google/fonts) | SIL Open Font License 1.1（见目录内 OFL.txt）|
| `mashanzheng/` | 马善政毛笔楷书 Ma Shan Zheng | 毛笔楷书 | Google Fonts (google/fonts) | SIL Open Font License 1.1（见目录内 OFL.txt）|
| `wenkai/` | 霞鹜文楷 屏幕版 LXGW WenKai Screen | 规范楷体（中文默认）| https://github.com/lxgw/LxgwWenKai | SIL Open Font License 1.1 |
| `hengshui/` | 衡水钢笔体 / 衡水中性笔体 | 衡水体（英文默认）| https://github.com/pollybird/Hengshui_Fonts | MIT（见目录内 LICENSE.txt）|

说明：

- yozai / xiaolai / wenkai 为 woff2 分片 + `font.css`（含 `unicode-range`），只下载页面中实际出现的字对应分片。
- zhimangxing / mashanzheng 原为 TTF，已用 fonttools 转为 woff2 以减小体积（OFL 允许修改与格式转换）。
- 2026-12-27 替换记录：原鸿雷行书、瑞美加张清平硬笔行书（作者声明免费商用但禁止修改再发布）、
  王汉宗中魏碑（GPL 且有历史版权争议）、Kalam（OFL 但非真衡水体）已移除，
  换为上表全 OFL/MIT 字体。
- 以上授权以各字体原始发布页为准。
