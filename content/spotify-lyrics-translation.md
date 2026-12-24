# Spotify 歌词没有中文？我让 AI 现场写了个插件

Spotify 今年上线了歌词翻译，我点开 LE SSERAFIM 的 Creatures 一看，可选语言只有德语、土耳其语、西班牙语、印尼语。

没有中文。也没有英文。

以前这种事只能忍着，或者等官方更新。现在不一样了：我跟我的 AI 助手吐槽了一句，它当场给我写了个 Tampermonkey 小脚本，装上之后 Spotify 网页版打开歌词，每行下面自动多一行中文翻译，韩文英文都行。从吐槽到能用就几分钟。

![Need Your Company 歌词中文翻译效果](/static/spotify-lyrics-example.png)

这才是现在 AI 最好用的地方：不是多宏大的事，而是你生活里这些小痛点，随口一说，它就能帮你实现一个专属的小工具。

脚本在这里，想用的自取；不想装也没关系，思路就是这样——遇到痛点，先问问你的 AI 能不能现场给你做一个。

## 安装（想用的话）

1. 浏览器装 Tampermonkey 扩展（Edge / Chrome 都有）
2. 打开这个脚本文件，Tampermonkey 会弹出安装页，点安装：[spotify-lyrics-zh.user.js](/static/spotify-lyrics-zh.user.js)
3. 去 open.spotify.com 放歌，打开歌词即可

## 说明

- 只支持网页版，手机 App 用不了（iOS 不让插件注入）
- 翻译走 Google 翻译接口，从你自己的电脑发出，没有额度问题；失败自动切备用源
- 歌词同步建议直接在浏览器里播放，用 Connect 推到别的设备歌词容易快几秒
- 脚本就几十行，开源随便看、随便改
