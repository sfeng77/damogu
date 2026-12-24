# Spotify 歌词没有中文翻译？我写了个小插件

Spotify 今年上线了歌词翻译，但我放 LE SSERAFIM 的 Creatures 时点开一看：可选语言只有德语、土耳其语、西班牙语、印尼语——没有中文，也没有英文。

于是我让我的 AI 助手写了个 Tampermonkey 脚本：在 Spotify 网页版打开歌词，每行下面自动多一行中文翻译，韩文、英文歌词都行。

![Need Your Company 歌词中文翻译效果](/static/spotify-lyrics-example.png)

## 安装

1. 浏览器装 Tampermonkey 扩展（Edge / Chrome 都有）
2. 打开这个脚本文件，Tampermonkey 会弹出安装页，点安装：[spotify-lyrics-zh.user.js](/static/spotify-lyrics-zh.user.js)
3. 去 open.spotify.com 放歌，打开歌词即可

## 说明

- 只支持网页版，手机 App 用不了（iOS 不让插件注入）
- 翻译走 Google 翻译接口，从你自己的电脑发出，没有额度问题；失败自动切备用源
- 歌词同步建议直接在浏览器里播放，用 Connect 推到别的设备歌词容易快几秒
- 脚本就几十行，开源随便看、随便改
