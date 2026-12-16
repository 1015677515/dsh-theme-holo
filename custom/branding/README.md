# custom/branding — 赫萝图标与侧栏品牌

这一目录是从会话 `session-8fd73ba4-b0fd-4555-a17b-4fa47d212384` 的图标/品牌定制搬进 fork 的内容。

```
app-icon/
  holo-tileE.ico       主程序图标（多尺寸 ICO）
  holo-tray.ico        托盘图标
  holo-tileE-512.png   512px 图标，用作 resources/icon.png
  holo-256.png         256px 预览/备用
  brand-avatar.png     侧栏头像（透明背景，brand-holo 用）
  brand-avatar.b64     同上，base64 版
  preview-result.png   图标效果预览
  brand-preview.png    侧栏品牌区预览
brand-holo/            独立插件 @local/brand-holo（源码与构建脚本）
scripts/
  reapply-icon.ps1     重打 Windows 应用图标（exe / 托盘 / icon.png / 快捷方式）
```

## 重打图标

```powershell
powershell -ExecutionPolicy Bypass -File scripts\reapply-icon.ps1 -Install E:\dsh [-Rcedit <rcedit-x64.exe>]
# 完成后完全退出并重新打开 DSH
```

rcedit 获取：`npm pack rcedit`，解压后取 `package/bin/rcedit-x64.exe`。

## 安装侧栏品牌插件（如尚未安装）

1. 复制 `brand-holo` 目录到 `%USERPROFILE%\.dsh\plugins\brand-holo`
2. profile（`%USERPROFILE%\.dsh\profiles\desktop`）的 `package.json`：
   - `dependencies` 增加 `"@local/brand-holo": "link:C:/Users/<你>/.dsh/plugins/brand-holo"`
   - `dsh.profile.bundles` 增加 `@local/brand-holo`
3. 重启 DSH。
