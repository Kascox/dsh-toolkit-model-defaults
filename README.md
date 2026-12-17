# 模型默认推理等级

在模型目录中，为支持 `medium` 推理等级的模型默认预选 `medium`；用户仍然可以在模型选项中更改推理等级。

## 功能与行为

- 仅对声明支持 `medium` 的模型生效；不支持该等级的模型保持原生默认。
- 这是默认建议，不是强制锁定，也不会修改模型本身的能力或可用等级列表。
- 不选择或替换供应商和模型，不修改凭据、路由、请求参数、已有会话或 Agent Teams 设置。
- 修改只在插件启用期间存在；停用或移除插件即可恢复原生默认值，已有会话保留各自的模型与推理等级选择。

## 使用

1. 安装并启用插件后，打开模型选择界面；支持 `medium` 的模型会默认选中 `medium`。
2. 如需其他推理等级，直接在模型选项中切换。
3. 停用或移除插件后恢复原生默认值。

## 注意事项

- 仅面向 DSH 0.3.0-rc.2 验证，后续版本尚未测试。
- 插件不包含个人账号、服务商偏好或私有模型映射。

## 安装

在 DSH 的「插件 → 添加插件」中填入 `github:Kascox/dsh-toolkit-model-defaults`，或下载 [v0.1.0 安装包](https://github.com/Kascox/dsh-toolkit-model-defaults/releases/tag/v0.1.0) 后本地安装。DSH 桌面版和 CLI 均使用对应的插件添加入口；命令行示例：

```sh
dsh plugin --profile <profile> add github:Kascox/dsh-toolkit-model-defaults
```

启用后刷新界面。如存在同功能旧版，请勿同时启用。

## 兼容性与许可

- 适用版本：DSH 0.3.0-rc.2。
- 开源协议：MIT。
- 验证说明：已通过本地自动化测试；尚未在全新的 DSH 桌面配置中实际安装验收。
- 项目主页：https://github.com/Kascox/dsh-toolkit-model-defaults

## 从源码验证

包内已包含运行所需文件。需要从源码检查时，在包目录运行（Node.js 22+）：

```sh
npm install --workspaces=false --ignore-scripts
npm test
```
