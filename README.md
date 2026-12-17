# Model defaults

When enabled, this plugin sets the model catalog's default reasoning effort to `medium` for any model that advertises that effort. Models without a supported `medium` option keep their native default. The setting is a suggestion: users can still choose another effort.

The plugin does not choose a provider or model for a new session. It does not change Agent Teams, credentials, routes, requests, or session history. Its behavior is provider-agnostic and contains no account identifiers, private provider IDs, endpoint URLs, or user-specific model mappings.

The change exists only while this plugin is enabled. Disable or remove the plugin to restore each model's native catalog default. The plugin wraps the catalog method on the current service instance and restores the original method when disposed; it does not edit DSH installation files. Existing sessions retain their own selections.

Targets DSH `0.3.0-rc.2` only. Later versions have not been verified.

仅对支持 `medium` 的模型建议中等推理强度。不替换模型或供应商，不修改已有会话，不开启多代理。停用后恢复原生默认值。

## GitHub 安装 · DSH 0.3.0-rc.2

在插件页添加 `github:Kascox/dsh-toolkit-model-defaults`，启用后刷新。也可下载 [v0.1.0 安装包](https://github.com/Kascox/dsh-toolkit-model-defaults/releases/tag/v0.1.0)。请勿与同功能旧版同时启用。

命令行：`dsh plugin --profile <profile> add github:Kascox/dsh-toolkit-model-defaults`。

MIT License · 社区插件，非官方出品。
