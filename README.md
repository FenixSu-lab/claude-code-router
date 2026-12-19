<div align="center">

# Claude Code Router · 场景链版

### 一把 API Key，一个场景；一条拖出来的链，替你管好所有 AI 订阅

> 本仓库是 [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router)（MIT）的个人 fork。
> 原版能力完整保留；这个 fork 只做一件事——把"按场景用模型"变成拖拽级操作。
> 核心功能已向上游提交 PR：[musistudio/claude-code-router#2039](https://github.com/musistudio/claude-code-router/pull/2039)

![场景链](blog/images/scenarios.png)

</div>

## 为什么要这个功能

手里同时养着好几份 AI 订阅：Kimi / 智谱的编码套餐、通义 token-plan、DeepSeek 按量、生图按张计费……
痛点从来不是"接不上"，而是：

- **套餐在吃灰，按量在烧钱**——客户端根本不知道哪份订阅还有余量；
- **配额爆了 = 工作流断掉**——正改着代码突然 429，手动换 key、重启、断上下文；
- **配置散落各处**——每台机器、每个应用一套 settings.json，改一次全家跟着动。

## 核心机制（30 秒版）

给每个使用场景发一把网关 API Key，在「场景」页拖出模型优先级链：

```text
链首 → 该场景默认模型（客户端写什么模型名都强制到它）
链尾 → 上游失败（状态码 ≥ 400）按顺序自动降级
保存 → 编译成标准路由规则，网关热生效
```

技术上就是一条普通规则：`request.auth.apiKeyId == <key>` + 改写 `body.model` 为链首 + `model-chain` 兜底。
**路由引擎一行没动**——所以这个 fork 长期追上游版本几乎没有合并成本。

## 场景实战

### 个人：把订阅用到最后一滴

- `coding` 密钥 → 链：`kimi-coding → glm-coding → deepseek-chat`（套餐先吃，按量兜底）
- `writing` 密钥 → 链：`qwen-max → deepseek-reasoner`
- 电脑上的 Claude Code、IDE 插件、手机写作 App 各拿各的 key，互不抢额度、互不串模型

### B 端：一个网关 = 部门级 token 预算管理

- **设计部**的 key 只挂生图链——碰不到编码模型，更烧不动按量额度；
- **技术部**的 key 走编码套餐链——订阅额度耗尽自动接力按量，工具流不断；
- **实习生/外包**的 key 设过期时间 + 请求限额（原版能力），到期自动失效；
- 管理者看「概览」：每个部门每天烧了多少 token、折多少钱、成功率多少。

> 这不是路由器，这是 **token 资产的管理面板**。

### 部署位置：网关在哪，工作流就在哪

- **放公司/家里局域网服务器**：全组共享一个入口，密钥与日志内网闭环；
- **放云服务器**：在家、出差连回同一个网关，场景链、额度、观测完全一致；
- Docker 部署，配置持久化在数据卷里，换版不丢配置；Web 控制台自带令牌解锁页，公网部署也不裸奔。

## 这个 fork 改了什么

| | 上游原版 | 本 fork |
| --- | --- | --- |
| 按密钥分场景 | 手写路由规则 | ✅ 场景页可视化拖链，保存即生效 |
| 模型链排序 | 上下移动按钮 | ✅ 拖拽排序（保留键盘无障碍） |
| 添加供应商 | 预设藏在下拉框里 | ✅ 常用供应商卡片 + Claude 配置一键导入 |
| 断网 / 模型探测失败 | 引导卡在空模型列表 | ✅ DeepSeek / 百炼 / 硅基流动预设兜底模型 |
| Web 首次访问 | 无令牌时页面假死 | ✅ 令牌解锁页 |
| 首次引导 | 强制六步向导 | ✅ 直达概览，向导保留可回退 |

## 快速上手

```bash
docker build -t ccr-scenarios .
docker run -d --name claude-code-router \
  -e CCR_WEB_AUTH_TOKEN=你自定义的管理令牌 \
  -p 3458:8080 -v ccr-data:/data ccr-scenarios
```

浏览器打开 `http://<服务器>:3458` → 输入令牌 →
「API 密钥」建场景 key →「场景」拖模型链 → 客户端 base_url 指向网关，收工。

## 原版能力都在

供应商管理、协议探测、凭据池、Fusion 多模态、Agent 档案、请求观测、Bot 网关等全部保留：
[上游 README](https://github.com/musistudio/claude-code-router#readme) ·
[原版中文文档](README_zh.md) · [官方文档站](https://ccrdesk.top/)

## License

MIT，版权归 [musistudio](https://github.com/musistudio) 及各自贡献者；fork 部分改动同协议开放。
