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

## 3. 应用图标与侧栏品牌：已迁到独立仓库（1.0.18 起不再随本 fork 携带）

应用图标（程序/托盘/窗口 PNG/快捷方式 + 重打脚本）和侧栏品牌插件最初在 1.0.12–1.0.13 时放在本仓库 `custom/branding/`；后来它们独立发布为公开仓库并继续在那边迭代，本仓库里的只是旧副本，1.0.18 起已删除，统一维护在：

**https://github.com/mwell3671/dsh-brand-holo**

- 图标素材：`icons/`（`holo-tileE.ico`、`holo-tray.ico`、`holo-tileE-512.png` 等）
- 一键重打：`scripts/reapply-icon.ps1`，以及插件详情页里的「把赫萝图标贴回 DSH」按钮（独立插件自带）
- 侧栏品牌插件源码：`index.js` / `client.js` / `build-client.py` / `locale/`（`@local/brand-holo` / `dsh-brand-holo`）

这样可以单独装/单独更新品牌插件和图标，主题 fork 不背重复文件。
