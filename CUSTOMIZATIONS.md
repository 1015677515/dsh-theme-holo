# 相对原版（上游 `1015677515/dsh-theme-holo` v1.0.11）的定制更新

本 fork：`mwell3671/dsh-theme-holo`，分支 `dsh-0.3-compat`。
基线：上游 tag `v1.0.11`（commit `8870a7d`）。
除下面列出的改动外，其余代码、素材与上游一致。

## 1. DSH 0.3.0-rc.2 / rc.3 升级兼容

| 文件 | 改动 |
|---|---|
| `package.json` | `engines.dsh` 与 `dsh.compatibility.dsh`：`>=0.2.0-rc.1 <0.3.0-0` → `>=0.3.0-rc.2 <0.4.0-0`；`dshReleases` 标注 `0.3.0-rc.2`、`0.3.0-rc.3` 兼容；rc.3 元数据与诊断标记更新见 `1.0.17` |
| `index.js` | 按 0.2.2-rc.2 起的路由准入规则显式声明 `auth`：只读路由（`/holo-theme/assets`、`/holo-theme/link`、`/holo-theme/anime`、`/holo-tavern`、`/holo-tavern-status`、`/holo-base-url`）为 `anonymous`；写盘路由（`/holo-tavern-install`、`/holo-avatar`）为 `required` |
| `client.js` | 日志角色标签识别新 CSS-module 类名：同时匹配 0.2 的 `_title_<hash>` 与 0.2.2-rc.2/0.3 的 `<hash>_title` |
| `client.js` | token 对齐：`--dsw-specific-sidebar-nav-item-hover` → `--dsw-alias-interactive-bg-hover`；错误文字色在 rc.3 改用 `--dsw-alias-state-error-primary`（保留回退） |
| `client.js` | `CLIENT_REV` 仅作诊断标记；客户端缓存修订号由 DSH Host 按文件变化生成 |

## 2. 开场动画修复（只有声没有画面）

- **根因**：暗色主题规则 `html body[data-ds-dark-theme] [id^="holo-"] { display: none !important }`
  （给暗色收起浅色装饰用的通配规则）把同样以 `holo-` 开头的 `#holo-boot` 也隐藏了——
  画布在画、声音在放，但 overlay 是 `display:none`，屏幕上什么也看不到。
  修复：该规则加上 `:not(#holo-boot)`。
- `#holo-boot`（明暗两套规则）增加 `intro.jpg` 封面背景：即使 canvas 某一帧没画出来，看到的也是开场画面而不是纯黑。
- 开场动画时钟改成 **rAF + 定时器双驱动**：rAF 连续 150ms 没推进时，由 100ms 定时器调用同一个 `advance()` 继续 `scene.seek()`。
  宿主窗口被隐藏/遮挡/后台节流时 rAF 会暂停而音频仍在播放，定时器驱动保证画面仍会推进（额外兜底）。
- `finish()` / `dispose()` 同步清理定时器。

## 3. 应用图标（来自会话 `session-8fd73ba4-b0fd-4555-a17b-4fa47d212384`）

素材由 `C:\Users\11431\Desktop\赫萝.jpg` 加工：抠图、圆角 tile、多尺寸（16/20/24/32/40/48/64/96/128/256）切片。

- `custom/branding/app-icon/holo-tileE.ico` — 主程序/快捷方式图标
- `custom/branding/app-icon/holo-tray.ico` — 托盘图标
- `custom/branding/app-icon/holo-tileE-512.png` — 512px 图标（同时用作 `resources/icon.png`）
- `custom/branding/scripts/reapply-icon.ps1` — 一键重打脚本：
  1. 用 rcedit 把 Holo 图标写入 `DeepSeek Harness.exe`（先打副本、自检可执行再替换，原 exe 备份为 `DeepSeek Harness.exe.orig`）
  2. 替换 `resources/tray.ico`、`resources/icon.png`（首次备份 `.orig`）
  3. 改写开始菜单 / 桌面 / 任务栏固定项的 `.lnk` 的 `IconLocation` 指向 `holo-tileE.ico`
  4. `ie4uinit -show` 刷新图标缓存
- 修复了旧脚本里 `Copy-Item $tray -Destination $tray`（源=目标，托盘图标实际没换）的 bug。
- **DSH 升级/重装会覆盖这些文件，图标变回小鲸鱼后重跑一次脚本即可，然后完全退出重启 DSH。**

用法（rcedit 不在 PATH 时用 `-Rcedit` 指定）：

```powershell
powershell -ExecutionPolicy Bypass -File custom\branding\scripts\reapply-icon.ps1 -Install E:\dsh
# rcedit 可用 npm 获取：npm pack rcedit → package\bin\rcedit-x64.exe
```

## 4. 窗口内品牌区：`@local/brand-holo` 插件（同一会话产出）

- `custom/branding/brand-holo/` — 完整插件源码（`package.json`、`index.js`、`client.js`、`cordis.patch.yml`、`build-client.py`）
- 左侧栏品牌区从鲸鱼标 + DSH wordmark 换成：赫萝头像圆标（`brand-avatar.png`，内嵌 base64 在 `client.js`）+ 三行文字：
  - `赫萝`（楷体粗体 16px，字距 2.2px）
  - `狼与香辛料`（楷体 7.5px，字距 2.3px）
  - `Spice and Wolf`（Montserrat 500 6.8px，字距 1.35px）
- 通过 CSS 覆盖侧栏品牌类与 `MutationObserver` 保持挂载，不改宿主模板。
- 安装方式（与主题包分开）：把 `brand-holo` 目录放到 `~/.dsh/plugins/brand-holo`，在 profile `package.json` 加 `"@local/brand-holo": "link:<该目录>"` 并把 `@local/brand-holo` 加入 `dsh.profile.bundles`；重启 DSH 生效。

## 5. 本轮另外修的事物

- 修复 `reapply-icon.ps1` 快捷方式只扫一层的问题（现在递归 Start Menu / Desktop / TaskBar 目录）。
- 版本号 `1.0.13`，`files` 增加 `custom/`。
