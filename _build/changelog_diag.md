---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://agent.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://agent.minimaxi.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 更新日志

> 追踪 MiniMax Code 功能发布记录。

> [tab] 桌面端
>
> ## v3.1.25\~v3.1.26 — 2026-12-11
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.26-arm64.dmg)
> >
> > 下载 v3.1.26
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.26.dmg)
> >
> > 下载 v3.1.26
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.26-x64.exe)
> >
> > 下载 v3.1.26
>
> > [card] [Windows（ARM64）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.26-arm64.exe)
> >
> > 下载 v3.1.26
>
> 本次更新画布全面升级，Agent 可以直接在画布上作画。轻应用可以随 App 启动或绑定到项目自动打开，单个会话可以拆出来单独开一个窗口，内置浏览器新增历史记录与收藏，并支持 Edge 浏览器扩展；Agent 可以主动通过 IM 或桌面通知找你，IM 接入还新增了 QQ 机器人。
>
> ### 新增与优化
>
> * **画布升级**：画布新增编辑工具，Agent 可以直接在画布上新建画框、摆放图层、排版并导出 PNG，每次改动都能一步撤销；批注可以落在任何位置。
> * **支持 Edge 浏览器扩展**：插件市场上新「Edge 浏览器扩展」，可从 Edge 加载项商店直接安装，让 Agent 在你已登录的 Edge 里完成网页任务，能力与 Chrome 扩展一致。
> * **Agent 主动发信息**：任务有进展或需要你处理时，Agent 可以主动通过飞书、Telegram、微信给你发消息和文件，或弹出桌面通知，点击直达对应对话；IM 接入新增 QQ 机器人，扫码或手动绑定后，即可在 QQ 私聊中发任务、收回复和处理审批。
> * **轻应用自动打开**：轻应用可以随 App 启动，也可以绑定到项目，新建会话时自动打开。
> * **会话独立窗口**：可以把单个会话拆出来，单独开一个窗口，和主窗口并排摆放；同时盯着几个任务时，不用在主窗口里来回切换。
> * **内置浏览器历史记录与收藏**：内置浏览器会在本机记录浏览历史，可按天或按任务查找，按 ⌘Y（Windows 为 Ctrl+H）即可在全局搜索里翻看；地址栏会提示最近访问的页面，点星标就能收藏网页，收藏会显示在新标签页上。
>
> ***
>
> ## v3.1.22 — 2026-12-03
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.22-arm64.dmg)
> >
> > 下载 v3.1.22
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.22.dmg)
> >
> > 下载 v3.1.22
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.22-x64.exe)
> >
> > 下载 v3.1.22
>
> > [card] [Windows（ARM64）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.22-arm64.exe)
> >
> > 下载 v3.1.22
>
> ### 新功能
>
> * **M4 首发上线MiniMax Code**：原生适配 ，定义极致效率。
>
> ***
>
> ## v3.1.20\~v3.1.21 — 2026-12-01
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.21-arm64.dmg)
> >
> > 下载 v3.1.21
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.21.dmg)
> >
> > 下载 v3.1.21
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.21-x64.exe)
> >
> > 下载 v3.1.21
>
> > [card] [Windows（ARM64）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.21-arm64.exe)
> >
> > 下载 v3.1.21
>
> 本次更新将电脑操控转为后台执行，不占用你的屏幕和焦点；支持分享插件、技能，以及生成的图片和视频；新增存储空间管理，外观可用插件自定义；Agent 还会主动建议把成果做成轻应用（原 Mini App）或继续推进后续任务。
>
> ### 新增与优化
>
> * **电脑操控后台执行**：macOS 上后台操作其他 App 时不再抢焦点或切桌面；Windows 上则在独立的后台桌面执行，支持实时预览画面与随时接管。
> * **插件与技能分享**：在插件或技能管理页点「分享」，MiniMax Code 会自动打包、检查是否含密钥并生成链接。对方在桌面端查看详情、确认后即可安装；已分享作品可在「设置 › 我的主页」管理。
> * **图片和视频一键分享**：悬停生成的图片或视频，或在大图预览里点「分享」，即可生成并复制链接。链接固定为分享时的版本，也可随时停止分享。
> * **存储空间管理**：在「设置 › 管理 › 存储空间」查看本机占用明细，按需清理旧聊天、设置工作树保留数量，或恢复、删除已归档聊天；删除前可先预览清单。
> * **外观随心换**：插件市场上新主题、字体、壁纸和开机动画插件。UI 字体和代码字体可分开设置，支持直接选用本机字体；壁纸支持图片和静音循环视频。
> * **主动建议做成轻应用或后续任务**：成果适合反复复用时，输入框上方会建议做成轻应用，先看方案确认后再创建；发现值得推进的后续工作时，Agent 也会给出任务建议卡，可选模型在新会话或当前会话中执行。
> * **插件扩展新增「/」命令与进度展示**：对话内的插件扩展现在可以添加专属「/」命令，在输入框直接切换插件状态、打开面板或调用工具，无需经过模型对话；状态条与侧边面板还支持展示进度条和可点击链接。
> * **SSH 远程开发更完整**：SSH 会话现已支持终端、Fork、Canvas 与代码审查，本机附件和 @ 引用文件通过你的 SSH 连接直传远程机器。
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.17\~v3.1.19 — 2026-11-24
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.19-arm64.dmg)
> >
> > 下载 v3.1.19
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.19.dmg)
> >
> > 下载 v3.1.19
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.19-x64.exe)
> >
> > 下载 v3.1.19
>
> > [card] [Windows（ARM64）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.19-arm64.exe)
> >
> > 下载 v3.1.19
>
> 本次更新让 Agent 能直接操作你的 Chrome，并带来截图录屏，Mini App 也能直接打开本地文件；同时侧栏分区更清晰，可让 Agent 帮你整理，还能在资料空间建立个人知识库。
>
> ### 新增与优化
>
> * **让 Agent 直接操作你的 Chrome**：安装 Chrome 浏览器扩展后，Agent 可以直接在你已登录的 Google Chrome 里打开页面、点击、填表和上传文件，在独立窗口后台运行；遇到登录或验证码会提醒你接手。
> * **在资料空间建立个人知识库**：资料空间可以上传或拖入本地文件夹和文件、存入 Agent 生成的文件，按项目建文件夹整理。在对话中用 @ 就能调用已有资料，还能制定资料整理规则，配合定时任务持续收集新资料。
> * **截图、长截图和录屏，直接加到对话**：点击输入框里的截图按钮或按 Cmd/Ctrl+Shift+S，即可截图标注、滚动长截图或录屏，结果作为附件放进输入框，确认后再发送。
> * **用 Mini App 直接打开文件**：安装支持对应文件类型的 Mini App 后，可在访达或资源管理器的「打开方式」中直接用它打开文件，对话中也会优先用它打开。
> * **侧栏更清晰，还能让 Agent 帮你整理**：侧栏分为置顶、项目、任务三区，可拖拽排序；Agent 也能帮你置顶、归入项目和排序；其他对话的提问、审批和重试可在侧栏直接处理。
> * **内置浏览器标签不乱开，随时能接管**：Agent 优先复用已打开的标签，用完的临时页面会自动关闭，你打开或操作过的页面会保留；页面读取更精简更省 token，浏览器的每一步都会在对话里按真实动作逐条显示；Agent 操作时，点击浏览器页面顶部的「接管」就能拿回控制。
> * **一句话生成一个扩展**：扩展是插件里的一段小程序，说一句需求，Agent 就能写一个插件扩展，在输入框上方加状态条、在侧边加面板，还能调用插件自带的工具、帮你起草消息。可以先在当前对话里预览效果，满意后再安装到所有对话。
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.15\~v3.1.16 — 2026-11-16
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.16-arm64.dmg)
> >
> > 下载 v3.1.16
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.16.dmg)
> >
> > 下载 v3.1.16
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.16-x64.exe)
> >
> > 下载 v3.1.16
>
> > [card] [Windows（ARM64）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.16-arm64.exe)
> >
> > 下载 v3.1.16
>
> 本次更新让图片、视频与文档能力更易上手，按需推荐所需插件，Mini App 的创建、预览和运行管理更集中；同时优化当前页面操作、工作树创建进度和提问交互体验。
>
> ### 新增与优化
>
> * **图片视频和文档能力开箱即用**：图片生成、视频生成与 Word、Excel、PDF、PPT 插件默认安装，直接在对话中提出创作或处理需求；更多视频任务支持补问缺失信息，生成完成后交付文件。
> * **用到插件时，推荐直接出现**：任务需要尚未准备好的插件时，可在对话中选择安装、启用或连接账号，准备好后按你最新的需求继续任务，无需重新描述。
> * **创建、找回和管理 Mini App**：在 Mini App 首页描述需求即可创建应用并查看生成进度；最近使用卡片保留上次内容预览，常用应用可收藏，运行中的应用可集中查看、停止或全部关闭。
> * **中断的对话接着做**：临时断网或服务异常时，对话可以等待恢复后继续；5 小时用量额度用完时显示重置时间，并可选择重置后自动继续，已完成的操作结果会保留。
> * **让 Agent 接着操作当前页面**：打开网页、Mini App 或受支持的 Office 文档后，可以让 Agent 接着操作当前页面，首批支持 Excel 指定区域的读取与修改。
> * **创建工作树，看得见进度**：用新工作树开启任务时，可以看到空间准备、文件检出等进度和失败原因；分支命名可结合任务内容，环境栏直接显示实际分支名。
> * **点选回答，继续下一步**：需要你做决定时，可在对话卡片中点选回答，多项问题可回看修改后统一提交；等待回复时会话列表会提醒，提交后保留问答摘要。
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.14 — 2026-11-10
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.14-arm64.dmg)
> >
> > 下载 v3.1.14
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.14.dmg)
> >
> > 下载 v3.1.14
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.14.exe)
> >
> > 下载 v3.1.14
>
> ### 新功能
>
> * **H3 Image 上线**：开源 SOTA 图像生成与编辑模型 MiniMax H3 Image 正式接入。
>
> ***
>
> ## v3.1.12\~v3.1.13 — 2026-11-09
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.13-arm64.dmg)
> >
> > 下载 v3.1.13
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.13.dmg)
> >
> > 下载 v3.1.13
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.13.exe)
> >
> > 下载 v3.1.13
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.11 — 2026-11-08
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.11-arm64.dmg)
> >
> > 下载 v3.1.11
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.11.dmg)
> >
> > 下载 v3.1.11
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.11.exe)
> >
> > 下载 v3.1.11
>
> 本次更新语音输入边说边出字，布局可自由切换、全屏也能用悬浮输入框对话，PPT 打开就能直接改，画布新增去背景和变清晰，Mini App 最多可同时运行 10 个，侧边栏支持自建分区和批量移除项目，Windows 也能从 Chrome 导入登录状态。
>
> ### 新增与优化
>
> * **语音输入边说边出字**：按 ⌃D 开始说话，说完一句就写到光标处，录音时也能打字修改，不会自动发送。
> * **布局自由切换，悬浮输入框随时对话**：可以灵活改变布局，让对话流居左、居右，或直接全屏隐藏对话流，通过悬浮输入框沉浸式和 Agent 一起阅读网页、文档、在画布上创作！
> * **Mini App 同时开更多**：同时运行的 Mini App 数量按电脑内存自动调整，最多 10 个。
> * **画布改图更顺手**：对话中的图片和视频可放大查看、一键送上画布，画布新增去背景和变清晰。
> * **侧边栏自建分区**：右键对话或项目即可收进自建分区，也能让 Agent 帮你整理侧边栏。
> * **批量移除本地项目**：在「管理项目」中可一次移除多个项目，并显示完整路径。
> * **Windows 导入 Chrome 登录状态**：Windows 也能从 Chrome 导入 Cookie，内置浏览器沿用你的登录状态。
> * **PPT 打开就能直接改**：打开本地 PPT 即可直接编辑文字、图表和动画，也能框选内容让 Agent 修改，保存仍为 PPTX。
>
> ***
>
> ## v3.1.10 — 2026-11-01
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.10-arm64.dmg)
> >
> > 下载 v3.1.10
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.10.dmg)
> >
> > 下载 v3.1.10
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.10.exe)
> >
> > 下载 v3.1.10
>
> ### 修复
>
> * **切换 Mini App 窗口前先确认**：切换 Mini App 所在的窗口会重新加载页面，现在会先提示未保存的内容、正在进行的录音、摄像头或屏幕共享可能中断，确认后再切换。
>
> ***
>
> ## v3.1.9 — 2026-10-31
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.9-arm64.dmg)
> >
> > 下载 v3.1.9
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.9.dmg)
> >
> > 下载 v3.1.9
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.9.exe)
> >
> > 下载 v3.1.9
>
> 本次更新让**一个项目可以包含多个文件夹**，搜索可以直接找到消息、网页和文件里的内容，Mini App 能使用摄像头和系统通知，同时修复了长对话中的多项稳定性问题。
>
> ### 新增与优化
>
> * **一个项目，多个文件夹**：项目可以添加多个文件夹，在右侧文件面板中切换浏览。SSH 远程项目暂不支持添加文件夹。
> * **搜索更全**：Cmd/Ctrl+K 搜索可以直接找到消息内容；Cmd/Ctrl+F 的搜索范围跟随右侧面板，可以在网页、文件、侧边对话或 Mini App 中搜索。
> * **@ 文件更快找到**：@ 引用文件时支持模糊匹配，大项目里结果出现得更快。
> * **自定义项目图标**：可以为项目挑选表情图标并设置颜色，在其他设备上同步显示。
> * **等你回答，一眼可见**：Agent 提问等你回答时，侧边栏会在对应会话上标出「需要用户输入」。
> * **目标模式更顺手**：排队消息可以编辑，失败时给出明确提示，执行过程可以折叠；达到预算上限后，修改目标即可继续。
> * **管理侧边对话的排队消息**：从侧边对话发到主对话、仍在排队的消息，可以编辑、删除和调整顺序。
> * **Mini App 支持摄像头和系统通知**：Mini App 可以申请使用摄像头和发送系统通知，安装前可在权限说明中查看。
> * **切回会话，接着读**：切换会话后，会回到你上次阅读的位置。
> * **IM 连续消息按你的设置处理**：在 IM 中连续发来的消息，会按「设置 › 跟进消息行为」排队，或立即发送到当前任务。
> * **程序化工具调用（PTC，Beta）**：在「设置 › 通用」中开启后，Agent 可以通过代码组合调用工具，适合批量处理和多步任务。开启后在新对话或上下文压缩后生效。
>
> ### 修复
>
> * 修复长对话中网页搜索、网站部署因登录状态过期而失败的问题。
> * 降低长会话的内存占用。
> * 应用启动时不再修改你的 Shell 配置文件或 Windows 用户 PATH。
> * MiniMax Code 会出现在系统「打开方式」列表中，但不再自动成为默认程序。
> * 在内置浏览器页面中按 Cmd/Ctrl+R 只刷新当前网页，不再刷新整个应用。
> * 链接无法打开时会给出提示，并可一键复制链接。
> * 内置 Agent 的配置文件缺失或损坏时，启动后会自动恢复，不再出现无法回复。
> * Computer Use 的提示层只在被操作窗口所在的屏幕显示，异常退出后遗留的桌面控制锁会自动释放。
> * 修复右侧面板中 Markdown 相对路径图片不显示的问题。
>
> ***
>
> ## v3.1.7 — 2026-10-28
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.7-arm64.dmg)
> >
> > 下载 v3.1.7
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.7.dmg)
> >
> > 下载 v3.1.7
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.7.exe)
> >
> > 下载 v3.1.7
>
> ### 修复
>
> * 修复 Mini App（如 MiniMax Bot）中 Agent 的提问无法显示、任务卡住的问题。
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.6 — 2026-10-23
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.6-arm64.dmg)
> >
> > 下载 v3.1.6
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.6.dmg)
> >
> > 下载 v3.1.6
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.6.exe)
> >
> > 下载 v3.1.6
>
> 本次更新带来**钩子（Hooks）、下一句建议和更灵活的定时任务**，Agent 提问方式可按习惯自由切换，还新增了自动模式，内置浏览器支持多设备预览，后台任务进度随时可查。让常用流程自动完成，任务进展更清楚。
>
> ### 新增与优化
>
> * **钩子（Hooks）上线**：在「设置 › 插件 › 钩子」中设定命令，Agent 会在任务关键环节自动执行，可全局生效或只对某个项目生效。
> * **下一句建议，帮你想好**：回复结束后输入框会给出一句接着发送的建议，按 Tab 填入、Enter 发送，可在「设置 › 通用 › 偏好设置」中开启。该功能默认关闭，Beta 期间仅对有效订阅用户的官方模型生效，自定义模型（BYOK）不会生成建议；生成建议会计入所选模型的用量。
> * **定时任务更灵活**：定时任务可以接着在已有对话中执行，也新增了只执行一次的「不重复」选项。
> * **多设备网页预览**：内置浏览器打开「设备预览」，就能在覆盖电脑、平板、手机的 13 个预览选项间切换，查看网页效果。
> * **后台任务看得见**：后台运行的任务集中显示在任务概览中，进度随时可查、可随时停止，完成后会提醒你。
> * **Agent 提问，按你的节奏来**：在「设置 › 通用 › 提问设置」中可选阻塞、跳过或自动。自动模式会判断问题轻重，关键问题等你回答，其余自动跳过继续做。
>
> ***
>
> ## v3.1.4 — 2026-10-19
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.4-arm64.dmg)
> >
> > 下载 v3.1.4
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.4.dmg)
> >
> > 下载 v3.1.4
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.4.exe)
> >
> > 下载 v3.1.4
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.3 — 2026-10-18
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.3-arm64.dmg)
> >
> > 下载 v3.1.3
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.3.dmg)
> >
> > 下载 v3.1.3
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.3.exe)
> >
> > 下载 v3.1.3
>
> ### 修复
>
> * 修复了部分已知问题
>
> ***
>
> ## v3.1.2 — 2026-10-17
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.2-arm64.dmg)
> >
> > 下载 v3.1.2
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.2.dmg)
> >
> > 下载 v3.1.2
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.2.exe)
> >
> > 下载 v3.1.2
>
> ### 新功能
>
> * **SideChat 侧边对话**：在本地对话中输入 `/side`，或点击右侧面板的「+」，即可带着当前上下文开启侧边对话，主任务继续运行。也可选中回复中的文字加入侧边对话继续追问，并将侧边对话升级为新的主会话。
> * **MiniMax Bot**：基于 Mini App 的 Bot 团队上线，支持创建群聊与定时任务，在群聊中用 `@` 交接任务。耗时任务在后台继续，完成后将结果带回对话；每个 Bot 都可独立设置模型、推理强度、记忆与外观。
> * **Remote Control 多设备连接**：支持一台手机连接多台电脑，也可从一台电脑连接其他电脑。通过配对码添加设备，选择目标电脑和工作路径，即可查看对应的项目与会话，继续已有任务。
> * **更多文件格式预览**：支持直接预览本地 ZIP 压缩包、XMind 思维导图、邮件文件和 SQLite 数据。可选取支持的导图节点、邮件正文或数据单元格加入对话，继续整理要点或分析内容。
> * **Windows 命令环境选择**：可在设置中选择本机可用的 PowerShell 或 Git Bash，作为 Agent 执行命令的环境。设置仅对新对话生效，已有对话保留原环境。
>
> ### 体验优化
>
> * **Mini App 体验升级**：工作台可独立分析（支持查看进度、中途取消，不占用主会话），可弹出为独立窗口并保留状态，会话列表也会标出正在运行的 Mini App。
>
> ***
>
> ## v3.1.1 — 2026-10-04
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.1-arm64.dmg)
> >
> > 下载 v3.1.1
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.1.dmg)
> >
> > 下载 v3.1.1
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.1.exe)
> >
> > 下载 v3.1.1
>
> ### 新功能
>
> * **限额重置**：订阅用户可在设置的用量页查看可用重置卡和近 30 天的获得、使用记录，选择卡片并确认后重置对应限额。
> * **工作树选择**：以已有 Git 工作树作为项目时，也可选择分支和工作树运行位置。
>
> ### 体验优化
>
> * **用量与订阅提醒**：M Plan 用户新增剩余额度不足和额度耗尽提醒；未开启自动续费的订阅在临近到期时也会收到提醒，便于及时查看用量、重置限额或续费。
> * **会话状态**：会话列表更清晰地显示运行中和等待权限确认的状态，并包含子会话的相关状态提示。
> * **Goal 结果与文件下载**：Goal 完成后显示最终回复，将交付文件集中展示在结果区；下载生成的文件时可先选择保存位置。
>
> ### 修复
>
> * 修复 BYOK 模型拖拽排序保存后恢复原顺序的问题。
> * 修复 Markdown 两位数列表编号被裁剪、问题编号被误识别为标题，以及无语言标记的单行代码块显示异常的问题。
> * 修复桌面安装包缺少 DOCX 技能所需文件的问题。
> * 修复部分问卷续接和上下文压缩后的对话中断问题，并完善模型超时及部分网络错误的自动重试。
>
> ***
>
> ## v3.1.0 — 2026-09-30
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.0-arm64.dmg)
> >
> > 下载 v3.1.0
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.1.0.dmg)
> >
> > 下载 v3.1.0
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.1.0.exe)
> >
> > 下载 v3.1.0
>
> ### MiniMax Code 产品焕新
>
> * **全新视觉体验**：品牌与产品视觉焕新，优化交互细节，让日常使用更加顺畅。
> * **Agent 能力升级**：优化 Computer Use、Mini App、自定义界面外观、Git Graph 面板及 Agent 实时执行动态等体验。
> * **M Plan 上线**：承接并拓展 Token Plan 的订阅能力，订阅价格与文本使用额度保持不变，部分档位支持包括 H3 在内的 MiniMax 全系列模型。
>
> ### 限时活动
>
> * **首月五折**：即日起至 10 月 14 日，新订阅或升级为 M Plan 的用户首月享五折，次月起按原价续订。
> * **国庆七日不限量**：10 月 1 日至 7 日，所有已订阅用户在 MiniMax Code 内使用 M3.1-Flash-Preview 不限量。
> * **老用户积分回馈**：本次更新发布后 24 小时内，为所有 Token Plan 用户发放额外积分福利。
>
> ***
>
> ## v3.0.74 — 2026-09-28
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.74-arm64.dmg)
> >
> > 下载 v3.0.74
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.74.dmg)
> >
> > 下载 v3.0.74
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.74.exe)
> >
> > 下载 v3.0.74
>
> ### 新功能
>
> * **M3.1-Flash-Preview**：MiniMax 最新文本模型首发接入 MiniMax Code，覆盖从 Bug 修复到完整功能开发的日常开发任务。
>
> ### 限时活动
>
> * **签到双倍积分**：9 月 28 日至 10 月 7 日，登录 MiniMax Code 完成每日签到可领取双倍免费积分，新老用户均可参与；积分可用于平台支持的文本及多模态模型。
> * **Token Plan 额度重置**：M3.1-Flash-Preview 上线后，全体用户的 Token Plan 额度已重置。
>
> ***
>
> ## v3.0.73 — 2026-09-18
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.73-arm64.dmg)
> >
> > 下载 v3.0.73
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.73.dmg)
> >
> > 下载 v3.0.73
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.73.exe)
> >
> > 下载 v3.0.73
>
> ### 修复
>
> * 修复了已知问题。
>
> ***
>
> ## v3.0.72 — 2026-09-14
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.72-arm64.dmg)
> >
> > 下载 v3.0.72
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.72.dmg)
> >
> > 下载 v3.0.72
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.72.exe)
> >
> > 下载 v3.0.72
>
> ### 新功能
>
> * **端云任务接力**：支持将本地任务交接给云端继续执行，可确认交接文件，并在云端完成后下载产物或对比本地文件差异后同步。
> * **无限画布 HTML 预览与标注**：支持将 HTML 文件拖入画布并排预览、滚动查看长页面、调整预览尺寸，并对页面元素或选区添加评论后交给 Agent 修改。
> * **语音输入**：输入框新增麦克风入口，支持实时语音转文字，并可将转写内容追加到已有输入后。
> * **Subagent 独立对话**：Subagent 新增独立对话入口，并支持集中配置名称、头像、工作指令和模型。
> * **站内信**：左下角新增消息中心，集中展示版本更新、官方活动、使用教程和账户相关提醒。
>
> ***
>
> ## v3.0.71 — 2026-09-11
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.71-arm64.dmg)
> >
> > 下载 v3.0.71
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.71.dmg)
> >
> > 下载 v3.0.71
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.70.exe)
> >
> > 下载 v3.0.70
>
> ### 体验优化
>
> * 更新 macOS 应用签名证书，提升安装与启动兼容性。
>
> ### 修复
>
> * 修复了已知问题。
>
> ***
>
> ## v3.0.70 — 2026-09-10
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.70-arm64.dmg)
> >
> > 下载 v3.0.70
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.70.dmg)
> >
> > 下载 v3.0.70
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.70.exe)
> >
> > 下载 v3.0.70
>
> ### 修复
>
> * 修复了登录相关的问题。
>
> ***
>
> ## v3.0.69 — 2026-09-08
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.69-arm64.dmg)
> >
> > 下载 v3.0.69
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.69.dmg)
> >
> > 下载 v3.0.69
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.69.exe)
> >
> > 下载 v3.0.69
>
> ### 新功能
>
> * **无限画布**：将对话和工作区中的图片、视频集中到画布上，支持搜索、筛选、预览和批量管理素材，并可将选中的素材加回对话继续创作。
> * **端云同步**：桌面端会话列表可同时展示本地和云端会话，并支持从桌面端发起、查看和下载云端任务产出。
> * **H3 Max**：接入 H3 Max 视频模型，支持文生视频、图生视频、480p/768p 分辨率和同步生成声音。
> * **自定义 Mini App**：可通过自然语言搭建个人可视化工作台，并持续调整页面、模块和数据源。
>
> ### 体验优化
>
> * **AI 水印**：生成图片时可选择关闭水印，并可在设置中随时调整；默认水印样式也更协调。
> * **Git 与代码审查**：支持审查全部未提交改动或上一轮 Agent 产生的修改，可直接打开原文件、标记已查看，并保留 Diff 展示偏好。
>
> ***
>
> ## v3.0.68 — 2026-08-27
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.68-arm64.dmg)
> >
> > 下载 v3.0.68
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.68.dmg)
> >
> > 下载 v3.0.68
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.68.exe)
> >
> > 下载 v3.0.68
>
> ### 新功能
>
> * **记忆管理**：设置页新增记忆管理能力，新建对话时也可以选择是否使用和生成记忆。
> * **Goal 模式**：优化长任务执行过程中的重复回复、循环执行和中断问题，并支持随时补充要求、调整目标和查看状态。
> * **Browser Use**：增强网页读取、表单填写和问题诊断能力，可辅助识别报错、加载异常和请求失败。
> * **Remote Control**：新增产物下载与任务通知卡片，并优化远程场景下的 Plan、Goal、分支和 Worktree 管理体验。
>
> ### 体验优化
>
> * **设置搜索**：支持按关键词快速定位模型、连接、快捷键、Worktree、自定义指令等设置项。
> * **项目创建**：优化创建项目流程与相关引导。
> * **权限与稳定性**：优化权限管理、浏览器验证与运行稳定性。
>
> ***
>
> ## v3.0.67 — 2026-08-26
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.67-arm64.dmg)
> >
> > 下载 v3.0.67
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.67.dmg)
> >
> > 下载 v3.0.67
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.67.exe)
> >
> > 下载 v3.0.67
>
> ### 修复
>
> * 修复了已知问题。
>
> ***
>
> ## v3.0.66 — 2026-08-19
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.66-arm64.dmg)
> >
> > 下载 v3.0.66
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.66.dmg)
> >
> > 下载 v3.0.66
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.66.exe)
> >
> > 下载 v3.0.66
>
> ### 新功能
>
> * **H3 视频生成**：旗舰视频模型 H3 正式接入，结合内置 Skills、Browser Use、Remote Control 和 Goal，就能把创意快速变成视频。
> * **Site / Fork & Rewind / Plan**：新增站点管理、会话分支与回溯，以及先规划后执行的 Plan 模式。
> * **MCP Servers**：新增独立配置入口，集中查看、添加和管理 MCP Server。
> * **文件划词评论和预览**：支持对选中文本添加评论，并优化 markdown、svg、latex 等文件的预览与源码切换。
>
> ### 体验优化
>
> * **Worktree 管理**：可在设置中统一查看和清理 Worktree，自动保护正在使用、未提交或已锁定的目录。
> * **插件市场**：新增 WPS 金山文档、企业微信等办公插件。
> * **BYOK**：支持配置 Model ID、上下文窗口、最大输出 Token 和推理等级等模型参数。
> * **Goal**：优化长任务持续执行、计时展示，以及暂停、编辑、删除等操作入口。
>
> ## v3.0.65 — 2026-08-13
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.65-arm64.dmg)
> >
> > 下载 v3.0.65
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.65.dmg)
> >
> > 下载 v3.0.65
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.65.exe)
> >
> > 下载 v3.0.65
>
> ### 修复
>
> * 修复了已知问题。
>
> ***
>
> ## v3.0.63 — 2026-08-12
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.63-arm64.dmg)
> >
> > 下载 v3.0.63
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.63.dmg)
> >
> > 下载 v3.0.63
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.63.exe)
> >
> > 下载 v3.0.63
>
> ### 新功能
>
> * **插件市场**：新增内置插件市场，首批支持金融数据、企业信息、法律检索、知识整理和 Office 等插件。
> * **Code Review**：新增内置 Review 指令，可一键审查本地代码变更并定位到具体代码行。
> * **Red Skill 搜索**：新增小红书 Red Skill 搜索入口。
>
> ### 体验优化
>
> * **对话导航**：长对话支持快速跳转到目标轮次。
> * **Browser Use 2.0**：新增多 Tab 支持，可在同一任务中打开、保留并切换多个网页。
> * **账户、计费与用量**：优化账户状态、计费与用量展示。
> * **Windows 自定义目录**：Windows 支持自定义 MiniMax Code 数据目录。
>
> ***
>
> ## v3.0.60 — 2026-08-07
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.60-arm64.dmg)
> >
> > 下载 v3.0.60
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.60.dmg)
> >
> > 下载 v3.0.60
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.60.exe)
> >
> > 下载 v3.0.60
>
> ### 修复
>
> * 修复了对话流上传文件的问题。
>
> ***
>
> ## v3.0.59 — 2026-08-05
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.59-arm64.dmg)
> >
> > 下载 v3.0.59
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.59.dmg)
> >
> > 下载 v3.0.59
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.59.exe)
> >
> > 下载 v3.0.59
>
> ### 修复
>
> * 修复了一些已知问题。
>
> ***
>
> ## v3.0.58 — 2026-08-05
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.58-arm64.dmg)
> >
> > 下载 v3.0.58
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.58.dmg)
> >
> > 下载 v3.0.58
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.58.exe)
> >
> > 下载 v3.0.58
>
> ### 新功能
>
> * **每日签到**：每日签到可领取 400 积分，连续签到第 4 天和第 7 天单日奖励加码至 1000 积分；完成一周签到累计可领取 4000 积分。积分到账后 30 天内有效，可用于 MiniMax Code 的各类任务。
> * **对话流划词评论**：选中 Agent 回复中的文字、代码或表格即可添加引用和评论，支持同时标注多处内容并随下一条指令发送。
> * **主动记忆**：自动沉淀沟通偏好、工作习惯、项目约定和问题解决经验，并在后续相关任务中按需调用，减少重复说明。
> * **回复点赞与点踩**：可对每条 Agent 回复单独点赞或点踩，并补充具体原因，帮助持续改善回答与执行质量。
>
> ### 体验优化
>
> * **用量与计费**：用量页面新增上下文窗口占用明细，按消息、工具、技能、系统提示词和记忆等内容拆分展示；额度接近上限或耗尽时会及时提醒，并提供相应入口。
> * **Windows Office 文件预览**：Windows 桌面端新增 PPTX 预览，现已支持 DOCX、XLSX 和 PPTX 三类常用 Office 文件，可直接查看对话附件和本地文件。
> * **Browser Use**：内置 Browser 新增移动端预览模式；Agent 操作网页时显示可视光标和移动轨迹；普通网页与本地开发页面可分别选择内置 Browser 或系统默认浏览器，偏好会自动保存。
>
> ***
>
> ## v3.0.57 — 2026-07-30
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.57-arm64.dmg)
> >
> > 下载 v3.0.57
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.57.dmg)
> >
> > 下载 v3.0.57
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.57.exe)
> >
> > 下载 v3.0.57
>
> ### 修复
>
> * 修复了已知问题。
>
> ***
>
> ## v3.0.56 — 2026-07-29
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.56-arm64.dmg)
> >
> > 下载 v3.0.56
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.56.dmg)
> >
> > 下载 v3.0.56
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.56.exe)
> >
> > 下载 v3.0.56
>
> ### 修复
>
> * 修复了代理相关的网络错误问题。
>
> ***
>
> ## v3.0.55 — 2026-07-28
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.55-arm64.dmg)
> >
> > 下载 v3.0.55
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.55.dmg)
> >
> > 下载 v3.0.55
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.55.exe)
> >
> > 下载 v3.0.55
>
> ### 修复
>
> * 修复了边界条件下历史记录的显示异常。
>
> ***
>
> ## v3.0.54 — 2026-07-27
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.54-arm64.dmg)
> >
> > 下载 v3.0.54
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.54.dmg)
> >
> > 下载 v3.0.54
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.54.exe)
> >
> > 下载 v3.0.54
>
> ### 新功能
>
> * **浏览器操控**：MiniMax Code 现在可以在内置浏览器中连续读取页面、填写内容、上传当前任务或工作区中的文件，并自动检查操作结果。遇到发布、发送、提交等对外操作时，会在执行前再次向你确认。首次使用时，也可以在确认后从 Chrome 导入 Cookie，复用已有登录状态；导入不包含浏览历史、缓存和已保存的密码。
> * **Goal 模式**：你可以将复杂、耗时的任务设为 Goal，让 MiniMax Code 围绕目标持续推进。过程中可以随时查看当前状态和已用时间；任务需要补充信息或申请权限时，Agent 会在对应节点提问或发起审批；目标完成或无法继续时，也会给出明确结果。
> * **用户反馈中心**：问题反馈与响应流程升级。现在可以通过左下角菜单或对话中的反馈入口提交问题，系统会自动附上当前任务、工作区、客户端版本等信息，并支持添加截图和诊断日志；如有隐私顾虑，也可以关闭日志上传。提交后，可在「我的反馈」中查看工单编号与处理状态。
>
> ### 体验优化
>
> * **对话文件输出优化**：对话中的文件输出与交互全面升级。MiniMax Code 生成或引用的文件会以更清晰的结果形式呈现，点击即可在项目中精准定位文件、目录或对应代码行。
> * **默认快捷键**：新增默认快捷键，并在设置中提供统一的快捷键管理入口。你可以搜索、修改、删除或恢复快捷键；新建任务、打开项目、搜索、切换侧边栏、打开终端和切换任务等常用操作都可以通过键盘快速完成。
>
> ***
>
> ## v3.0.52 — 2026-07-20
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.52-arm64.dmg)
> >
> > 下载 v3.0.52
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.52.dmg)
> >
> > 下载 v3.0.52
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.52.exe)
> >
> > 下载 v3.0.52
>
> ### 新功能
>
> MiniMax Code 2.0 底层框架打磨完毕，新功能如约而至。这次给大家带来的是一整套催更已久功能：
>
> * **远程控制**：支持手机连接桌面端 Agent，查看进度、发送指令并处理权限审批。
> * **内置浏览器**：可在应用侧边栏直接打开网页与 HTML 产物，在同一任务中完成网页调试和代码修改。
> * **Coding / Work 双模式**：Coding 模式保留开发上下文与代码管理工具；Work 模式简化技术细节，聚焦任务进度和最终交付。
> * **BYOK 模型配置**：支持 MiniMax API Key，以及通过 Base URL、API Key 和 Model Name 添加自定义供应商。
>
> ***
>
> ## v3.0.50\~v3.0.51 — 2026-07-14
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.51-arm64.dmg)
> >
> > 下载 v3.0.51
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.51.dmg)
> >
> > 下载 v3.0.51
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.51.exe)
> >
> > 下载 v3.0.51
>
> ### Bug 修复
>
> * 修复部分用户升级后，历史对话可能出现「LLM 服务异常」、回复中断或无法继续对话的问题。
>
> ***
>
> ## v3.0.48\~v3.0.49 — 2026-07-13
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.49-arm64.dmg)
> >
> > 下载 v3.0.49
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.49.dmg)
> >
> > 下载 v3.0.49
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.49.exe)
> >
> > 下载 v3.0.49
>
> ### MiniMax Code 2.0 正式上线
>
> 我们对 MiniMax Code 底层进行了全面重构。无论是日常对话、办公协作，还是长程复杂任务，都将有更流畅、更稳定的体验。
>
> ### 体验优化
>
> * 缩短新建会话到首次输出的等待时间，首 Token 的 P95/P99 尾延迟降低 90% 以上。
> * 减少对话过程中的异常中断和静默卡死；发生错误时提供更明确的状态反馈。
> * 优化会话状态和工具调用信息的保存与传递，降低会话意外丢失或执行上下文中断的情况。
> * 精简运行时依赖，改善低内存设备上的运行体验。
> * 优化 Windows 安装流程，缩短安装等待时间。
>
> ***
>
> ## v3.0.47— 2026-06-22
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.47-arm64.dmg)
> >
> > 下载 v3.0.47
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.47.dmg)
> >
> > 下载 v3.0.47
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.47.exe)
> >
> > 下载 v3.0.47
>
> ### Bug 修复
>
> * 修复部分代理情况下服务不可用的问题；
> * 修复已安装opencode用户跟内置opencode用户的版本数据冲突问题；
>
> ***
>
> ## v3.0.46 — 2026-06-14
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.46-arm64.dmg)
> >
> > 下载 v3.0.46
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.46.dmg)
> >
> > 下载 v3.0.46
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.46.exe)
> >
> > 下载 v3.0.46
>
> ### 新功能
>
> * **Worktree 基准分支选择**：新建 Worktree 时可手动选择 base ref，跨聊天界面统一校验。
>
> ### 体验优化
>
> * 上下文压缩（/compact）全流程状态反馈：思考指示器 → pending 状态 → 自动刷新历史。
> * TurnDiffCard 按用户回合展示，Agent Team 多 turn 只在回合末尾出卡；scratchpad/memory 变更不再污染 diff。
> * 侧边栏视觉细节对齐 Figma，项目排序持久化，归档时分组位置稳定。
> * Agent Team 切换为显式用户开关，深度研究 Skill 退役（需 /team 显式触发）。
> * Skill Hub 去重、Workspace 面板滚动修复、Slash 命令幽灵条目修复。
> * 用户图片正确渲染为图片，问卷内部协议文本不再泄漏。
>
> ### Bug 修复
>
> * 流式卡死心跳检测与恢复机制、工具调用黑洞被动恢复、SSE 心跳扩展。
> * Windows：Team plan EPERM rename、插件目录冒号兼容、悬空 junction 启动崩溃、TLS 根证书信任。
> * macOS 更新竞态修复、GUI 启动器 ENAMETOOLONG 容错、Daemon 健康检查超时提升。
> * MCP JSON 损坏优雅恢复、Cron 孤儿会话清理、bash 超时描述一致性。
> * /resume 续传判断、Compaction 回归修复、Session 恢复加载器闪烁优化。
>
> ### 安全
>
> * mavis-trash 全面加固：标志解析、路径安全检查、根目录保护绕过修复。
> * Telegram/IM 首次私信发送者强制验证，非 p2p 事件硬阻断。
>
> #### **其他**
>
> * 因兼容性体验问题，Computer Use 暂时下线，下一个版本优化后会重新上线。
>
> ***
>
> ## v3.0.37\~v3.0.40 — 2026-06-08
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.40-arm64.dmg)
> >
> > 下载 v3.0.40
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.40.dmg)
> >
> > 下载 v3.0.40
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.40.exe)
> >
> > 下载 v3.0.40
>
> ### 功能上新
>
> * **IM /stop 命令**：在微信、飞书、Telegram 频道中发送 `/stop` 即可中断 Agent 回复，与桌面端「停止」按钮一致。
> * **IM 排队提示**：微信等文本频道在消息排队时显示队列位置，不再让用户猜测消息是否送达。
> * **定时任务自动推送**：定时任务完成后，结果自动推送到所有绑定该 Agent 的 IM 频道，无需额外配置。
> * **IDE 快速打开**：聊天顶栏新增 IDE 选择器，支持一键在 Cursor、VS Code、WebStorm、Zed 等 20+ 编辑器中打开项目。
> * **代码变更悬停预览**：鼠标悬停文件改动行即可弹出 diff 预览，无需打开完整审查面板。
> * **Skill 中文化**：内置 Skill 在斜杠命令面板中显示中文名称和描述，搜索同时支持中英文。
> * **Deep Research 快捷入口**：「+」菜单和斜杠面板顶部新增 Deep Research 直达入口。
> * **问题反馈群入口**：侧边栏用户菜单新增扫码加入飞书反馈群。
>
> ### 体验优化
>
> * 用量面板重设计，展示 5 小时窗口用量、每周用量、视频配额和积分余额。
> * 侧边栏历史默认按项目分组，状态点替代文件夹图标，项目组可折叠。
> * 模型选择器旁新增独立 Thinking 切换按钮。
> * 工具栏下拉菜单统一组件，靠近屏幕边缘自动翻转。
> * 问题反馈升级为工单流程，自动附带截图、任务上下文和诊断日志，并可在「我的反馈」中查看状态。
> * Markdown 链接在系统浏览器打开，锚点支持页内跳转。
> * 首屏 HTTP 请求合并缓存，减少并发尖峰。
> * 长对话代码块懒渲染，滚动到可视区时才高亮，不再卡顿。
>
> ### 修复
>
> * 修复 Windows 安装路径含中文字符时 CLI 无法启动。
> * 修复 Windows mavis-trash 误跟随 junction 删除目标数据。
> * 修复 Windows「在文件管理器中显示」无法选中文件。
> * 修复 Windows Intel 核显设备 GPU 崩溃导致应用无法启动。
> * 修复定时任务删除后侧边栏仍残留显示。
> * 修复 OpenCode 会话重启后状态丢失。
> * 修复深色模式下 tooltip 文字不可读。
>
> ### 安全
>
> * 工作目录外文件读取纳入权限模式审查。
>
> ***
>
> ## v3.0.34 \~ v3.0.36 — 2026-06-04
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.36-arm64.dmg)
> >
> > 下载 v3.0.36
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.36.dmg)
> >
> > 下载 v3.0.36
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.36.exe)
> >
> > 下载 v3.0.36
>
> ### 功能上新
>
> * **运行位置选择器**：新建对话时可选择在当前项目运行、创建独立分支或切换已有分支，替代原有的 Worktree 开关。
> * **代码变更审查**：新增文件预览面板，支持 diff 对比和一键提交，审查 Agent 代码改动更直观。
> * **侧边栏搜索**：桌面端侧边栏支持按关键词搜索历史对话。
> * **环境变量管理**：对话中安全管理密钥和环境变量，Agent 执行任务时可自动使用。
> * **深度研究**：内置五步深度研究 Skill，自动搜索、分析多来源并输出有依据的报告。
> * **Agent Team 增强**：新增任务详情面板，长时间任务自动检测卡死并恢复，决策等待自动降频。
> * **追加消息**：Agent 工作时可继续发送补充消息，自动排队注入。
> * **任务历史按项目分组**：侧边栏支持按项目目录分组查看历史对话。
> * **全局快捷键可禁用**：全局唤起快捷键可设为空来关闭，避免快捷键冲突。
>
> ### 体验优化
>
> * 首页工具栏重新设计，Team 模式切换移入菜单。
> * Slash 命令面板保持子菜单悬停打开，多图预览顺序与缩略图对齐。
> * 侧边栏 Agent 列表交互风格与会话历史统一。
>
> ### 修复
>
> * 修复 Windows 内置 Skill 兼容性问题，现自动通过 Git Bash 运行。
> * 修复 Windows PowerShell 处理 UTF-8 文件时的编码损坏问题。
> * 修复部分企业网络代理环境导致连接异常。
> * 修复微信二维码绑定过期后不自动刷新。
> * 修复对话上下文超限时缺少恢复提示。
>
> ***
>
> ## v3.0.33 — 2026-05-29
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.33-arm64.dmg)
> >
> > 下载 v3.0.33
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.33.dmg)
> >
> > 下载 v3.0.33
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.33.exe)
> >
> > 下载 v3.0.33
>
> ### 功能上新
>
> * **桌面端品牌升级**：桌面端正式更名为 MiniMax Code，Dock / 任务栏展示新名称，新增 minimax 命令行快捷方式。
> * **多步问答增强**：问答组件支持关闭、跳过和纯文本自由回复，默认对所有用户开启。
> * **Skill 自动发现**：自动扫描并导入 Claude Code、Codex 等工具的已有 Skill，无需手动安装。
> * **滚动快速定位**：点击「回到底部」按钮单击跳到上一条提问，双击直达顶部。
>
> ### 体验优化
>
> * Slash 命令名称更简洁，自动去除冗余前缀。
> * AI 回复操作按钮左对齐到正文，文件选择器弹窗居中显示。
> * 定时任务自动归档默认关闭，点击任务时自动刷新执行记录。
> * 侧边栏 Agent 区默认收起，项目选择器自动判断弹出方向。
> * 引导页和品牌相关视觉更新。
>
> ### 修复
>
> * 修复 Windows 品牌迁移时安装路径和快捷方式异常。
> * 修复权限系统在全量授权模式下文件删除未正确处理。
> * 修复定时任务 Agent 选择器显示异常。
>
> ***
>
> ## v3.0.32 — 2026-05-26
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.32-arm64.dmg)
> >
> > 下载 v3.0.32
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.32.dmg)
> >
> > 下载 v3.0.32
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.32.exe)
> >
> > 下载 v3.0.32
>
> ### 功能上新
>
> * **默认对话一键清空**：首页默认对话支持清空操作，任务通知开关跨会话保持。
> * **会话归档自动生成标题**：历史对话归档时自动生成简短主题摘要，方便查找。
> * **侧边栏右键菜单**：置顶和历史会话支持右键操作，「标记」重命名为「置顶」。
> * **Windows 安装优化**：自动创建桌面快捷方式，安装到系统目录时给出提示，启动时自动配置防火墙规则。
> * **智能防休眠**：仅在 Agent 执行任务时阻止休眠，空闲时不再干扰系统休眠。
> * **Settings 快捷键**：Windows 上支持 Ctrl+, 快速打开设置。
>
> ### 体验优化
>
> * 输入框只有带 http(s):// 的链接才自动识别，避免普通文字误识别。
> * @文件引用搜索结果悬浮显示完整路径。
> * 飞书 IM 卡片交互和通知样式优化。
> * 长代码回复支持横向滚动，多处视觉细节打磨。
>
> ### 修复
>
> * 修复定时任务 Agent 选择器显示异常的问题。
> * 修复 IM 消息过滤规则重启后失效的问题。
> * 修复小窗模式下项目选择器弹出方向异常。
> * 提升部分企业网络下的 SSL 连接兼容性。
>
> ***
>
> ## v3.0.31 — 2026-05-23
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.31-arm64.dmg)
> >
> > 下载 v3.0.31
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.31.dmg)
> >
> > 下载 v3.0.31
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.31.exe)
> >
> > 下载 v3.0.31
>
> ### 体验优化
>
> * 权限系统对复合命令和文件删除的处理更加准确。
>
> ### 修复
>
> * 修复部分场景下权限规则未正确生效的问题。
>
> ## v3.0.30 — 2026-05-22
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.30-arm64.dmg)
> >
> > 下载 v3.0.30
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.30.dmg)
> >
> > 下载 v3.0.30
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.30.exe)
> >
> > 下载 v3.0.30
>
> ### 功能上新
>
> * **Skill 生命周期管理**：Skill 面板新增「需要关注」和「已归档」筛选，支持一键保留、归档、置顶或恢复，长期未使用的 Skill 自动归档并通知。
> * **Skill 批量导入**：从 GitHub 导入 Skill 支持预览仓库内容，可一次选择多个 Skill 批量安装。
> * **多步问答交互**：Agent 可向用户发起结构化多步提问，支持单选、多选、自由输入和说明图片。
> * **内容过滤友好回退**：模型无法回答时不再显示错误提示，消息自动回填输入框，改写后可直接重发。
> * **头像点击上传**：在首页点击 Agent 头像即可上传自定义头像。
> * **消息悬停时间戳**：鼠标悬停可查看消息发送时间。
> * **Worktree 模式切换**：新建对话时可选择是否启用代码隔离开发模式。
> * **订阅等级展示**：用户菜单展示当前订阅等级，支持一键跳转升级。
>
> ### 体验优化
>
> * 对话中 Markdown 标题层级自动优化，视觉更清晰。
> * 文件夹权限统一：一次授权即可覆盖读取、写入、编辑、搜索等全部操作，不再重复弹窗。
> * 常见命令组合的权限判断更智能，日常操作弹窗明显减少。
> * 定时任务面板和 IM 连接面板视觉打磨。
>
> ### 修复
>
> * 修复桌面端重启后偶现「服务启动失败」的问题。
> * 修复关闭标签页时的内存泄漏。
> * 修复部分多行命令被权限系统误拦截的问题。
> * 修复部分场景下 Agent 工具调用参数不准确的问题。
> * Windows 上防火墙拦截时展示专属引导提示。
>
> ***
>
> ## v3.0.29 — 2026-05-20
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.29-arm64.dmg)
> >
> > 下载 v3.0.29
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.29.dmg)
> >
> > 下载 v3.0.29
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.29.exe)
> >
> > 下载 v3.0.29
>
> ### 体验优化
>
> * Agent 反思记录以卡片形式展示，不再占用对话流。
> * 用户级记忆写入增加理由验证，防止项目信息误入个人记忆。
>
> ***
>
> ## v3.0.28 — 2026-05-19
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.28-arm64.dmg)
> >
> > 下载 v3.0.28
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.28.dmg)
> >
> > 下载 v3.0.28
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.28.exe)
> >
> > 下载 v3.0.28
>
> ### 功能上新
>
> * **会话内搜索（Cmd+F / Ctrl+F）**：在对话中按快捷键即可搜索当前会话内容，支持关键词高亮和上下导航。
> * **MCP 工具原生暴露**：指定的 MCP 工具可注册为模型原生工具，提升调用效率和成功率。
> * **Windows 回收站支持**：文件删除操作现通过系统回收站执行，支持恢复误删文件。
> * **权限审查理由展示**：权限卡片现展示 LLM 审查理由，帮助用户理解为何需要确认。
> * **聊天滚动进度条**：长对话中新增滚动进度指示，直观了解当前位置。
>
> ### 体验优化
>
> * 权限模式下拉框排序调整为：主动询问 → 智能授权 → 始终授权。
> * 「永远允许」统一为「始终允许」，对齐系统原生措辞。
> * 临时目录和家目录读操作自动放行，减少不必要的权限弹窗。
>
> ### 安全加固
>
> * 建立 HARD / SOFT 双级风险注册表，高危命令直接拦截，中风险交由 LLM 上下文判定。
> * 新增 Windows 删除命令、磁盘擦除、反向 Shell、解释器内联删除等多类危险操作检测。
>
> ***
>
> ## v3.0.27 — 2026-05-16
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.27-arm64.dmg)
> >
> > 下载 v3.0.27
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.27.dmg)
> >
> > 下载 v3.0.27
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.27.exe)
> >
> > 下载 v3.0.27
>
> ### 功能上新
>
> * **积分额度体系完善**：额度用尽时展示明确提示并支持跳转续费，不再出现无限加载。
> * **首页快捷操作**：输入框下方新增快捷入口，一键开始创建团队、幻灯片、PDF、文档、表格等任务。
> * **飞书一键授权**：完成飞书应用注册后自动触发用户授权，一次扫码获得常用权限集。
> * **桌面通知**：Agent 遇到错误或需要权限确认时自动发送系统通知。
> * **定时任务增强**：新增每小时频率选项和 /watch 快捷命令，定时任务结果卡片展示更直观。
> * **Deeplink 支持**：支持通过链接直接跳转到指定会话。
>
> ### 体验优化
>
> * Markdown 排版全面升级：标题、表格、代码块、引用块按设计稿重做。
> * 项目选择器优化：Windows 路径按文件夹名显示，悬停展示完整路径。
> * Activity 面板重构：新增隐私保护和日期翻页导航。
>
> ### 安全加固
>
> * 权限分类器从二元升级为三态（允许 / 确认 / 阻止），90+ 常用命令纳入快速通道。
> * 灾难性命令必须经过用户确认，无法绕过。
>
> ### 修复
>
> * 修复 API 失败导致 Agent 无限重启的问题。
> * 修复 SSE 重连时进程泄漏（Windows 上曾出现 100+ 进程）。
> * 修复 Electron 退出时孤儿进程残留。
> * 修复更新后重新出现引导页的问题。
>
> ***
>
> ## v3.0.26 — 2026-05-14
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.26-arm64.dmg)
> >
> > 下载 v3.0.26
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.26.dmg)
> >
> > 下载 v3.0.26
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.26.exe)
> >
> > 下载 v3.0.26
>
> ### 体验优化
>
> * **权限模式简化**：权限模式选择精简为智能授权和始终授权两档。
> * **权限卡片作用域**：权限弹窗现在仅展示当前活跃会话的请求，不再混入其他会话。
> * **图片压缩链路优化**：提升上传效率。
>
> ### 修复
>
> * 修复 IM 消息回复异常的问题。
> * 多处界面稳定性优化。
>
> ***
>
> ## v3.0.25 — 2026-05-13
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.25-arm64.dmg)
> >
> > 下载 v3.0.25
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.25.dmg)
> >
> > 下载 v3.0.25
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.25.exe)
> >
> > 下载 v3.0.25
>
> ### 体验优化
>
> * 内置 Skills 状态修正为已安装，确保功能正常调用。
> * 迁移引导弹窗视觉升级，文案更清晰。
>
> ### 修复
>
> * 修复多处 Windows 兼容性问题。
>
> ***
>
> ## v3.0.24 — 2026-05-13
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.24-arm64.dmg)
> >
> > 下载 v3.0.24
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.24.dmg)
> >
> > 下载 v3.0.24
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.24.exe)
> >
> > 下载 v3.0.24
>
> ### 功能上新
>
> * **输入框图片预览**：在消息发送前可预览即将附带的图片。
> * **侧边栏无项目会话标识**：无关联项目的会话以小圆点图标区分显示。
> * **工作区面板优化**：Working Folders 区域支持内部滚动，不再撑开页面。
> * **防休眠默认开启**：新安装默认阻止系统休眠，确保长时间任务不中断。
>
> ### 体验优化
>
> * 头像组件统一，视觉风格更一致。
> * 暗色模式扫光效果修复。
> * Team 成员用量展示兼容优化。
>
> ### 修复
>
> * 修复切换会话时数据续传异常的问题。
> * 修复排队消息被错误中断的问题。
>
> ***
>
> ## v3.0.23 — 2026-05-11
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.23-arm64.dmg)
> >
> > 下载 v3.0.23
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.23.dmg)
> >
> > 下载 v3.0.23
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.23.exe)
> >
> > 下载 v3.0.23
>
> ### 功能上新
>
> * **侧边栏置顶 & 拖拽排序**：支持将常用会话置顶，并通过拖拽自由排序。
> * **Session 级别消息管理**：支持在会话级别管理和组织消息。
> * **工作洞察**：Activity 面板新增工作洞察分析，智能感知是否有多模态模型可用。
> * **自动压缩摘要**：长对话自动压缩时以折叠块展示摘要，保持界面简洁。
>
> ### 体验优化
>
> * 会话轮转机制升级，切换更顺畅。
> * IM 消息过滤处理优化。
> * 登出时自动清除 Daemon 登录态。
>
> ### 修复
>
> * 修复 IM 多条消息发送链路问题。
> * 修复 Windows 安装名称显示异常。
>
> ***
>
> ## v3.0.22 — 2026-05-08
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.22-arm64.dmg)
> >
> > 下载 v3.0.22
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.22.dmg)
> >
> > 下载 v3.0.22
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.22.exe)
> >
> > 下载 v3.0.22
>
> ### 功能上新
>
> * **富文本输入框**：输入框升级为富文本编辑器，支持更丰富的输入格式。
> * **@文件引用**：在对话中通过 @ 符号引用文件，Agent 可直接读取和处理。
> * **小窗默认使用主 Agent**：小窗唤起时默认使用主 Agent，无需额外选择。
>
> ### 修复
>
> * 优化立即发送和加载体验。
> * 修复多处权限和安全相关的边缘问题。
>
> ***
>
> ## v3.0.21 — 2026-05-06
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.21-arm64.dmg)
> >
> > 下载 v3.0.21
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.21.dmg)
> >
> > 下载 v3.0.21
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.21.exe)
> >
> > 下载 v3.0.21
>
> ### 功能上新
>
> * **上传流程统一**：文件上传链路统一，体验更一致。
>
> ### 体验优化
>
> * Agent Team 等待加载状态展示优化。
> * 滚动和展开折叠交互优化。
>
> ### 修复
>
> * 修复 Electron 打包签名时符号链接处理问题。
> * 修复插件 SDK 依赖在冷启动时的加载延迟。
> * 修复 MCP 工具调用时 Token 丢失的问题。
>
> ***
>
> ## v3.0.20 — 2026-05-01
>
> > [card] [macOS（Apple 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.20-arm64.dmg)
> >
> > 下载 v3.0.20
>
> > [card] [macOS（Intel 芯片）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code-3.0.20.dmg)
> >
> > 下载 v3.0.20
>
> > [card] [Windows（64 位）](https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%203.0.20.exe)
> >
> > 下载 v3.0.20
>
> ### 全新架构上线
>
> **MiniMax Code 桌面端全面升级为新一代架构**，从底层重新构建，带来更强大的 Agent 能力和更流畅的使用体验。
>
> ### 功能上新
>
> * **Agent 人设系统**：支持为 Agent 配置独立人设，包括性格、行为风格和专业领域，打造个性化的 AI 助手。
> * **跨会话记忆**：三层记忆体系（用户 / Agent / 项目），Agent 跨对话持续学习和记忆。
> * **多 Agent 协作**：支持多个子 Agent 并行工作，自动拆分和分配复杂任务。
> * **安全防护体系**：内置内容安全和权限管理系统，Agent 执行敏感操作前主动确认。
> * **MCP 工具集成**：支持接入 MCP 工具生态，扩展 Agent 的能力边界。
> * **多渠道接入**：打通飞书、Telegram 等 IM 渠道，支持 7×24 小时实时对话。
> * **定时任务**：支持自然语言创建周期任务，Agent 自动执行并汇报结果。

> [tab] CLI
>
> ## 0.8.8 · 2026-12-10
>
> ### 新增功能
>
> * 未登录 MiniMax 账号、无本地已保存区域偏好且未设置 `MAVIS_REGION` 时，CLI 按系统 IANA 时区自动推断默认区域（中国大陆时区默认 `cn`，其他时区默认海外 `en`）。
> * 支持通过环境变量 `MCODE_DISABLE_TELEMETRY=1`、`DO_NOT_TRACK=1`、`MCODE_OFFLINE=1` 或在当前 profile 的 `config.yaml` 中设置 `offline: true`，在交互式 TUI 及 `mcode exec`、`mcode acp`、`mcode app-server` 等子命令中统一关闭使用事件、客户端与内嵌 Runtime 指标、自动故障报告、评测轨迹上报、启动与守护进程自动更新检查及后台模型目录刷新；显式登录、手动更新（`mcode update` / `/update`）与模型请求不受影响。
> * Computer Use 新增紧凑交互观察视图与连续动作批量执行，并在 PTC `run_code` 中对同目标连续截图做去重减重与前缀缓存保护，降低多步桌面操作时的上下文开销。
>
> ### 体验改进
>
> * `/feedback` 诊断包改为按需流式 ZIP64 打包并流式上传（附带工作区快照时打包上限提升至 4 GiB，延长大快照上传超时与草稿有效期），避免整包载入内存。
>
> ### 问题修复
>
> * 修复千问 AI 平台与 QwenCloud MaaS 端点在开启思考模式时 `system` 角色被降级的问题，保留 `system` 消息角色。
> * 修复跨模型切换或默认模型替换后残留旧模型的上下文窗口、推理档位与 variant 参数的问题，遇到当前模型目录不再支持的参数时自动回退至模型默认值。
> * 修复慢上行网络发送大体积媒体附件时请求前 File API 上传耗时计入模型首包超时的问题，按媒体大小放宽上传时限并统一超时重试提示。
> * 修复历史项目较多时项目列表查询按项目执行相关子查询导致本地 Runtime CPU 占满与健康检查超时的问题。
> * 修复会话归档后后台子代理与异步 Bash 任务仍继续运行或唤醒已归档会话的问题，并在分叉会话历史时保留已有完整回复的后台任务回合。
> * 修复 Bunny 模式下第三方模型向 `send_to_user` 传入字符串化数组或异常参数导致失败重试循环、以及后台任务状态透传与空间上下文写后查询偶发异常的问题。
> * 修复 Windows 下新建会话时工作区路径历史大小写差异导致重复项目记录复活的问题。
>
> ## 0.8.7 · 2026-12-09
>
> ### 新增功能
>
> * `/skills` 升级为交互式 Skill 管理面板，支持使用 `Space` / `Enter` 直接启用或禁用内置及本地用户/工作区独立 Skill，按 `Ctrl+R` 刷新目录；切换后立即同步更新 `/` 斜杠命令补全，与桌面端共用同一数据目录时共享持久化禁用状态，插件提供的 Skill 会提示前往 `/plugins` 管理。
>
> ## 0.8.6 · 2026-12-09
>
> ### 新增功能
>
> * 所有发行版本（含公开正式版）都支持用 `mcode --bunny` 直接进入 Bunny 主对话，可附带首条任务（如 `mcode --bunny "帮我跟进这个需求"`）；显式以 Bunny 启动时，本次进程会直接打开 Bunny 开关，不再受发行版本默认开关影响，也不会改写 `config.yaml`。`--bunny` 仍只作用于交互式 TUI（`exec`、`acp` 等子命令会拒绝）。
> * 账号被封控时，交互式 TUI 与 `mcode login` 会提示账号异常并给出申诉链接；回合因封控失败时显示固定提示，不再给出重试建议。
> * Browser Program 新增结构化入参（`input.arg`），避免长文本转义出错；支持按住键鼠、读取页面控制台与网络请求，以及实时读取表单值。
>
> ### 体验改进
>
> * `/advisor` 选择顾问模型后不再需要手动挑选上下文窗口，自动使用该模型声明的最大窗口；跨轮次与超预算时的顾问转录前缀保持稳定，减少重复消耗。
> * 自动授权（`auto`）模式下，读取公网 HTTP(S) 地址不再每次弹出审批卡；同时阻断公网地址重定向到本机或内网地址。
>
> ### 问题修复
>
> * 修复在家目录这类包含运行时私有数据的工作区里做 grep / glob 搜索时，反复弹出私有运行时数据审批卡的问题。
> * 修复 stdio MCP Server 启动时继承本机模型 API Key、云厂商凭据与 CI 令牌的问题；长时间运行的 MCP 工具调用不再被空闲回收误杀，并发重连不再超过并发上限。
> * 修复远端 app-server 自动更新前判断空闲时忽略仍在运行的后台任务，导致后台轮询任务被杀掉的问题。
> * 修复登录凭据并发刷新时串到另一个账号、以及重复发放已失效凭据的问题。
> * 修复上下文接近上限时自动压缩与系统提醒判定口径不一致，导致历史图片被重复计费的问题；长会话积累大量图片时不再因单串序列化超限而失败。
> * 修复读取带容器尾部数据的 WebP / JPEG 图片时卡死的问题；流式接收超大工具调用参数不再让终端长时间无响应；模型重复输出同一段工具参数时会被识别为死循环并停止。
> * 修复 Windows 上安装电脑操控组件时，被安全软件短暂占用文件导致安装失败、以及残留半成品临时目录的问题。
>
> ## 0.8.5 · 2026-12-07
>
> ### 新增功能
>
> * 包含 Bunny 的发行版本支持用 `mcode --bunny` 直接进入 Bunny 主对话，可附带首条任务（如 `mcode --bunny "帮我跟进这个需求"`）：`--bunny` 优先于 `MCODE_TUI_DEFAULT_AGENT`，只作用于交互式 TUI（`exec`、`acp` 等子命令会拒绝），不能与不带 ID 的 `--session` 会话选择器、`--mode lightweight` 或 `--computer-use` 同时使用，可与 `-m/--model`、`--advisor`、`--tui-mode`、`--ptc/--no-ptc` 以及 `--session <id>` 组合，`/login` 重启后仍保持在 Bunny 模式。
> * `mcode acp` 新增 `mcode/session/btw`（编辑器侧 `/btw`）旁路问答：基于父会话最新已提交边界在隐藏侧会话中并发回答，主回合运行中也可以提问，沿用父会话的附件与普通权限策略，并自动拒绝需要弹窗的 `permission.ask` / `questionnaire.ask`；回答不写入主对话历史，也不阻塞主回合收尾。
> * `mcode acp` 支持 `--profile <name>`（或环境变量 `MINIMAX_PROFILE`）选择账号与配置 profile，`--profile` 优先于 `MINIMAX_PROFILE`，两者都低于数据目录环境变量；同时在会话配置中提供 `contextWindow` 上下文窗口选项与用量，便于编辑器端展示和切换。
>
> ### 体验改进
>
> * 历史接近上下文上限时跨模型切换，会先对切换前历史做一次无状态请求瘦身，避免换到更大窗口模型后的首个请求因历史超限失败。
> * 会话标题（首次命名、回复复核、补命名与归档标题）在官方托管渠道下默认改用云端下发的 Flash 模型，并默认使用较低思考档位；本地 `sessionTitle.model` 仍可覆盖或置空关闭。
>
> ### 问题修复
>
> * 修复 `/context` 未兼容 Runtime 返回的 `snake_case` 上下文快照字段、部分会话无法展示上下文占用的问题。
> * 修复 `mcode acp` 会话与项目写事务使用 `DEFERRED` 锁、并发写入报 `database is locked` 的问题，写事务改为 `IMMEDIATE`。
> * 修复 PTC 上下文压缩后的恢复提示词以普通消息进入历史、造成跨轮前缀分叉的问题，改为落盘隐藏消息。
> * 修复 PTC 工具在 `run_code` 中的多处行为：反复读取后台任务输出且没有新内容时不再空等到超时（连续三次无进展后返回 `TASK_POLLING_NO_PROGRESS`），读取游标按任务分别记录以避免并行任务互相覆盖；已停用的 Skills 不再通过 `tool_search` 解锁工具或出现在提示中；子代理固定同一 M4 模型时会继承父会话的 1M 上下文窗口与思考档位（子代理显式设置仍优先，父会话使用其他模型时不会泄漏窗口与档位）。
> * 修复同名 Agent 迁移时覆盖软链接备份的问题。
> * 修复 MCode 安装在非默认全局模块目录（如 `lib64/node_modules`）时 `mcode update` 与安装校验定位错误的问题。
>
> ## 0.8.4 · 2026-12-06
>
> ### 体验改进
>
> * 优化 `/advisor` 交互并在 `/settings` 新增 `Advisor` 全局开关（共用 `config.yaml` 的 `advisor.enabled`，切换后实时更新状态栏）：输入 `/advisor` 回车即直接打开顾问模型选择器，参数补全改为 `model`、`on`、`off`（默认高亮 `model` 并支持 `/advisor model [关键词]` 预过滤），当前会话尚未选定顾问模型时运行 `/advisor on` 也会直接弹出模型选择器。
> * 主动顾问模式（`advisor.mode: proactive`）统一中途审阅与交付前收尾审阅的系统提示词，将审阅阶段说明移至 `</transcript>` 之后并保留前缀缓存断点，使两阶段顾问请求能复用提示词缓存。
>
> ### 问题修复
>
> * 修复通过 MiniMax API Key 路由（`minimax_api`）调用同一官方模型时，每轮误报模型替换提示的问题。
>
> ## 0.8.3 · 2026-12-05
>
> ### 体验改进
>
> * `mcode acp` 在 `session/new`、`session/load` 与 `session/resume` 响应中返回结构化 `models` 模型目录（含 `_meta["minimax-code/model"]` 每模型推理档位与上下文上限元数据），新增 `session/set_model` 请求支持（兼容 `provider/model[#variant]`、无歧义裸模型 ID 如 `MiniMax-M4` 及历史 `m:...` 格式），将强制开启推理的模型收敛为单一条目并兼容 `thinkingEffort` / `effort` / `thought_level` 配置项 ID，同时在内置 MiniMax API Key 模型目录中新增 `MiniMax-M4`。
> * 升级回合执行与上下文压缩的模型请求重试及断流恢复策略：瞬态 HTTP `408` / `409` / `429` / `529`、非确定性上游 `5xx`（`server_error`）、流提前结束（`without message_start`、`before message_stop`、`without stop_reason`）及更多 socket、DNS 与 HTTP/2 重置错误支持自动退避重试，并遵循 `Retry-After`、`x-ratelimit-reset-*` / `*-ratelimit-*-reset` 与 `x-should-retry` 响应头（额度、鉴权、安审拦截、上下文超限与确定性 `4xx` 拒绝仍立即终止）；交互式 TUI 在尚未输出正文或工具调用前若仅思考流遭遇空回、推理循环切断或瞬态中断，会自动重置重发。
> * 独立上下文压缩模型能力在所有构建（含公开正式版）中默认启用，未显式配置 `compaction.modelMode` 时默认按 `cache_expired` 模式在缓存过期后使用所配置的 `compaction.model`（仍可通过 `config.yaml` 中的 `beta.compactionModel: false` 或 `compaction.modelMode: off` 关闭）。
>
> ### 问题修复
>
> * 修复流式断流恢复成功后，模型正常生成输出的耗时继续计入 300 秒重试窗口，导致长输出中途再次断流时因窗口耗尽而无法重试的问题。
> * 修复 `advisor` 工具咨询与主动顾问审阅写入主会话统计表的问题，使会话累计 Token 用量、缓存命中率及 `mcode exec` 主模型归因仅统计主对话请求（`advisor` / `advisor_review` 条目自身用量展示与 Goal 预算计费保持不变）。
> * 修复停止会话后台任务时未持久化投递抑制标记，导致重启恢复后可能重复触发已停止后台任务完成通知的问题。
> * 修正 PTC `run_code` 工具说明中关于 `String.raw` 反斜杠转义的提示措辞，并在 `review.mode: subagent` 投影中忽略历史遗留的 `review_start` 行。
> * 修复子代理模型替换规则校验在 MiniMax API Key 与自定义 Provider 下误套用托管默认思考档位的问题，修复 Windows 下项目路径大小写不一致导致侧栏项目与分区工具返回 `500` 的问题，并修复插件扩展读取已持久化助手消息 `snake_case` `context_usage` 上下文用量字段的问题。
>
> ## 0.8.2 · 2026-12-03
>
> ### 体验改进
>
> * `bash` 工具在直接调用与 `run_code`（`tools.bash`）中统一改用毫秒单位的 `timeout_ms` 参数，不再接受裸 `timeout`，避免秒与毫秒混淆时静默退回默认超时；显式后台命令（`run_in_background: true`）支持最长 24 小时（`86400000`，省略时仍为 1 小时上限），仅前台回合也兼容传入 `run_in_background: false`。
> * 安装并启用官方 Computer Use 插件后，本机交互式 TUI 会话默认支持按需调用电脑操控并在首次实际调用时懒启动组件，无需先通过 `@` 显式选择（SSH 远端 `mcode app-server` 会话仍需显式 `@` 选择）。
> * 套餐不设 5 小时额度上限时，`/status` 与 `/usage` 不再显示 5 小时额度行。
> * PTC 工具说明与提示词明确 `tool_search` 在 PTC 回合中仍为顶层工具调用（不在 `run_code` 内调用 `tools.tool_search`），补充 JavaScript 模板字符串中反引号与 `\${` 的转义提示，并收敛 TUI 阶段进度说明中的重复前缀与结论复述。
>
> ### 问题修复
>
> * 修复新版本刚发布后 `@minimax-ai/code-acp` 自引导安装因本机旧 npm 缓存元数据报 `ETARGET` / `notarget` 的问题：`--prefer-offline` 未命中目标版本时自动清理半成品目录并改用 `--prefer-online` 重试一次。
> * 修复 Messages 协议、启用消息级缓存标记的 OpenAI Completions 与 Amazon Bedrock 将会话缓存断点落在末尾单次请求提醒上，导致整段对话历史跨轮无法命中缓存的问题。
> * 修复上一轮以工具结果结束且含跨模型无签名工具调用时，下一条带图片（或延迟工具媒体）的用户消息触发 BYOK Gemini `400 Function call is missing a thought_signature` 的问题。
> * 修复登录中途中断后残留孤儿设备授权租约阻塞后续登录的问题：租约记录持有进程与服务端过期时间，原进程退出或租约过期后自动回收。
> * 修复 Computer Use 在 CUA 0.47+ 上未请求结构化元素导致窗口观察缺少短 `ref`（如 `e12`）及启动就绪探测异常的问题，并对 Windows 组件激活阶段杀软或索引器的短暂改名占用增加退避重试。
> * 修复在桌面端工作模式下创建的会话无法执行 `/review` 的问题，统一 `mcode app-server` 默认 `review.mode` 为 `inline`，并移除 `review.mode: subagent` 下的多余开始行。
> * 修复 Desktop SSH 连接运行中的 `remote-oauth` `mcode app-server` 时因跨构建环境被拒的问题，并将托管更新器绑定到守护进程当前生效的构建环境。
> * 本地 Runtime 的 SQLite 连接启用内存临时存储（`PRAGMA temp_store = MEMORY`），避免系统临时目录不可写时报错。
>
> ## 0.8.1 · 2026-12-01
>
> ### 新增功能
>
> * 交互式 TUI 与 `mcode exec` 在所有构建（包括公开版）中默认开启程序化工具调用（PTC），同时开启已保存的 `run_code` 脚本（`beta.ptcScripts`）和 `store` / `load` 会话存储（`beta.ptcStore`）；在 `config.yaml` 中把三者任一设为 `false` 即可关闭。新增 `--no-ptc` 参数让当前进程直接调用工具，与 `--ptc` 同时传入会报错。`mcode exec review`、ACP 与 `mcode app-server` 仍沿用构建默认值。
> * 新增主动顾问模式：在 `config.yaml` 中设置 `advisor.mode: proactive` 后，主 Agent 不再拿到 `advisor` 工具，改为每隔 `advisor.reviewEverySteps` 步（默认 10）由 Runtime 请顾问审阅并把建议放进对话，显示为 `Advisor reviewing` / `Advisor reviewed` 行。`mcode exec` 的 `stream-json` 以 `advisor_review` 条目输出每次审阅，最终结果在 `advisor.reviews` 中列出。
> * `config.yaml` 新增 `compaction` 段：`compaction.model`（可选 `modelVariant` / `modelThinking`）为上下文压缩指定独立模型，`compaction.modelMode`（`off`、`cache_expired` 或 `always`）决定何时使用。
>
> ### 体验改进
>
> * 模型在推理阶段触达输出上限时，保留已有推理并从中续写，不再从头推理；截断在未写完的工具调用里时仍按原方式重试。
> * `run_code` 返回值超限时按 JSON 结构截断，保留全部键和整体结构，不再按纯文本截断。
> * Computer Use：每次原生调用都有截止时间（普通观察与操作 30 秒，`app_launch` 60 秒），超时返回 `computer_timeout` 并停止、替换卡住的驱动；同一轮连续 5 次 Computer Use 调用失败后拒绝后续调用，并让 Agent 向用户报告问题而不是继续等待。
> * 上下文压缩请求默认复用主请求前缀，提高缓存复用。
> * 未配置上下文窗口的自定义 Provider（BYOK）模型默认按 512K tokens 处理（Codex OAuth 为 282K）。
> * 工具模式的顾问会对照结果截图检查视觉交付物；`beta.advisor: false` 隐藏 `/advisor` 时不再显示相应提示。
>
> ### 问题修复
>
> * 修复工具参数校验失败后同轮自动压缩因 ZodError 失败、每轮重复出现 `compaction_failed` 的问题。
> * 修复慢速上行网络下媒体文件并发重复上传、与模型请求争抢带宽的问题。
> * 修复同源 streamable HTTP MCP 服务开启过多独立 GET SSE 流、占满连接池的问题。
> * 修复 Windows 上 Desktop 与 CLI 共用数据目录时互相覆盖回收站启动器的问题。
> * 修复 BYOK Gemini 错误缺少 HTTP 状态码，导致换 key、错误归类和日志与其他协议不一致的问题。
> * 修复短时间内从同一仓库导入两个 Skill 时，第二个链接预览成第一个 Skill 的问题。
>
> ## 0.8.0 · 2026-11-27
>
> ### 体验改进
>
> * `mcode acp` 启动时立即绑定 stdio 并响应 `initialize`，同时在后台加载和初始化 Runtime，后续请求自动等待就绪；Client 仅发送 `initialize` 探活后断开时直接退出，不再拉起完整 Runtime。`mcode acp` 与 `mcode exec` 冷启动跳过全量 `smartCleanup` 本地数据保留期清理扫描，并将登录租约与内置工具准备改为并行，缩短启动耗时。
> * 自定义 Provider（BYOK）模型的 `thinking.effortOptions` 中常见的推理等级关键词（如 `off`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`、`ultra` 等）自动按从弱到强排序，保留未识别的厂商自定义档位和 `default` 的原有位置，修正推理强度切换顺序与默认选档。
> * 对话中的过程说明改为在阶段切换、关键发现或方案调整时输出，不再在每一步工具调用前重复播报，并省略常规重试与中间试错细节。
> * Desktop 通过 SSH 打开远端项目时，远端 `mcode app-server` 支持在远端主机自己的数据目录下运行记忆（Memory V2）的召回、记录、记忆工具和 `/memory` 开关。
>
> ### 问题修复
>
> * 修复缺少迁移检查点的旧会话在启动恢复中断的 `run_code` 回合时触发崩溃或卡死的问题。
> * 修复慢速或不稳定网络下诊断快照上传与远端上下文 token 计数反复超时重试、与模型请求争抢带宽的问题：超时或网络错误后按指数退避冷却。
> * 修复删除会话时未同步删除其子 Agent 和后台任务等子会话，导致子会话残留为顶层会话的问题。
> * 修复 Windows 上通过 `session_create` 在已登记项目中创建会话时目录路径大小写被折成小写，导致同一文件夹出现重复项目并遮蔽历史会话的问题。
> * 修复媒体生成轮询输出带有 `POLL <序号>:` 前缀时无法识别生成产物回执的问题。
>
> ## 0.7.10 · 2026-11-26
>
> ### 新增功能
>
> * 粘贴 5000 字符及以上的文本时（终端粘贴或 `Ctrl+V` 读取剪贴板文本），与桌面端一致，内容保存为 `pasted-text.txt` 附件，Composer 显示 `[Pasted text #1 +N lines]`，预览行给出大小和行数；`Backspace` 删除整个附件，撤销可恢复。`!` 开头的 Shell 命令不转附件，临时文件写入失败时保留为行内粘贴并给出提示。粘贴后不再误报失败，输入也不再闪屏。
> * 顾问（advisor）随所有构建提供：`/advisor` 与 `--advisor` 不再只限内部和测试构建。在 `config.yaml` 中设置 `beta.advisor: false` 可关闭，此时 `/advisor` 不再列出，`--advisor` 会在启动时报出原因。
> * 新增 `config.yaml` 开关 `smartCleanup.enabled`：设为 `false` 后，从下次启动起关闭本地数据保留期清理和数据库备份过期清理（默认开启，各类数据的保留期仍由 `storageRetention` 配置）。这个版本新建的数据库会把空出的空间还给磁盘。
>
> ### 体验改进
>
> * 模型调用重试统一为一套退避：最多重试 10 次，总时长不超过 300 秒。
> * `config.yaml` 某一段取值非法时只回退该段默认值，不再无法启动。TUI 在对话区说明回退了哪一段、原因和文件位置，`mcode exec` 在 stderr 输出同样的提示；`plugins` 段非法时本次启动只加载官方插件。
> * ACP `session/new` 只预留 Session ID，首次使用（`session/prompt`、`session/load` / `resume` / `fork`，或会改变状态的 MCode 扩展方法）时才创建 Runtime Session。Client 打开后从未使用的 Session 不再出现在 `session/list`、TUI 会话选择和桌面侧栏中；首次提问前选择的模型与思考强度会在创建后生效。
> * `beta.browserUseTooling` 为 `false` 时，Browser 类请求会提示改为 `true` 并重启 MCode，不再弹出无法生效的开启卡片。
> * Browser：回合结束时重新关闭 Agent 的临时页，本回合用过的页不再自动留到下一回合；`mark_tab { retention: "carryover" }`（`page.keep()`）只保留到下一回合。Browser 程序中 `browser.tabs()` 的每一项带上与 `list_tabs` 一致的 `info`，`browser.panel()` 只读取面板状态、不会新开页面。每回合标签上下文中的网页标题和网址会转义；标签超过 12 个时保留当前页和最近打开的页，并说明省略了几个。
> * BYOK：OpenAI Chat Completions 协议下声明支持视频的模型可以接收视频，Responses 协议改用 `input_video` 发送视频。
> * Desktop 通过 SSH 打开远端项目时，远端 `mcode app-server` 也提供下一条消息建议（开关读取开发机自己的 `config.yaml`）；长历史页等大响应不再堵住同一连接上的其他请求。
>
> ### 问题修复
>
> * 修复 `mcode app-server` 在 Node 24.19+ 和 26 上崩溃的问题：本机编译的 `better-sqlite3` 会在 GC 时触发 Node 断言。postinstall 现在会从 npmmirror 下载官方预编译包，核对 SHA-256 并试加载通过后替换，任一步失败都保留本机编译版，并尊重 `npm_config_build_from_source`。子进程启动即崩溃时立即报错，不再干等超时；socket 被占用时提前失败。
> * 数据目录位于不支持硬链接的文件系统（FAT32、exFAT、部分网络盘或云同步盘）时，启动即报 `Cannot store data in <directory>: its filesystem does not support hard links`，不再在之后的写入中失败。
> * `auth.json` 权限被改宽（例如递归 `chmod`）时自动改回 `0700` / `0600`，无需重新登录；凭据文件无法读取或已损坏时，`mcode logout` 会重置本地凭据，之后可以重新登录。
> * 修复坏视频进入历史后会话每轮都返回 400 的问题：媒体在发送前按服务商限制校验，被网关拒绝的媒体会被剔除后重发；长宽比超过 200:1 的图片替换为写明尺寸的占位说明。
> * 修复历史中有超长的同一符号串（如模型复读输出的 ⭐、全角空格）时，token 估算和上下文压缩长时间卡住的问题。
> * 修复异常结束的 Goal 回合退回的 `session_send` 插话卡住会话队列的问题。
>
> ## 0.7.8 · 2026-11-19
>
> ### 新增功能
>
> * Browser 标签改为受控标签模型：每个回合一个受控标签，Agent 的写操作需要它，读操作可以使用本会话的任意标签。TUI 新增 `mark_tab`（Browser 程序里是 `page.keep()`）把页面跨回合保留，回合结束时只关闭未标记的 Agent 临时页；子 Agent 使用独立 profile。Browser 程序的 `browser.page()` 总会落到具体的页，新回合的第一个程序不再报 `INVALID_OP`。
> * ACP 认证按账号区域拆分，并新增 API Key 入口：`initialize` 提供 Mainland China 与 Global 两个 terminal 登录方法，以及两个读取 `MCODE_PROVIDER_API_KEY` 的 API Key 方法；所选区域与当前 Runtime 不同时会按新区域重建 Runtime。
> * ACP 可以单独寻址、停止和读取 delegation 成员：新增 `mcode/session/delegation/message` 与 `mcode/session/delegation/transcript`，`mcode/session/delegation/stop` 传 `targetSessionId` 时只停止该成员及其下级。
> * Agent 不再能改写 MCode 自身的状态目录：通过写文件工具、Bash，以及 Bash 交给解释器执行的脚本写入这些目录，都会在权限模式和规则生效前被拒绝。
>
> ### 体验改进
>
> * 页面 JavaScript 不再需要按站点授权：`run_script` 的 `page.evaluate`、`waitForFunction` 和 Browser 程序的 evaluate 与其他 Browser 动作一样直接运行，不再弹出授权卡片。
> * 远程 MCP Server 每轮的工具发现预算从 2 秒放宽到 30 秒，与 stdio Server 一致；可用 `MCODE_MCP_REMOTE_DISCOVERY_TIMEOUT_MS` 和 `MCODE_MCP_STDIO_DISCOVERY_TIMEOUT_MS` 分别调整。
> * PTC 回合不再使用 `mcp_invoke`：拆分出的工具按自己的名字进入权限审批和 Hook，审批提示里能看到具体是哪个工具。
> * Runtime 替换了请求的模型时会在对话中说明实际使用的模型；TUI、`mcode exec` 和 ACP 都会显示。
> * 会话标题按界面语言生成和复核，英文界面不再出现中文标题；首次生成只跑一次，此前没有标题的会话在首轮回复后补命名。
>
> ### 问题修复
>
> * 修复 Turn 序号分配器落后于已有回合后，向会话发送消息永久返回 500 的问题；Runtime 启动时会修复分配器。
> * 修复 v1 遗留历史阻断上下文压缩、`/rewind` 和 `/fork` 的问题，并降低压缩时的内存峰值。
> * 修复已退出 Runtime 遗留的会话锁在 PID 被复用时不被回收，以及删除会话在清理前失败后永久卡在「删除中」的问题。
> * 修复终端窗口关闭后 TUI 把断开的终端（如 `read EIO`）计为崩溃的问题；慢机器上通过 SSH 连接不再一直超时。
> * 修复 ACP 中问卷答复后的隐藏续接回合导致后续消息被拒的问题，以及匿名同名工具调用的 ID 被合并的问题。
> * 修复 `config.yaml` 损坏时 MCode 无法启动的问题，恢复启动容错。
> * 修复读入帧数不足的视频后，会话每次请求都被拒（`invalid params 2013`）的问题；半截 mp4 不再内联进历史，已受影响的会话按占位文本发送。
> * 修复本地记忆检索使用多个关键词时结果恒为空的问题；记忆整理遇到模型服务故障时保留草稿，下次续跑，预算外会话的条目不再被丢弃。
> * 修复自定义供应商的相关问题：BYOK 指向 Mistral 时每轮 HTTP 422；限流时提示写明是您的模型供应商；Gemini 连通性测试的流式与超时问题，并补齐 Gemini 4 / Gemini 3 支持。
> * 修复授权面板移动光标时排版跳动的问题；短规则选择 Always 现在一步保存。
>
> ## 0.7.7 · 2026-11-12
>
> ### 新增功能
>
> * PTC 支持保存和复用脚本：Agent 可以用 `save_run_code_script` 保存程序，再通过 `run_code({ path, args })` 执行，或在其他程序中用 `import()` 引用。公开正式版默认关闭；启用 PTC 后，在 `config.yaml` 中设置 `beta.ptcScripts: true` 并重启 MCode 生效。
> * PTC 新增会话内的 `store` / `load`，让 Agent 在多次 `run_code` 调用间复用已收集的数据，减少重复读取。数据保留到 Runtime 重启，不跨会话共享。公开正式版默认关闭；启用 PTC 后，在 `config.yaml` 中设置 `beta.ptcStore: true` 并重启 MCode 生效。
>
> ### 体验改进
>
> * TUI、`mcode exec` 和 ACP 单次消息的附件数量上限从 10 个提高到 20 个，总大小上限仍为 100 MiB。
> * Windows 和本机 WSL 的默认快捷键避开 Windows Terminal 的占用：`Ctrl+Q` 排队发送，`Alt+Q` 或 `Shift+←` 召回排队消息，全屏历史搜索改用 `Ctrl+F`。仍可通过 `/hotkeys` 自定义。
> * 长会话历史重放会复用已经排版的内容，减少重复渲染；保留原有视口和滚动行为。
> * 模型请求因设备离线失败时，TUI 会显示等待网络恢复，并在等待期限内自动重试；离线等待不消耗普通重试次数。
>
> ### 问题修复
>
> * 修复 `/sessions` 按当前工作区筛选时，因 Windows 路径的斜杠方向或大小写不同而漏掉同一目录会话的问题。
> * 修复 ACP 客户端切换权限模式时改写共享 `config.yaml`、影响 Desktop 和其他 Runtime 的问题；权限模式现在只在当前 ACP 进程中生效。
> * 修复通过 Homebrew 或 Linuxbrew 升级 Node.js 后，MCode 启动器仍指向已删除版本、找不到 `node` 的问题；安装和更新改用对应 Node formula 的稳定路径。
> * 修复读取 Runtime 提供的插件 Skill 文件或当前插件 Agent 包时，意外触发无法自动批准的私有目录读取审批的问题。
> * 移除 `run_code` 的源码长度限制，较长程序以及包含大量中文的程序不再因源码超过 64 KiB 而在执行前被拒绝；执行时间、内存和工具结果大小限制仍然有效。
>
> ## 0.7.6 · 2026-11-05
>
> ### 新增功能
>
> * 需要 OAuth 的远程 MCP 服务器可以在 `/mcp` 中授权，也可以用 `mcode mcp login <name>` 和 `mcode mcp logout <name>`。支持你自定义的服务器、项目 `.mcp.json` 中的服务器（`--project`）和本地插件的服务器（`--plugin`）。`/mcp` 显示每个服务器的授权状态：Enter 授权，`R` 重新授权，`D` 断开。在 SSH 中或使用 `--no-browser` 时会打印登录地址，授权后把跳转地址粘贴回来即可。
> * 自定义供应商支持多个 API Key：在 Desktop 中添加的 Key，或写在 `config.yaml` 中该供应商 `options.apiKeys` 下的 Key，按顺序使用。某个 Key 被拒、限流或额度用完时，请求自动换到下一个 Key，出错的 Key 暂停一段时间；网络错误、服务端错误和超时不换 Key。`/provider` 和 `mcode provider list` 显示供应商的 Key 数量和暂停中的数量。在 TUI 中修改 Key 只替换第一个。
> * `mcode acp` 的 prompt 响应带上 token 用量（输入、输出、推理、缓存读写和总计），并在 `_meta["minimax-code/turn"]` 中给出本轮信息。
>
> ### 体验改进
>
> * `mcode acp` 在 prompt 发起的工作还在进行时不再提前返回 `end_turn`。之后由后台任务、子 Agent、排队消息、Goal 续跑或自提醒发起的轮次都会流入同一个 prompt，ACP 客户端拿到的是最终答复而不是中间回复。没有剩余工作时立即结束，最多等待 10 分钟。
> * `mcode exec` 结果中的 `usage.totalTokens` 改为输入、输出、缓存读和缓存写之和，与 ACP 一致；以前只计输入和输出。
> * 模型的思考或回复陷入循环、反复输出同样几行、几个词或同一个 emoji 时，现在会以错误结束本次回复并说明原因，不再一直输出到上限。已收到的内容保留，可重新提问或使用 `/retry`。
> * 模型返回完全空白的回复（没有文字也没有工具调用）时，自动重新请求，最多两次。
> * `write` 不再覆盖本会话中 Agent 没读过、或上次读取后已被修改（如被其他会话、命令或编辑器改动）的已有文件：本次不写入，Agent 会重新读取文件后再写。读取部分内容即可；新建文件和 `edit` 不受影响。
> * `agent.md` 中的 `skills` 改为预加载列表：列出的 Skill 在会话第一轮载入完整内容，不再限制 Agent 可用的 Skill。内置子 Agent 也可以使用 `skill` 工具。
> * `web_search` 等 MiniMax 工具请求失败时，Agent 能得知具体原因：未登录、登录被拒或已过期、无访问权限、请求超时或网络错误，会据此提示你重新登录或检查配置，而不是盲目重试。
> * 附带多张图片时，Agent 能按顺序对应每张内联图片的文件名和路径，一次发送多条消息时也连续编号；无法内联的图片会读取原文件或转换后的副本。
> * Agent 上次更新待办列表后你已发出三条消息时，旧列表不再把 Agent 拉回已离开的工作，直到它重新写入待办。
> * `/model` 中的 `+ Add 3rd-party provider…` 更名为 `+ Add provider…`。
> * Desktop 通过 SSH 打开远端项目时，远端 macOS 或 Windows 上的 `mcode app-server` 提供电脑操控；系统权限在远端机器上用 `/computer-use permissions` 授予。
>
> ### 问题修复
>
> * 修复在 Windows Terminal 等不支持增强键盘协议的终端中，回复进行中按 Ctrl+J 会把草稿作为引导消息发出的问题；现在 regular 和 fullscreen 模式下都插入换行。
> * 修复 Node.js 警告（如 `NODE_TLS_REJECT_UNAUTHORIZED` 提示）打印到输入区的问题；现在退出后去重打印一次。
> * 修复 `/model` 中输入搜索内容后 ←/→ 只能移动搜索光标的问题；现在会按底部提示调整选中模型的思考强度。
> * 修复无法获取模型列表时每次打开 `/model` 都卡约 10 秒的问题；获取失败后 60 秒内直接使用缓存。
> * 修复 npm 由 vite-plus 提供时 `mcode update` 报 `Cannot locate npm-cli.js` 的问题，现在改用 Node 自带的 npm。
> * 修复 `mcode exec` 和 `mcode acp` 把内容审核服务不可用或登录过期误报为 `CONTENT_REVIEW_BLOCKED` 的问题；现在分别报告 `CONTENT_REVIEW_UNAVAILABLE` 和 `CONTENT_REVIEW_AUTH_EXPIRED`。
> * 修复 macOS 重启后每次启动都重跑数据迁移，本地数据较多时可能内存不足、无法启动的问题。
> * 修复已多次压缩的长会话再次压缩时 Runtime 内存耗尽的问题。
> * 修复 Windows 上会话历史文件被杀毒软件、搜索索引或备份程序短暂占用时整轮中断的问题；现在会等待后重试保存。
> * 修复 Bash 中运行 Windows 原生程序时中文等非 ASCII 输出乱码的问题：非 UTF-8 输出按系统代码页（如 GBK）解码。Python 脚本默认以 UTF-8 输出，打印 `✔` 等字符不再报 `UnicodeEncodeError`；你自己设置的 `PYTHONIOENCODING` 仍然优先。
> * 修复 `mcode exec --timeout` 等执行时限延续到同一会话后续轮次的问题；剩余时间提醒只作用于设定时限的那一轮。
> * 修复模型调用 `run_code` 时漏写 `description` 导致程序没有执行的问题。
> * 修复 PTC 会话中待办列表长时间未更新时 Agent 收不到提醒的问题。
> * 修复中断一轮对话后、在下一轮完成前 `/btw` 无法开启侧边对话的问题。
> * 修复 OpenCode Go 使用新地址 `https://opencode.ai/inference/go` 时缺少必需的会话请求头、无法使用的问题。
> * 修复通过 Gemini OpenAI 兼容接口接入的自定义供应商把一次流式工具调用拆成多个空调用的问题。
>
> ## 0.7.4 · 2026-10-31
>
> ### 问题修复
>
> * 修复经 Vertex AI 接入的 Gemini 自定义供应商在工具调用后附带提醒时，请求被拒（`Requests ending with a model turn are not supported`）、Agent 停止的问题。
>
> ## 0.7.3 · 2026-10-30
>
> ### 新增功能
>
> * 自定义供应商支持 Google Gemini 原生协议：`/model` 中添加供应商的引导流程和 `mcode provider add --api-format` 新增 Google Gemini。API Key 按 Gemini 的方式认证，Base URL 只填域名时自动补 `/v1beta`，可自动发现可用模型。思考档位为 low / medium / high，更高的档位按 high 发送。
> * Gemini 模型可以直接读取音频和整份 PDF：在模型的输入能力里勾选 audio / pdf 后，用 `@` 引用、粘贴路径或从剪贴板复制的音频和 PDF 文件，以及 `read` 工具读到的音频和 PDF，都会原样交给模型。切换到其他协议的模型时，历史中的音频和 PDF 换成文字说明。
>
> ### 体验改进
>
> * 发给没有配置音频输入的模型时，视频会先去掉音轨（MP4、MOV、MKV、WebM），上传更小，也不会为模型听不到的声音计费。会话历史保留原视频，切到配置了音频的模型后仍能听到声音。
> * 当前模型不支持的历史媒体会在请求中换成文字说明，例如切到只支持图片的模型时的视频，不再导致请求被拒。会话历史不变，切回支持的模型后照常发送。
> * `web_search` 每页正文超过 4 KiB 时只保留首尾，完整正文写入文件，需要时可以用 `read` 读取，长会话的上下文增长更慢。
> * 上下文压缩不再反复改写已经发送过的工具结果，自动压缩只做摘要，提示缓存更稳定。配置 `toolResultCompaction` 中的 `enabled`、`watermarkKiB`、`minSavingsKiB`、`minCandidateKiB`、`keepRecentRounds` 不再生效，旧值会被忽略。
> * 自定义模型可以在 `capabilities.thinking_prefix_binding` 中声明思考内容是否绑定前文；不声明时仍按模型 ID 判断，默认行为不变。
>
> ### 问题修复
>
> * 修复思考内容绑定前文的模型在长会话中自动压缩失败、报 `Canonical ToolResult compaction changed a non-result message`，`/retry` 也无法恢复，会话卡住的问题。
> * 修复 Gemini 3 在工具调用后偶尔返回空回复、Agent 突然停止的问题。
> * 修复 Gemini 3.7 / 3.8 Flash、Gemini 4 因收到低于 LOW 的思考档位而返回 400 的问题；回复被截断或被拦截时能正确结束，token 用量不再重复计算缓存部分。
>
> ## 0.7.2 · 2026-10-30
>
> ### 新增功能
>
> * Goal 达到上限后，用 `/goal edit` 修改目标即可重设上限并继续：已用量保留，新目标中写明的时长、token 或请求次数上限重新生效；新上限仍不大于已用量时，Goal 会再次停在上限。Goal 横幅和提示改为引导 `/goal edit`，不再需要先清除再新建。
>
> ### 体验改进
>
> * 删除第三方连接从 `/model` 移到 `/provider`：按 `d` 删除，确认页只有按 `y` 才会删除，按其他键（包括 Enter）都会取消。删除会移除该连接保存的 API Key 和全部模型；当前会话正在使用该连接的模型时，需要先在 `/model` 换成其他模型。
> * 同一个会话正在另一个 MCode 进程中运行时，本进程只读：发出的消息不会被当成 steer 或排进队列，草稿保留；对方结束后会刷新会话，按 Enter 再发送。停止该轮需要在原进程中操作。
> * 发送消息不再等待 Token Plan 额度刷新，额度缓存过期时也能立即发出。
> * PTC 是否生效只取决于会话模式（创建会话时或压缩后确定），子 Agent（包括 Explore）同样按其会话模式运行；同一会话的提示前缀不再随轮次切换，提示缓存更稳定。
> * `run_code` 中的子调用结果完整交给程序，不再因单次输出预算被换成文件回执。
> * 内置子 Agent 也能使用你配置的 MCP 服务和插件工具。`agent.md` 的工具选择器对内置、自定义和插件 Agent 采用同一规则：以 `mcp__` 开头的工具按 `mcpServers` 过滤，其他工具按 `tools` 过滤，`disallowedTools` 可去掉任何工具。
> * 长会话的内存峰值降低：读取会话历史时只处理新增部分。
> * Windows 上 Runtime 启动时不再探测 Shell，改为首次创建会话或首次运行 Bash 时在后台发现，避免探测进程异常拖慢或拖垮启动。
> * BYOK 的远程 token 计数失败时回退到本地估算，不阻塞对话；端点不支持或凭据被拒时停止重复探测，网络类错误按退避重试，恢复后无需重启。
> * macOS 上删除文件到废纸篓时不再每个文件都播放 Finder 音效。
> * Computer Use 在 macOS 上后台按键不再先点击像素位置聚焦；需要时按“后台元素 → 后台坐标 → 前台”的顺序逐级升级，切到前台前会说明将占用哪个应用。
>
> ### 问题修复
>
> * 修复回合较长时，登录 token 刷新后 `web_search` 仍使用旧 token 而报 401 的问题。
> * 修复 Anthropic 兼容接口的流中途截断（缺少 `stop_reason`）时，回合被当成正常结束而静默停止的问题；现在会提示模型服务异常，已收到的内容保留。
> * 修复回合结束时写库失败后，会话一直显示运行中、无法继续发送的问题。
> * 修复 Windows Git Bash 中传给 python、node 等解释器的 heredoc 正文被当成 shell 解析，把比较符误判为文件写入而触发路径安全拦截的问题。
> * 修复内置 Agent 配置文件缺失或损坏后无法回复的问题：启动时自动按出厂内容补回，损坏的文件先在同目录归档。每次启动会把内置 Agent 重载为当前版本的出厂内容，只保留模型相关设置；需要自定义行为请使用自定义 Agent。
> * 修复沙箱中删除文件到废纸篓时遇到同名文件可能覆盖的问题；现在重名时自动加后缀，失败时保留源文件。
> * 修复 Desktop 通过 SSH 连接远端时，App Server 因状态缺少安装信息而无法连接的问题；更新成功后回收无进程使用的旧版本，更新失败回滚后不再反复生成修复副本占满磁盘，重启失败时按退避重试。
> * 修复 Agent 提问时把「（推荐）」写进选项文字，与推荐标记重复显示的问题。
>
> ## 0.7.1 · 2026-10-27
>
> ### 新增功能
>
> * 本地 MiniMax 格式插件可以像官方插件一样声明 App（`*.app.json`）。连接该 App 后，Agent 即可通过 `mcode-tools` 调用它的工具；无效的 App 引用会被跳过并给出诊断，插件的其他能力照常加载。
> * Goal 除 token 预算外，还会识别目标中写明的请求次数和时间上限。Goal 横幅按各项上限显示用量（token、请求、时间），并显示 Goal 正在等待什么，例如所需后台任务的名称和完成进度。
>
> ### 体验改进
>
> * 长回复的流式渲染明显变快：流式回复按渲染耗时控制重画频率，输入框和状态栏仍逐帧刷新。超过 64K 字符或 1,250 行的代码块不再做语法高亮，按纯文本显示。
> * 内置 deep-research Skill 由五步流程改为单文件写作规范，调研任务完成更快、输出更精简；报告保存到工作目录并返回绝对路径。答案依赖决定性线索时，Agent 会先核实该线索再作答。
> * 长会话的普通读取和追加不再重新扫描整条历史链。较早的压缩快照损坏时不再影响正常对话；下一次压缩或跨越该快照的回退仍会被拒绝。
> * 使用 BYOK 模型时，下一句建议不再送 MiniMax 内容审核。
> * 通过 `tool_search` 按需加载的内置工具，接受模型以字符串形式写出的数值字段（如 `"2"`），与直接调用一致。
>
> ### 问题修复
>
> * 修复 `/status` 显示注册时的账号名而非当前名称，以及 5-hour 额度显示 `resets in 5h 1m` 的问题。倒计时改为向下取整、不超过窗口长度，最后一分钟显示 `<1m`。
> * 修复 TUI 忙碌时（例如在 Warp 中切换标签页后移动鼠标）输入框出现 `;24M;35M` 这类鼠标回报残片的问题；被拆开的残片还可能被当成 Escape，停止当前任务。
> * 修复模型不带引号输出超过 2^53 的长整数（如 18 位身份证号）时，工具参数被静默改写的问题；字符串字段现在保留原始数字。
> * 修复另一个 `mcode-tools`（如 npm 全局安装的）在 `PATH` 中更靠前时，Agent 在 `bash` 中调用 App 报 `Embedded mcode-tools requires MCODE_AUTH_PROVIDER=shared-broker` 的问题。
> * 修复 bash 后台任务完成、通知开启新一轮且该轮触发自动压缩时，反复出现「上下文压缩失败」的问题。
> * 修复异步提问前已排队的消息先于答卷执行的问题。问题倒计时期间，这些消息会等到你回答或跳过、倒计时结束或发送新消息后再执行。
> * 修复读取 `mcode exec` stdout 的进程停止读取时，停止或超时后无法退出的问题。现在超时退出码为 6、取消为 130；此时尚未写出的输出（包括最后一行 `exec.completed`）会被丢弃。
> * Goal 续跑或自动发出的排队消息被内容审核停止时，按审核停止处理并显示审核提示，不再判为空回复。
>
> ## 0.7.0 · 2026-10-26
>
> ### 新增功能
>
> * 程序化工具调用（PTC，Beta）：开启后 Agent 会写一段 `run_code` 程序，在沙箱里批量组合 `read`、`grep`、`bash` 等工具调用，只把过滤后的结果带回上下文，适合批量读文件和多步任务。在 `/settings` 的 Preferences 中切换「Programmatic Tool Calling」（写入 `config.yaml` 的 `beta.ptc`，默认关闭），或用 `mcode --ptc` / `mcode exec --ptc` 只对当前进程开启。切换对新会话和下一次压缩生效，不改变进行中的会话；工具权限、审批和取消沿用原有流程，Explore 等只读子 Agent 仍直接调用工具。Transcript 中 `run_code` 以树状列出子调用，结束后收起为调用数和失败数，按 `Ctrl+O` 查看程序代码与完整输出。
> * 新增 `mcode app [path]`：在 MiniMax Code Desktop 的新任务页打开指定目录（默认当前目录）作为项目，支持 macOS 和 Windows；未安装 Desktop 时只打印下载页。
> * 官方插件市场的插件也可以声明子 Agent，供任务委派使用。
> * `/settings` 的 Preferences 中可以直接开关下一句建议。
>
> ### 体验改进
>
> * 插件 MCP Server 不再限制工具数量（原单个 Server 最多 128 个），工具很多的插件不再加载失败；MCP 工具超过 64 个或 schema 占用过多上下文时，自动改为通过 `tool_search` 按需加载。
> * Runtime 不再改写 `~/.zshrc`、`~/.bashrc` 等 shell 配置或 Windows 用户 `PATH`，只为当前进程及其子进程注入 `bin` 路径。需要在终端使用 `mcode` 命令时，通过安装脚本或 `npm i -g` 安装。
> * 开启 `permission.nativeDelete` 后，无法静态确认目标的删除命令（如 PowerShell 变量、管道、工作区外路径）不再直接拒绝，改为交给常规权限审批；盘符根、Windows 系统目录和递归删除 home 仍在所有权限模式下拒绝。
> * 设有执行时限（如 `--timeout`）的任务中，剩余时间提醒写入会话历史，后续请求保持提示缓存前缀，减少重复计算。
> * PTC 中等待你审批子调用的时间不再计入 `run_code` 时限，审批卡片停留较久也不会让程序因超时结束；拒绝某个子调用时只让该调用失败（与原生工具一致），程序继续运行并把完整结果交回 Agent。需要停止整个程序时请停止当前 Turn。
> * Agent 写的 `bash` 命令说明（同时用作后台任务名）和子 Agent 标题改为跟随你的语言，命令、路径和标识符保持原文。
>
> ### 问题修复
>
> * 修复常规模式下输入 ZWJ 组合 emoji 时，输入框逐字换行并反复重绘的问题。
> * 修复重新打开会话后，PTC 子调用显示在顶层、没有归到对应 `run_code` 下的问题。
> * 修复 Docker、Kubernetes 等 `/dev/shm` 较小的容器中，Browser 的无头 Chrome 渲染进程反复崩溃的问题：`/dev/shm` 小于 256 MB 时自动改用 `/tmp`。
> * 修复会话绑定的 Shell 被卸载或换了安装位置后，旧会话无法执行命令的问题；现在会在同类 Shell 内自动改绑。
> * 修复 root/home 递归删除保护把 heredoc 中的数据正文误判为删除命令而拦截的问题。
> * Computer Use 自动回收已退出进程遗留的桌面控制锁，不再一直提示电脑被占用；Windows 上 `dataDir` 根目录通过 junction 搬到其他盘时不再被拒绝。
>
> ## 0.6.13 · 2026-10-23
>
> ### 新增功能
>
> * 下一句建议：由你发起的 Turn 结束后，空输入框以灰色占位文字显示最可能的下一句，按 `Tab` 填入。可用 `/suggestions off` / `/suggestions on` 或 `config.yaml` 的 `promptSuggestion.enabled` 开关；Plan Mode、Goal 自动 Turn、子 Session、`mcode exec`、ACP 和 App Server 不生成建议。
> * macOS 和 Windows 支持 Computer Use：在输入框用 `@` 选择官方 Computer Use 插件即可让当前会话控制电脑，也可以用 `mcode --computer-use "<任务>"` 启动。`/computer-use status` 查看组件与权限状态，`/computer-use permissions` 请求系统授权。
> * 新增 `contextManagement.compactionTriggerAt`，可按上下文窗口比例或 token 数提前触发自动压缩。
>
> ### 体验改进
>
> * 新用户默认模型由 M3.1 Flash Preview 切换为正式版 MiniMax M3.1 Flash。
> * `/retry` 会恢复已暂停、用量受限或受阻的 Goal；删除 Goal 不再停止正在运行的 Turn，该 Turn 作为普通 Turn 继续执行。
> * 启动恢复不再拖慢 Runtime 就绪；Windows 上 Shell 探测改为后台进行，不再阻塞首条消息。
> * 压缩和 review 过程不再计入 `--max-steps`。
>
> ### 问题修复
>
> * 修复 Node 26 上全局 `fetch` 协商 HTTP/2 导致 `mcode exec` 卡住的问题，TUI 连接统一使用 HTTP/1.1。
> * 修复 `mcode init` 使用默认或相对目录时，首轮会话无法解析项目的问题。
> * 修复 fullscreen 模式翻看历史后打开 `/status` 等检查面板时不自动滚动到面板的问题。
> * 修复从 Turn 进行中插入的消息处 Fork 会话时报 HTTP 400 的问题。
> * 修复凭据保存失败后重复使用旧 refresh token 导致退出登录的问题。
> * 修复启动过程中退出后残留存储锁，导致 30 分钟内无法再次启动的问题。
> * 修复 `edit` 的 `replace_all` 在带 BOM 或 CRLF 换行的文件上误报失败的问题。
> * Runtime 交给 Agent 的会话自有文件（外置的大体积工具结果、附件、压缩快照等）可直接读取，不再弹出无法自动批准的授权请求。
> * 子 Agent 并发已满时启动任务不再留下空白子会话。
> * 手动 `/compact` 后立即更新上下文用量，不再空着等到下一次回复。
>
> ## 0.6.12 · 2026-10-15
>
> ### 新增功能
>
> * Plan Review 显示方案文件路径，支持按 `Ctrl+O` 查看完整方案；关闭全文后保留原来的选择和反馈草稿。
> * 终端标题展示会话名称和运行、等待授权、等待输入等状态；通知增加会话信息和失败提醒，完成通知等队列处理完毕后发送。支持通过 `tui.terminalTitle`、`tui.notifications` 和 `tui.programStatus` 配置标题、通知与 OSC 7501 程序状态。
> * ACP 支持接收 PNG、JPEG、WebP 和 GIF 图片，并在重新加载会话时回放图片附件。
> * 本地插件支持声明子 Agent，供任务委派使用；插件列表展示子 Agent 数量。
> * 增加独立的 App Server，支持通过 SSH 连接远端 Runtime，并处理多连接恢复、登录状态和版本更新。
>
> ### 体验改进
>
> * 官方模型下线后，已有会话和任务自动改用当前下发的默认模型，避免继续使用失效模型而无法执行。
> * 上下文压缩优先保留最新用户诉求，并保留可复用步骤和已尝试的失败路径，减少恢复后重复工作或继续过期待办。
> * 停止主对话时同步停止后台子 Agent，并按配置处理后台任务；改进停止与结果通知同时发生时的处理。
>
> ### 问题修复
>
> * 修复历史消息消失、警告重复显示，以及剪贴板读取失败时的错误处理；窄终端中的提示文字正确截断，避免重绘崩溃。
> * 修复写完计划后不出现审阅入口，以及问卷回答已排队却一直无法继续执行的问题。
> * 修复 Windows 启动时过期迁移锁导致的卡住，以及已选定 Shell 被重复探测或错误拒绝的问题。
> * 修复已结束的自提醒仍留在任务列表，以及较大的 `--timeout` 值导致任务立即被取消的问题。
>
> ## 0.6.11 · 2026-10-14
>
> ### 体验改进
>
> * 自定义 Provider（BYOK）的上下文压缩复用主请求的提示缓存前缀，压缩请求更快、成本更低；Provider 不接受时自动改用原有的独立压缩请求。
>
> ### 问题修复
>
> * 网关先返回 HTTP 200、再在流中报告请求过大（如 `Input is too long`）时，不再原样重试，直接走压缩恢复；压缩请求遇到同样的拒绝时改用更小的摘要候选。
>
> ## 0.6.10 · 2026-10-13
>
> ### 新增功能
>
> * Browser Use 新增 `run_script` 动作，用于单步动作无法表达的页面验证：按住按键移动、修饰键加鼠标组合、定时或重复输入，以及先读取页面状态再决定点击位置。脚本直接操作当前标签页和登录状态，不需要另起浏览器或安装额外工具；脚本结束、出错、超时或被取消时，仍按住的键和鼠标键会自动松开。结果包含返回值、日志、失败行号和截图。仅 TUI 的 Headless Browser 提供。
>
> ## 0.6.9 · 2026-10-12
>
> ### 新增功能
>
> * `config.yaml` 新增 `permission.nativeDelete`，默认 `false`。设为 `true` 后，新的 Bash 调用使用当前 shell 的原生删除命令，不再改写为移入回收站，删除的文件可能无法恢复。普通权限模式、沙箱、root/home 递归删除保护和网络共享拦截继续生效；无法静态确定目标的 Windows 删除命令仍会被拒绝。
>
> ### 体验改进
>
> * stdio MCP Server 的工具发现默认时限从 15 秒提高到 30 秒，首次启动需要安装依赖的 Server（如 `npx`、`uvx`）更容易在本轮拿到工具。实际时限仍取该默认值与 `mcp.json` 中 Server `timeout` 的较小值；HTTP/SSE 仍为 2 秒，工具调用超时不变。故障的 stdio Server 最多可能让一轮等待 30 秒。
>
> ### 问题修复
>
> * 模型思考用完单次输出上限、没有输出任何文字时，本轮不再静默结束。被截断的回复会被丢弃（其中未写完的工具调用不会执行），并提示模型缩短思考后自动重试，最多 3 次；仍未完成时显示专门的错误说明。
> * 无法解码的图片（损坏、截断或格式不支持）不再进入对话历史，修复一张坏图导致之后每轮请求都返回 400（2013）的问题。工具结果中的这类图片替换为写明类型和大小的说明，附加的这类图片只保留文件路径。
> * `tui.statusLine: [build-mode]` 状态栏的 `agents` / `background` 计数改为以 Runtime 持久记录的通知回执为准：已结束但结果尚未交回 Agent 的后台任务和子 Agent 继续计入，结果交回后归零。计数不再因事件顺序、进程重启而卡住或提前归零。
>
> ## 0.6.8 · 2026-10-11
>
> ### 新增功能
>
> * Windows TUI 新增 `config.yaml` 配置 `skipWindowsHardSafetyChecks`，可跳过可能误拦有效脚本的命令文本和路径检查。默认关闭，修改后需重启。开启会削弱受保护路径检查；支持的删除命令仍转入回收站，其他权限检查继续生效。
>
> ### 问题修复
>
> * 修复 macOS / Linux 下 `rm` 转入回收站时变量、通配符、引号和重定向处理错误，清理成功后，`&& npm run build` 等后续命令能够继续执行。
> * 修复 `rm -f` 遇到不存在的文件、空参数或重复目标时错误中断的问题。删除目录仍需 `-r`，真实失败仍返回非零状态，受保护目录仍会被阻止。没有启用沙箱时，动态目标仍需明确批准，显式授予完整权限的情况除外。
>
> ## 0.6.7 · 2026-10-10
>
> ### 新增功能
>
> * TUI 浏览器支持通过 `MCODE_BROWSER_USE_SWIFTSHADER=true` 启用软件 WebGL 渲染，
>   便于在没有可用 GPU 的虚拟机中验证 3D 页面。仍需单独开启 Browser Use，默认行为不变。
>   此模式适用于受信任的本地页面测试；CPU 渲染较慢，不用于评估硬件加速下的游戏性能。
>
> ## 0.6.6 · 2026-10-10
>
> ### 新增功能
>
> * `config.yaml` 新增 `requestMedia` 配置块，每次使用时读取，修改后不用重启。`requestMedia.image.max_width`、`max_height`、`max_base64_bytes` 决定每张进入对话的图片（工具结果图片和用户附件）压到多大，默认 2000 px、2000 px、4.5 MiB，字节上限最大 5 MiB。`requestMedia.recoveryDivisor`（默认 `2`）决定请求被拒后重发时保留多少图片。非法值逐项回退到默认值。
>
> ### 改进
>
> * 供应商因图片太多或请求体太大拒绝请求时（HTTP 413、`request_too_large`、“Request Entity Too Large”、“too many images”、单张图片超限等），本轮会删掉较早的图片后重发一次，不再让之后的每个请求都以同样的方式失败。最新一张图片始终保留。以这种方式移出的工具结果图片会保存到会话的 `reports/tool-outputs/` 目录，并替换为带路径的说明，可用 `read` 重新读取。
> * 每个请求的图片受预算限制：MiniMax M3 系列最多 20 张，其他模型最多 100 张（模型设置了 `max_images_per_request` 时以其为准）；字节不超过请求体预算的 2/3。请求体预算按接入地址取默认值（Messages API 官方地址 28 MiB、Google Cloud 26 MiB、`api.openai.com` 64 MiB、其他网关 18 MiB），模型设置了 `max_request_body_bytes` 时以其为准。
> * MCP 工具图片、Computer Use 截图，以及粘贴或 `@path` 引用的图片，现在都和 Read 工具的图片一样压缩。被缩小的图片后会附上原尺寸和坐标换算倍数。Computer Use 会话不再每步只保留最新 2 张截图。
> * 压缩摘要不再把图片发给摘要模型，每张图片改用保存路径描述。压缩后，摘要会写明会话的 `snapshots/` 和 `reports/tool-outputs/` 目录，方便找回更早的文件。
>
> ### 问题修复
>
> * stdio MCP server 返回超过 10 MiB 的消息（例如一张原尺寸大图）时，不再以 `Connection closed` 断开连接；上限提高到 64 MiB。
> * BYOK 渠道返回 JSON 响应体的 413 时现在可以恢复：报错保留 HTTP 状态码，会走上面的图片恢复，而不是直接失败。
> * Read 工具的图片、用户附加的图片和 Browser 截图现在只按 `requestMedia.image` 压缩一次。超过 1920 或 2000 px 的上限可以生效；在上限内的图片原样发送；被缩小的图片（包括附件）只带一条原尺寸说明，不再出现两条。附件不再按每条消息共享 512 KiB 预算压缩，多张图片中的一张 1900×1000 图片不会再被缩成一半。Browser 操作后自动截取的截图不超过 1280 px 和 1 MiB；配置的上限更小时以配置为准。
> * 因图片尺寸被拒绝，或报错中带有 413 但状态码不是 413 时，不再当作临时错误反复重试；第一次被拒就会走上面的图片恢复。
> * 工具刚返回的图片使上下文超过自动压缩阈值时，较早的工具结果图片会保存到 `reports/tool-outputs/` 并替换为路径，保留最新的图片，不再把整段对话压成摘要。此前摘要会丢掉这些图片，模型随后会描述它已经看不到的图片。
> * Bash 的 `rm -f` 改为移到回收站时保留 `-f`：`cd project && rm -rf missing && mkdir -p output` 中路径不存在时不再报错，`&&` 后面的命令会继续执行。`2>&1` 这类重定向（即使写在 `--` 之后）不再被当作要删除的文件。
> * 经过“生成完成后才下发响应”的网关调用长思考模型时，不再在约 5 分 15 秒后以 `LLM request timed out` 失败。这类网关等待期间只发送 SSE 心跳，心跳不算模型事件，此前流空闲时限会连同唯一一次重试一起截断。流空闲时限默认值改为 60 分钟；首个响应时限仍为 300 秒，连接完全不再收到任何数据时仍会在 300 秒后断开。`MCODE_LLM_STREAM_IDLE_TIMEOUT_MS` 覆盖方式不变。
>
> ## 0.6.5 · 2026-10-08
>
> ### 新增功能
>
> * TUI 和内嵌 CLI 现在也会遵守 `config.yaml` 中按 Session 配置的子代理并发上限，与 Desktop 早已生效的设置一致。默认值仍为 `4`，只有正安全整数才生效。新的 `task` 和激活型 `task_append` 采用立即准入：达到上限时直接返回 `SUBAGENT_CONCURRENCY_LIMIT`，不再先排队再报告已启动。修改该值需要重启对应 Runtime。TUI 与 Desktop 共用同一 dataDir 时，双方按同一份父子关系统计占用，两个进程看到的占用一致。
>
> ### 问题修复
>
> * 修复一轮开头输出速度虚高的问题。上游缓冲后一次性吐出的输出现在会被排除，突发输出落在请求前 10% 区间时不再报出远高于模型真实速度的数值。
>
> ## 0.6.4 · 2026-10-08
>
> ### 新增功能
>
> * 可用 `--mode lightweight` 以轻量对话模式创建新会话：只发送精简的对话系统提示词，不发送工具 schema，并省略工作区指令、Skills、memory 块和 MCP schema，因此不能检查或修改本地文件。模式在根会话创建时固定，不能与 `--session` 或 `--continue` 同时使用；子 Agent、`/compact`、ACP 与 Desktop 会话仍使用标准上下文。重新打开轻量会话时保留该模式，并在状态栏显示 `Lightweight`。
> * 每次模型请求新增首个响应时限与流空闲时限，默认各 300 秒。超过时限的请求会中止并按可重试超时处理，走常规模型请求重试，而不是等满 20 分钟的整体请求上限；已经开始输出可见内容时，本轮直接失败、不再重试。可用 `MCODE_LLM_FIRST_EVENT_TIMEOUT_MS` 和 `MCODE_LLM_STREAM_IDLE_TIMEOUT_MS` 以毫秒覆盖，设为 `0` 表示关闭。
>
> ### 改进
>
> * 单次模型请求默认最多携带 20 张图片，请求中较早的图片会替换为文字说明，已保存的历史仍保留全部图片；Provider 允许的单次图片数更少时，可在模型上设置 `max_images_per_request`。`/compact` 遇到图片超限拒绝时改用去附件的候选生成 checkpoint。
> * 图片数量超限、HTTP 400 `invalid_request_error` 等确定性拒绝会直接报错，不再重试。
>
> ### 问题修复
>
> * 长对话中上滚阅读时，正文输出改变已滚出的历史文本或收起某块区域、且尚未输入，不会再把视口拉回会话开头。重建会延后到下一次按键，屏幕保持原位；跟随尾部的读者仍停在底部。
> * 运行中响应时清除或暂停 Goal，提示会说明当前响应仍在运行、需按 Esc 中断，不再让人以为本轮已经停止。
> * `/retry` 只在会话空闲时可用。仍在运行的响应尚未失败，此时改为提示先停止本轮，而不是报告没有可重试的内容。
> * `cron once --after` 支持 `w`（周）单位，与已有时长单位一起使用。
>
> ## 0.6.3 · 2026-10-05
>
> ### 新增功能
>
> * 启动时可通过 `--system-prompt`、`--system-prompt-file` 替换主 Agent 的系统提示词，或通过
>   `--append-system-prompt`、`--append-system-prompt-file` 追加内容；交互式 TUI、`exec`、`exec review` 和 ACP 均支持。
> * 替换与追加可同时使用，只对当前进程生效，保留运行规则和项目指令，不影响 Task 子 Agent。
>
> ## 0.6.2 · 2026-10-02
>
> ### 问题修复
>
> * `/btw` 侧会话中，在空 Composer 按 Esc 不再提示“再按一次编辑最后一条消息”；侧会话本身不支持 `/edit`。
> * 在侧会话和主会话之间来回切换时，主任务 Running/Loading 的计时不再被清零。
>
> ## 0.6.1 · 2026-10-01
>
> ### 新增功能
>
> * `/btw` 侧会话中支持 `/doctor` 和 `/feedback`。侧会话请求出错时，可以直接在侧会话里检查配置或提交反馈，无需先离开侧会话。
>
> ## 0.6.0 · 2026-10-01
>
> ### 新增功能
>
> * `/btw` 侧会话中支持 `/retry`。侧会话的模型请求失败且可重试时，可以直接在侧会话里运行 `/retry` 重发最后一条消息，无需先回到主会话。
>
> ### 体验改进
>
> * 未选择模型时，官方默认模型改为 `MiniMax-M3.1-Flash-Preview`。
> * Goal 标记完成后，Agent 会再写一条最终回复，说明完成了什么、交付物在哪里，不再在状态更新后直接结束。
> * 模型提供方的安全拒答不再重试（BYOK 同样适用），直接展示原始错误，并标识为模型提供方拒答。
> * 模型请求中出现 TLS 记录校验错误时，会和其他临时网络故障一样自动重试。
>
> ### 问题修复
>
> * 修复常规模式下运行过程中界面跳回开头 logo、整段对话重新滚动输出的问题。
> * 修复 provider 隐藏 thinking 文本时 `tok/s` 速度虚高的问题；生成时间改为从 thinking 开始计算。
> * 修复自动续跑过程中上下文压缩后反复失败的问题。
> * 修复回答问卷后继续执行时会话可能意外暂停的问题。
>
> ## 0.5.10 · 2026-09-30
>
> ### 问题修复
>
> * 你发送的消息在对话、待执行指令和会话记录查看器中都会按原文显示；`__pycache__`、`*`、行首 `>` 等内容不再被当作 Markdown 改写，末尾的空行也不再显示为多余的空白行。
> * 修复 Runtime 已结束运行后 TUI 仍显示运行中的问题；此时按 Enter 会正常发送新消息，不再误当作对已结束运行的 steer，排队消息也不再被卡住。
>
> ***
>
> ## 0.5.9 · 2026-09-29
>
> ### 新增功能
>
> * 构建模式状态栏新增 `background=N`，表示当前根会话活跃的后台任务数。仍由前台工具调用持有的 Bash 不计入；根 turn 结算后，在新的任务列表返回之前该计数至少为 `1`，避免刚转入后台的命令被显示为 `0`。
>
> ### 体验改进
>
> * BYOK 请求对大体积媒体和累积的历史上下文增加字节上限，减少请求体过大导致的问题。
> * 长对话的文件列表和历史导航读取更少数据，浏览更快。
>
> ### 问题修复
>
> * 中断后仅残留后台提醒时，现在可以正常编辑和撤回消息。
> * 新一轮运行开始时会清除上一轮失败留下的终端错误，重试成功后不再重复显示旧错误。
>
> ***
>
> ## 0.5.8 · 2026-09-28
>
> ### 体验改进
>
> * Plugin Hook 的提示会显示在当前会话和恢复后的历史中，便于了解 Hook 执行结果；这些提示不会加入模型上下文。
>
> ### 问题修复
>
> * 停止会话时一并终止该会话的后台任务，避免已停止的任务继续运行或通过完成通知重新唤起对话；切换会话和 `/clear` 仍保留后台任务。
> * 恢复会话时清理旧进程遗留的终端滚动历史，避免重复显示历史内容；普通启动保留 Shell 历史。
> * 改进慢终端的输出排队与退出处理，减少输出积压，并在退出、挂起或打开外部编辑器前等待终端输出完成。
>
> ***
>
> ## 0.5.7 · 2026-09-28
>
> ### 新增功能
>
> * 新建自定义 Provider 时，可使用当前填写的 API Key 从 `/models` 导入模型；搜索并选中模型、连接测试成功后再保存。导入失败时可重试或手动填写模型 ID。
> * 内置兜底模型列表补充 M3.1-Flash-Preview。
>
> ### 问题修复
>
> * Bash 工具的自然语言描述不再被当作 Shell 命令高亮；实际命令继续保留语法高亮。
>
> ***
>
> ## 0.5.6 · 2026-09-27
>
> ### 问题修复
>
> * Token 速度按模型服务返回的实际输出 token 数和生成耗时计算，排除首 token 等待和工具执行时间；不再显示流式文本估算值，等待后续请求或工具时保留已确认的速度。
> * 重新加载历史消息时保留生成计时；缺少计时的旧消息不参与速度统计，低于 10 token/s 时保留一位小数。
>
> ***
>
> ## 0.5.5 · 2026-09-25
>
> ### 体验改进
>
> * Bash 命令自动转入后台时，默认及最大总执行时限延长至 1 小时；显式后台任务未指定超时时也默认保留 1 小时。前台等待 60 秒后可返回任务 ID，转入后台不会重新计时。
>
> * 减少安装包启动时加载的依赖，降低启动依赖体积。
>
> * 改进上下文自动压缩的稳定性：大上下文模型会为回复预留输出空间并更早开始压缩；使用 adaptive thinking 的模型在高推理强度下，不再因思考内容占满输出预算而反复压缩失败。
>
> ***
>
> ## 0.5.4 · 2026-09-24
>
> ### 新增功能
>
> * 在 `/model` 中按 `Ctrl+S` 收藏或取消收藏模型。收藏模型单独分组、按添加顺序显示，并跨会话保存。
>
> ### 体验改进
>
> * Bash 工具按实际 Shell 和本轮后台能力提供指引；托管前台命令最多等待 60 秒后返回任务 ID，前台与后台共用同一命令截止时间。
> * 大量 Bash 输出保留首尾内容，分别报告进程结果与输出持久化状态，并限制后台任务回执长度。
>
> ### 问题修复
>
> * 加载使用不同 Undici 版本的工具后仍保持代理路由，更新请求也遵循 TUI 的代理设置。
> * 向上浏览聊天记录后，视口扩大或内容缩短仍保持当前滚动状态；关闭权限选择面板后正确恢复表格渲染。
> * 未绑定 Goal 的普通回合调用 Goal 工具时，返回可恢复错误，不再提前结束用户回合。
> * Windows 托管更新通过已安装包的 Node 入口校验版本，支持包含空格与 Shell 特殊字符的安装路径。
>
> ***
>
> ## 0.5.3 · 2026-09-23
>
> ### 新增功能
>
> * 输入 `@` 可选择已安装的 Plugin。发送、排队、恢复草稿和编辑历史消息时保留所选插件的来源，同名插件不会互相替代。
> * 自定义 Provider 凭据支持完整的 `${NAME}` 环境变量引用，配置文件只保存引用；变量缺失时会明确提示。
> * Provider 预设补充 OpenRouter，并开放 MiniMax 系列预设。
>
> ### 体验改进
>
> * `/theme` 使用左右方向键切换浅色、自动和深色外观；自定义主题监听启动时会主动同步，减少保存后未立即生效的情况。
> * 保存模型与 Provider 配置时保留 YAML 注释。
> * 外部 Skill 目录支持指向其他位置的符号链接，并监听链接目录内的新增和修改。
>
> ### 问题修复
>
> * 模型尚未输出正文或执行工具时，按 `Esc` 中断会将消息恢复到输入框，并保留附件及中断期间新输入的文字。
> * 修复收起补全、历史搜索、设置等临时面板或多行输入后，聊天区域未恢复、内容错位的问题；发送消息后重新跟随最新输出。
> * 编辑或回退历史后清除已丢弃回合的待办与旧耗时显示；编辑时输入完整 `/rewind` 仍执行本地命令。
> * 大文件编辑的差异预览增加大小与计算时间上限，省略时明确提示，不再误显示为没有改动。
> * 修复上下文压缩预算过小导致的失败；自动压缩失败时保留原历史并继续请求，由模型服务判断能否接收。压缩请求遇到模型服务错误时增加一次重试。
>
> ***
>
> ## 0.5.2 · 2026-09-22
>
> ### 新增功能
>
> * 新增 `/theme` 主题面板，支持实时预览切换。可在 `minimax`、`midnight`、`graphite`、`aurora` 等内置主题中选择，也可以自己在 `tui/themes/*.json` 下编写主题文件。每个主题都提供深色和浅色两套配色，默认跟随终端背景自动切换，也可以锁定明暗。
> * 自定义主题文件支持局部覆盖、颜色别名和语法色板，并支持热重载：正在使用的主题改完保存即生效，无需重启。
> * 主题选择保存在 `tui/tui-settings.json`，与 `tuiMode` 共用同一份文件，也可以写成 `<主题ID>/light` 或 `<主题ID>/dark` 锁定外观。无法识别的值会回退到默认主题，不会阻断启动。
> * 启用 `build-mode` 状态行时，`session` 和 `turn` 改为显示原始 Runtime ID，便于直接关联会话和 Turn；`request` 仍为 6 位不透明标识。
> * 在可以读取后台任务输出的会话中，`task` 默认以后台方式执行，并通过任务输出工具查看进度。
> * `session send` 在消息准入后立即返回。目标会话忙碌时按你的发送偏好排队或合入当前回合；只有 `sync: true` 才等待目标会话完成。使用 `force_steer` 可强制合入正在运行的回合。
>
> ### 体验改进
>
> * 子 Agent 在发现结果、调整方向或遇到阻塞时及时报告进度，并更清晰地区分只读定位、代码审查、验收和实现交付。
> * 关闭「数据用于优化体验」后无需重启即可生效，重新开启后在下一次运行时读取当前配置。
> * 可选的 Provider 预设同步失败时，只要原有配置未被破坏，仍可继续启动。
> * 长对话通过复用已验证的历史并减少重复的 Token 估算，响应更流畅。
>
> ### 问题修复
>
> * 修复长对话上滚查看历史后，回合结束时画面跳回会话开头的问题。已显示的内容现在保持原位，输入框仍在底部。
> * 修复 Bash 通过 Windows PowerShell 包装执行时，失败命令被显示为成功的问题；现在会保留原生命令退出码。
> * WSL 中自动转换附件路径，可直接附加 Windows 盘符、UNC 路径和 `file://` URL。
> * Goal 完成或已明确终止后，不再提供无意义的续跑。
> * 高频轮询同一后台任务时，会提示停止轮询并等待完成通知，不再长期静默空转。
> * 修复 Windows 下重写私有配置文件导致启动失败的问题。
> * 请求代码审查、审计或验收时改由 Verifier 承接，不再误派给 Explore。
> * 在产品源码仓库开发一般任务时，不再误触发产品使用 Skill。
> * 修复主 Agent 别名下 Skill 无法被发现和调用的问题。
> * 自定义 Provider 仅提供有限思考档位时，默认档位改为受支持的有效值。
> * 修复 Apple Terminal 中仅样式变化时残留旧输入框、状态栏或重复正文的问题。可见区域重绘现在原地擦除，不再把旧行滚入终端的原生滚动历史。
>
> ***
>
> ## 0.5.1 · 2026-09-21
>
> ### 体验改进
>
> * 进一步减少长对话中重复的历史处理和 Token 估算。
> * Provider 配置显示 Base URL，支持通过 `ctrl+e` 在连接测试前修改；测试失败时明确提示配置尚未保存。
>
> ### 问题修复
>
> * 修复工具执行期间 `/btw` 侧会话创建失败的问题。
> * 修复部分终端粘贴多行文本时逐行意外提交的问题。
> * 修复重绘时输入法候选框偏离输入框，以及历史内容变化后残留旧行的问题。
> * 使用自定义 Provider 或 API Key 的本地会话处理标题时，不再依赖托管账号登录。
>
> ***
>
> ## 0.5.0 · 2026-09-20
>
> ### 新增
>
> * 交互模式支持 `mcode -m <provider/model>`，为当前会话指定模型。
> * Provider 配置支持显式声明上下文和输出上限、图片输入能力，并通过 `--use` 在保存前测试模型。
> * ACP 客户端可在原生命令之外，发现当前会话 Agent 和工作区中已启用的 Skill。
> * 全屏对话记录支持点击和拖动滚动条；状态栏可选 `context-meter`，显示剩余上下文刻度。
>
> ### 体验改进
>
> * 减少长对话中重复的历史处理和 Token 估算。
>
> ### 问题修复
>
> * 改善重绘时的终端滚动历史保留，并确保内容收起后思考摘要和输入框仍然可见。
> * 设置更新遇到格式错误的配置文件时会拒绝写入，保留原文件内容。
> * 回复中的无效附件标记会被清理，即使没有有效附件也不会残留。
>
> ***
>
> ## 0.4.12 · 2026-09-18
>
> ### 体验改进
>
> * 默认状态栏在尚无用量时显示上下文容量，获得用量后自动切换为剩余百分比，避免重复展示上下文信息。
>
> ### 问题修复
>
> * 修复会话状态刷新触发重绘时清空终端滚动历史，或导致 Windows Terminal 跳到历史开头的问题。
>
> ***
>
> ## 0.4.11 · 2026-09-17
>
> ### 问题修复
>
> * 修复 macOS 和 Linux 终端粘贴带转义空格的图片路径时添加失败的问题，兼容长文件名及同时包含反斜杠和空格的文件名。
> * 修复登录或退出登录后，顶部登录状态未及时刷新的问题。
>
> ***
>
> ## 0.4.10 · 2026-09-17
>
> ### 体验改进
>
> * 默认状态栏显示当前上下文总容量，例如 `Context 1M` 或 `Context 512K`；已自定义状态栏的用户可在 `/statusline` 中启用 `context-window`。
>
> ### 问题修复
>
> * 新会话及默认模型更新会正确继承所选上下文容量。
> * 压缩上下文期间提交的消息会进入等待队列，避免发送失败。
> * 已完成的 Shell 命令结果不再在后续对话中重复显示。
>
> ***
>
> ## 0.4.9 · 2026-09-16
>
> ### 新增
>
> * `mcode exec` 和 `mcode exec review` 支持通过 `--effort` 指定本次运行的思考强度；不支持的档位会在执行前报错，且不会改写会话已保存的强度。
>
> ### 修复
>
> * 修复默认思考强度的保存与恢复，使新会话和实际请求使用的强度与模型选择器、状态栏显示一致。
> * 模型选择尊重已配置的默认强度和固定档位，并保留关闭思考的设置。
>
> ***
>
> ## 0.4.8 · 2026-09-16
>
> ### 新增
>
> * Explore 子代理支持使用前台 Bash 检查代码与 Git 状态；沙箱可用时使用只读文件系统策略。
>
> ### 改进
>
> * 改善内容审核后的响应处理，支持按审核引导重新生成或返回适用的固定回复，并撤回被拦截的草稿。
> * 改善超长思考内容预览时的响应速度，展开详情仍可查看完整内容。
> * 运行状态、单轮结束摘要和 Goal 统一使用 `s`、`min`、`h` 显示耗时，超过一小时仍保留秒数。
>
> ### 修复
>
> * 恢复支持思考的自定义 Provider 模型的思考开关，保留已有的实际默认行为。
> * 修复自定义 Agent 与内置 Agent 同名时的启动失败，并在迁移时保留自定义配置。
> * 改善 兼容接口的流式响应取消，避免中断后仍等待数据读取。
> * 双击 Esc 或使用 `/edit` 编辑上一条消息时，恢复可操作的图片标签，支持删除、撤销和重新发送；有可读本地文件时可再次预览。
> * 修复运行中追加图片或文件时的附件校验失败，并避免已接收的附件随草稿临时文件清理而丢失。
>
> ***
>
> ## 0.4.7 · 2026-09-15
>
> ### 新增
>
> * 非交互执行支持通过 `mcode exec --prompt-mode tui|coding|work`
>   选择终端、编程或通用工作指令，默认仍为终端模式。
>
> ### 改进
>
> * 新添加的自定义 Provider 模型在支持时默认开启可切换的思考模式；保留已有模型设置和显式选择。
> * 改善提供 OpenAI 风格模型列表的网关兼容性；连接测试使用模型配置的输出上限。
>
> ### 修复
>
> * 改善 MCP 服务名与工具名兼容性、会话间连接隔离，并避免连接测试超时后继续发现工具。
> * 修复子任务中后台 Shell 结果未回传的问题，并在子任务结束时清理剩余后台工作。
> * 避免自定义 Provider 已开始输出可见内容后重试，导致响应被重复播放。
> * 执行异常结束时保留运行中发送的消息，保持会话历史一致。
>
> ***
>
> ## 0.4.6 · 2026-09-14
>
> ### 改进
>
> * 粘贴图片后可在输入框上方预览，并查看格式、尺寸、文件大小和文件名；光标移回图片标签时可再次查看。不支持显示图片的终端仍会显示图片信息。
> * 按 Esc 收起图片预览，Enter 保持发送行为；预览失败不影响原图发送。
>
> ### 修复
>
> * 修复 iTerm2 等终端在每条消息旁显示多余箭头、命令高亮条，以及重绘时可能干扰光标位置的问题。
>
> ***
>
> ## 0.4.5 · 2026-09-14
>
> ### 改进
>
> * 联网搜索改用内置工具，无需等待额外的搜索 MCP 服务启动；用户自行配置的 MCP 服务继续正常使用。
> * 移除安装包中不再需要的搜索服务组件。
>
> ***
>
> ## 0.4.3 · 2026-09-13
>
> ### 改进
>
> * 支持在 `config.yaml` 为自定义 Provider 的模型声明
>   `compat`，指定上游支持的消息角色、Token 参数和思考格式，改善网关转发场景的协议兼容性；需要显式配置后生效。
>
> ### 修复
>
> * 修复会话重命名面板重复显示原标题、长标题被截断的问题；输入框保留完整标题，可移动光标滚动编辑。
>
> ***
>
> ## 0.4.2 · 2026-09-11
>
> ### 新增
>
> * 自动加载会话主工作目录 `.mcp.json` 中的项目 MCP 服务，可在 `/mcp` 查看配置来源与连接状态。
> * 在 `/model` 中通过 Tab / Shift+Tab 切换模型支持的上下文档位，包括 M3 的 512K /
>   1M，并应用到当前会话、保存为默认值。
> * 已提供 OpenAI
>   Codex 登录入口的版本支持选择浏览器登录或设备码登录，可取消授权，并在验证码过期后重试。
>
> ### 改进
>
> * 在 `/provider` 按 `r` 刷新第三方连接的模型列表，按 `e` 编辑 API Key、Base URL、模型或别名。
> * 添加模型时可复用已有 Provider 连接，无需重新输入 API Key；需要多个账号时可明确添加另一连接。
>
> ### 修复
>
> * 修复 OpenAI Responses 多个工具调用交错流式返回时，工具参数错配的问题。
> * 尚未创建侧会话时，切换快捷键会明确提示先运行 `/btw`，避免误以为快捷键会创建侧会话。
>
> ***
>
> ## 0.4.1 · 2026-09-11
>
> ### 改进
>
> * 在已有会话中切换模型时，提示可能无法复用提示词缓存并产生额外费用。
> * Goal 展示具体等待原因，包括正在验证结果的状态。
> * Goal 连续三轮未调用工具时自动暂停，避免持续空转。
>
> ### 修复
>
> * 恢复终端专用系统提示词，能力指令随功能开关生效。
> * 修复 Goal 被用户消息打断后停止续跑、延迟用量结算干扰执行，以及等待依赖时阻塞排队消息的问题。
> * 快捷键提示跟随自定义绑定，正确展示别名和已禁用的按键。
> * 后台任务详情显示完整命令和错误信息，长文本及多行内容自动换行。
>
> ***
>
> ## 0.4.0 · 2026-09-11
>
> ### 新增
>
> * 支持通过 `/review` 或 `mcode exec review` 审查本地代码变更，审查结果附带文件位置。
> * 支持以 `!` 执行 Shell 命令、以 `!!` 将结果保留在本地，并通过 Tab 补全命令和路径。
> * 支持通过 `/statusline` 交互配置状态栏并即时生效，也可展示自定义命令输出。
>
> ### 改进
>
> * 斜杠命令支持参数提示和连续补全；命令面板统一标题、边框与底部操作栏。
> * 无界面任务支持结构化输出校验，并提供更清晰的进度和失败诊断。
>
> ### 修复
>
> * 改善上下文压缩遇到超大输入时的恢复，并修复分叉会话时的历史一致性问题。
> * 诊断报告在部分文件收集失败时保留其余可用内容。
>
> ***
>
> ## 0.3.11 · 2026-09-09
>
> ### 问题修复
>
> * 修复长任务中登录凭据多次续期后，模型请求仍使用旧凭据而以 401 中断的问题。
>
> ***
>
> ## 0.3.10 · 2026-09-08
>
> ### 体验改进
>
> * TUI 菜单和选择器中的选中项统一使用蓝色高亮。
> * 命令菜单中的命令说明统一使用英文。
>
> ***
>
> ## 0.3.9 · 2026-09-07
>
> ### 问题修复
>
> * `/btw` 和 `/side` 侧会话沿用主会话的当前权限模式，不再追加独立确认；Full access 下无需额外确认，其他模式仍按正常权限规则处理。
> * 草稿恢复清理会跳过不存在的文件，避免反复无效删除耗尽安全预算、干扰后续操作。
>
> ***
>
> ## 0.3.8 · 2026-09-07
>
> ### 体验改进
>
> * `/status` 补齐运行版本、账号与套餐、指令文件来源、Default/Plan 切换状态，以及 5 小时和每周额度的剩余比例与重置倒计时。
> * 状态面板采用紧凑布局，长路径自动换行；账号信息加载中或查询失败时，仍可查看本地配置。
> * `/logout` 和 `mcode logout` 会打印完整的浏览器登出链接，并打开当前地区和环境对应的登出页。开发机或无图形界面环境可复制链接手动打开，命令完成无需等待浏览器或页面结果。
>
> ### 问题修复
>
> * 修复已登录账号自动上报错误报告时的鉴权问题。
>
> ***
>
> ## 0.3.7 · 2026-09-07
>
> ### 改进
>
> * 长会话搜索和渲染更流畅：缓存搜索索引和稳定的 Markdown 内容，减少调整终端尺寸时的历史重绘，并更清晰地展示工具重试摘要。
> * 默认状态栏在剩余上下文不超过 25% 时提示；显式配置 `context-remaining` 可持续显示有效用量，窄屏优先保留关键状态。
> * 终端通知支持按焦点状态和发送方式配置，改善 cmux 兼容性；输入框快捷键提示适配当前平台。
>
> ### 修复
>
> * 改善切换账号、取消登录和离线启动时的共享登录恢复，处理并发凭据续期与延迟登出同步。
> * 安装和修复指引保留选定的包名、版本和 registry，并说明 npm 12 阻止安装脚本时如何恢复原生 SQLite 依赖。
>
> ***
>
> ## 0.3.6 · 2026-09-07
>
> ### 问题修复
>
> * 与 MiniMax 桌面端共用数据目录时，官方模型地址改为在 TUI 内按当前环境解析：读取配置和首次初始化不再向共享配置文件写入新的官方地址，避免影响旧版桌面端；自定义（BYOK）服务地址行为不变。
> * 遗留模型自动恢复扩展到编号模型别名和已下线的默认模型，并统一覆盖模型列表、Goal
>   模型校验和登录检查：指向旧官方网关的模型选择依次解析为官方同名模型、配置默认模型和当前官方默认模型；共享默认模型、会话模型引用和迁移记录保持不变，仅用户主动选择模型才会写回配置。
> * 修复 npm 12 下安装或更新导致 SQLite 原生模块损坏的问题：安装和更新会授权 MCode 与
>   `better-sqlite3` 的安装脚本并保留可选原生依赖；原生模块加载失败时，启动会按安装来源给出对应的修复命令，启动早期错误也会如实报告而不是静默失败。
>
> ***
>
> ## 0.3.5 · 2026-09-07
>
> ### 问题修复
>
> * 旧版自定义渠道模型的自动修复从启动时扩展到恢复会话和排队消息:遗留模型选择会切换为官方渠道同名模型,同名模型不可用时使用官方默认模型,并保存到对应会话或默认配置;模型列表不再显示遗留渠道入口。
> * 响应失败或被停止后,尚未执行的排队消息会保留并显示暂停状态。运行 `/queue` 后按 `c`
>   可从队首继续,也可以编辑、恢复或删除待发送消息;暂停期间发送新消息时,可选择先发送新消息再继续原队列,或先清空待发送消息,取消则保留草稿。重新打开会话会显示暂停队列,等待主动继续。
> * TUI 内更新改用 MCode 自带的 Node 运行 npm,并在激活前用同一运行时校验新版本的原生模块,修复系统
>   Node 版本不同导致更新后无法启动的问题;校验失败时保持旧版本可用。
> * macOS/Linux 安装器将所选 Node 解析为真实路径,统一用于安装、启动器和安装回执,重跑时按该运行时检查原生模块;同版本安装损坏时自动进入修复安装,无需手动清理安装目录。
>
> ***
>
> ## 0.3.4 · 2026-09-06
>
> ### 体验改进
>
> * 启动时检测到当前选中的是旧版自定义渠道中的模型时，自动切换到官方渠道的同名模型。
>
> ### 问题修复
>
> * `/login` 和 `/logout` 命令始终可用：`/login` 在已登录时也会向服务端换取新凭据，瞬时刷新失败则保持已登录状态；`/logout` 在已登出时安全跳过。
> * 登录凭据被服务端永久拒绝时，自动清除失效凭据并回退到设备授权流程重新登录，修复 `/login`
>   反复报错的死循环；临时错误或配置错误不再误清除有效凭据。
> * 服务或资源故障时如实报告失败原因，仅在确实需要登录时才提示重新登录。
> * 国内账号登录切换到新的认证服务地址。
> * 输入草稿恢复失败不再影响正常输入和其他操作。
> * 会话历史清单出现重复时自动恢复，避免会话历史加载失败。
>
> ***
>
> ## 0.3.3 · 2026-09-05
>
> ### 体验改进
>
> * 侧会话页脚明确提示切换快捷键将打开哪个视图；macOS Terminal.app 中显示实际支持的 `Ctrl+-` 快捷键。
>
> ### 问题修复
>
> * 登录、退出及重复退出时，立即同步当前运行会话的凭据，不再等待后台凭据通知。
> * 内容审核遇到凭据过期时，尝试恢复凭据并使用新凭据重试一次；恢复失败仍阻止请求并提示重新登录。
>
> ***
>
> ## 0.3.2 · 2026-09-04
>
> ### 新增功能
>
> * 新增 `/btw [问题]` 和 `/side [问题]`，可在主任务继续运行时开启临时侧会话提问。按 `Ctrl+/`
>   切换视图，使用 `/parent` 返回主视图，或在侧会话的空 Composer 中按 `Ctrl+C` 丢弃侧会话。
> * 侧会话继承主会话已提交的上下文，并显示主任务当前状态；具备修改能力的工具在任何权限模式下都需明确确认后执行。
> * 内网包支持全局参数 `--env test|staging|prod` 覆盖本次启动环境，`pre` 是 `staging`
>   的别名。登录和更新重启后保留本次选择，不修改已保存配置或包的更新通道；公网包不提供该参数。
>
> ### 体验改进
>
> * Markdown 标题、行内代码和链接的视觉区分更加清晰，16 色终端中的代码语法高亮更易阅读。
>
> ### 问题修复
>
> * 修复侧会话中输入法候选窗的位置偏移。
> * 排队提示现在跟随自定义快捷键同步更新，支持多组绑定和未绑定状态。
> * Markdown 链接正确保留嵌套格式，并在链接结束后恢复周围正文样式。
> * PR 和 MR 链接按 Session 实际工作目录记录，避免关联到其他 checkout。
>
> ***
>
> ## 0.3.1 · 2026-09-04
>
> ### 新增功能
>
> * TUI 与 Desktop 统一使用 Shared OAuth Core 管理同一账号登录态；Runtime 与内嵌 `mcode-tools`
>   只消费短期 Access Token lease，不读取 Refresh Token。
> * 受管 `mcode-tools` launcher 启用前会校验 version lock、package identity、lease protocol 和 CLI
>   SHA-256；任一校验失败都保持 fail-closed。
> * 新增统一 `/tasks` 任务中心，集中展示 Agent
>   Team 和 Runtime 后台任务；Composer 上方使用按严重程度排序的紧凑摘要，并可进一步查看子 Session
>   Transcript。
> * 新增可选的 `[V]` 机读状态栏和终端结果记录，便于自动化集成；普通状态栏也可展示当前分支对应的 GitHub
>   PR 或 GitLab MR。
> * 内置 Subagent 可在 Runtime 启动和恢复后保留显式启用的 Web Search 能力。
>
> ### 体验改进
>
> * 内部 test / staging 构建支持显式全局参数 `--lane <name>`
>   进行 OAuth 联调；prod 构建拒绝该参数，MCode 也不会从环境变量隐式读取 lane。
> * Composer 会在提交前区分 Prompt、Command 和 Skill 输入，展示本地化空状态提示，并将无参数 slash 命令后跟随正文的整句按普通提示词发送。
> * Provider 配置支持更完整的 models.dev 搜索、更清晰的模型浏览和更安全的 API Key 编辑。
> * Queue 和 Steer 在暂停、取消、恢复和后续消息交付期间会持续与当前 Turn 对齐。
> * 模型重试、Goal 完成和上下文压缩会展示更清晰的进度与实际 Provider token 用量；Plan
>   Review 正文保持在 Transcript 中可滚动查看。
> * 安装 MCode 后无需启动 TUI 即可使用受管 `mcode-tools` 命令，更新时会保持包自有 launcher 干净。
>
> ### 问题修复
>
> * 非法 grep 正则现在会返回结构化、可操作的 Search 失败信息，并给出按字面匹配的建议，不再直接暴露 ripgrep 原始解析错误。
> * 编辑 Custom
>   Provider 后会作废旧的连接测试状态，URL、凭证、header 或 API 格式变更后不再展示过期结果。
> * 修复 Plugin Manager 搜索结果中 Space 无法切换选中状态的问题，同时保留通过 `Shift+Space`
>   输入字面搜索空格的能力。
> * 修复暂停后的 Queue 拒绝后续输入、Steer 清理失败覆盖已启动 Turn，以及待生效 Steer 消息展示时机错乱的问题。
> * 修复 Session 创建后 `/compact`
>   联想偶发消失、模型重试进度不可见，以及 Goal 完成或安审错误指引不完整的问题。
> * 修复新安装将包内私有 Node runtime 暴露到 `PATH` 的问题，并收紧 Windows
>   shell 重定向场景下的删除命令检查。
>
> ***
>
> ## 0.2.7 · 2026-08-28
>
> ### 体验改进
>
> * 由安装器管理的更新会先发布完整的版本化目录，再原子切换新 Session 使用的版本；正在运行的 Session 可以继续使用旧版本，不再阻塞激活。更新过程也会展示各阶段，并在包管理器仍在运行时持续输出心跳。
> * 回复运行期间改用 `Alt+Enter` 将后续任务放入 Queue，`Tab` 只负责 Composer 补全；`Enter` 继续用于 steer 当前 Turn。
> * Welcome 版本亮点与 `/changelog` 会按系统语言选择安装包内的英文或简体中文更新日志，中文文件缺失时稳定回退英文。
> * TUI Session 改用独立的终端 Prompt Profile，不再加载 Desktop `user.md` 内容，避免 Desktop 专属个人指令影响终端行为。
>
> ### 问题修复
>
> * 修复 Regular 与 Fullscreen 在临时行收起、历史重新测量或交互区域变化时可能清空原生 scrollback、产生大段空白、重复历史行或重复 footer 帧的问题，并保持原有滚动位置。
> * 修复 Goal 与后台任务活跃时 Permission、Questionnaire 等阻塞交互可能被挤出可见区域的问题；长历史全部展开时只格式化 viewport 与 overscan 范围。
> * 修复用户输入的整行高亮、首条消息紧凑间距和终端语义标记不一致，导致首行偏移或样式丢失的问题。
>
> ***
>
> ## 0.2.6 · 2026-08-27
>
> ### 体验改进
>
> * Bash 审批框和 Transcript 会统一提取并高亮真实命令，不再把 JSON 外壳与转义字符当作 Shell 脚本展示。
> * Welcome 页的 `/checkin` 提示改为纳入启动 Tips 轮播，不再错放到版本变化区域。
>
> ### 问题修复
>
> * 修复剩余使用额度显示小数的问题，按实际积分单位统一显示为整数。
>
> ***
>
> ## 0.2.5 · 2026-08-27
>
> ### 新增功能
>
> * `/sessions` 升级为 Session Center，可以在当前 workspace 或全部范围中搜索、切换、重命名、归档和恢复 Session，并支持 `id:`、`path:`、`type:`、`status:`、`model:` 等筛选。
> * 新增 `/history`，可以浏览当前 Session 的输入历史，预览后创建分支、编辑历史输入、仅回退会话，或同时回退会话与文件；回复运行期间保持只读浏览。
> * Welcome 会从当前版本更新记录中随机展示三条变化；新增 `/changelog`，可通过只读面板查看安装包内的完整历史记录。
> * Composer 上方新增任务面板，在不改写 Transcript 历史的前提下展示 Agent Team 和 Runtime 后台任务的实时状态。
> * 新增 `/checkin`，可以在 TUI 中完成每日签到并查看连续签到、累计天数和奖励结果。
> * `/model` 支持展示和选择第三方 Provider 提供的模型，并在需要时引导完成 Provider 配置。
>
> ### 体验改进
>
> * `/context`、`/usage` 与 `/status` 改为可关闭的当前交互面板，查看结束后不会在 Transcript 或 Session 历史中留下记录。
> * 状态栏与用量面板可以展示当前 Session 的 Cache Read 比例，并在统计信息不足时避免显示误导性的比率。
> * Queue 与 Steer 的状态、目标和恢复反馈更清晰；运行中可以选择已排队消息作为 Steer 目标，切换 Session、取消或恢复运行时会保持当前队列归属一致。
> * 回复运行期间会隐藏并拒绝创建、切换、重命名、归档、分支、回退、编辑历史和压缩 Session 的命令；只读历史、Queue、Steer 与 Stop 等安全操作保持可用。
> * 审批框与 Tool 执行摘要会按 Shell 语义统一高亮命令，长命令更容易阅读。
> * Coding 与 Work 模式会保持 Markdown 链接的标签和目标为可点击格式，避免链接被错误渲染为行内代码。
> * Regular 模式的流式更新、主题变化和 Surface 切换减少了完整重绘；长 Session 的 Inspector 只格式化当前 viewport 附近内容，降低持续输出和滚动时的额外开销。
> * 正式包按启动路径拆分并延迟加载非必要资源，缩短版本查询、首帧显示和可提交消息前的等待时间。
> * 长 Session 会对累计 ToolResult 统一压缩，并保留可恢复的原始输出，减少上下文占用和重复裁剪。
> * TUI 会在本地有界保存经过脱敏的异常退出与生命周期故障信息，并在登录后自动上报；采集或上报失败不会阻塞启动、退出或正常交互。
>
> ### 问题修复
>
> * 修复 Regular 模式在实时更新时重放完整 Transcript、破坏终端原生 scrollback 或造成历史内容跳动的问题。
> * 修复退出、更新、外部编辑器返回和终端恢复过程中重复刷新或过早结束清理的问题。
> * 修复终端或自动补全子进程发生 EOF 时错误终止 TUI，或无法保留首个停止原因的问题。
> * 修复 Session 历史操作、Queue 消息与后台任务在异步返回、恢复或 Session 切换时可能投影到错误上下文的问题。
> * 修复未显式指定模型的内置 Agent 未继承当前会话模型，以及 Goal verifier 等子任务的显式模型路由被 Agent 配置覆盖的问题。
> * 修复旧版本遗留的 `main` / `mavis` Agent 数据可能导致 Runtime 启动失败的问题。
> * 修复 `/fork` 在当前仓库无法安全创建隔离 worktree 时仍展示该选项、选择后才失败的问题。
> * 修复 MiniMax Plugin Hook 收到错误的 Tool 名称或输入结构，导致 Hook 匹配和输入改写失效的问题。
> * 修复内置 Matrix 工具访问受管服务时使用错误鉴权方式的问题。
> * 修复安装或更新重复执行、下载中断或激活失败时可能留下不完整版本的问题，并支持从事务记录恢复。
>
> ***
>
> ## 0.2.4 · 2026-08-24
>
> ### 新增功能
>
> * `mcode acp` 扩展 Session 控制面，支持 Session fork、模式与配置切换、队列/Steer、Goal 和 delegation，并在连接重绑、取消和权限/问卷交互中保持状态归属一致。
> * 安装后的 Plugin Skills 可以直接通过 `/` 搜索和调用。
> * 支持兼容 Plugin 格式的生命周期 Hooks，并补齐 Runtime 侧的兼容性处理。
> * Goal 支持运行时预算、自动结算和独立验证；Ask 等待自动继续时会展示倒计时。
> * `mcode exec` 补齐自动化场景的结构化事件与输出。
> * 可以按 Ctrl+U 接续最近一个 Codex Session。
>
> ### 体验改进
>
> * 启动阶段会展示 Server loading 状态，Runtime 就绪前不会提交消息；启动动画和功能页面会跟随当前 TUI 模式正确布局。
> * Composer 空闲时会展示操作 Tips。
> * 图片绝对路径粘贴后改为简短占位符，Agent Team 子任务行在状态更新时保持稳定，长时间 Bash 和后台任务的进度提示更清晰。
> * 长会话上下文压缩会优先采用至少节省 70% 上下文的工具结果裁剪，减少低收益裁剪；后台任务提醒的去重与读取计数更稳定。
>
> ### 问题修复
>
> * 限制 Tool Transcript 对单个 Tool input/detail 的保留上限，超限时保留首尾内容并显示原始字节数，避免大 payload 长时间占用内存。
> * 修复旧 BYOK Provider、Session 和历史 Custom Agent 配置在 TUI 启动阶段干扰迁移或阻塞 Runtime 的问题。
> * Permission Core 收口为确定性的权限策略 owner；命令级拒绝保持 fail-closed，Windows 可安全回收的字面删除命令按固定目标执行，复杂或无法证明的命令继续拒绝。
> * 修复 npm-prefix 中 pending 更新无法继续的问题。
> * 修复本地时区变化导致 Session canonical history 路径变化，以及 Host 失败、Fork 时的历史保留边界问题。
> * 修复模型上下文变化后压缩失败、Compact checkpoint 丢失 Subagent 状态的问题。
>
> ***
>
> ## 0.2.3 · 2026-08-22
>
> ### 新增功能
>
> * 新增 `/export [path.md]`，可将当前 Session 的完整历史导出为 Markdown；支持 workspace 相对路径、冲突文件自动加后缀、凭据脱敏、0600 文件权限和可点击的本地文件链接。
> * 模型选择器按 Provider 分组，支持实时搜索 Provider、模型名、显示名、variant 和 `provider/model`，并支持退格、删除、左右移动光标及保留完整模型目录。
>
> ### 体验改进
>
> * `/rename` 无参数时打开 Session Manager 并预选当前 Session；Permission、Plan Review、Questionnaire 等交互统一了嵌套输入 focus、取消、失败反馈和恢复路径。
> * Ctrl+C 退出确认改为“再次按键即退出”的 armed 状态，清空 Draft 后可用 Ctrl+Z 恢复，不再受固定 500ms 窗口限制。
> * 优化了启动性能，非启动项依赖改为延迟加载。
> * MiniMax Code 产品知识 Skill 改为首层路由，携带可信 region 上下文并按 account、Agent、extension、workflow 等主题加载对应参考资料。
>
> ### 问题修复
>
> * 修复 Turn 内发生压缩后历史收口仍引用过期身份的问题，避免长会话继续执行时状态对账错误。
> * 修复 `tool_trim` 持久化改写用户消息导致 Turn 失败的问题，保留原始用户 payload。
> * 修复 `mcode update` 在 npm 返回单元素版本数组时的解析问题。
> * 修复运行结果、Agent Team 和 Runtime 事件在重连、重复或乱序到达时的结算一致性问题。
>
> ***
>
> ## 0.2.2 · 2026-08-21
>
> ### 新增功能
>
> * 新增 `/rewind` 与 `/edit`，可以从历史消息选择回退范围、预览变更并编辑后重新提交；`/fork`、附件和 Draft 恢复统一复用 Runtime 会话契约。
>
> ### 体验改进
>
> * `/update` 在有多个 MCode session 运行时会显示实际阻塞数量，并持续等待旧进程安全退出后再激活，避免更新因固定超时停在中间状态。
> * Slash Review 在上下文预算不足时自动切换到紧凑的 Git 自发现 Prompt，保留 Review 结果和恢复路径，长会话更不容易因输入过大失败。
>
> ### 问题修复
>
> * 修复 Agent Team 从历史 Session 恢复后将已完成子任务继续累计耗时的问题。
> * 修复终端以 EOF 结束时被误报为异常，以及多个 cleanup 步骤共享超时导致后续资源未关闭的问题。
> * 修复旧版 turn lease 在进程重启后可能长期占用 Session、阻塞后续操作的问题。
>
> ***
>
> ## 0.2.1 · 2026-08-20
>
> ### 体验改进
>
> * `/settings` 会同时展示 Regular 与 Fullscreen 的实际布局差异；方向键只移动焦点，确认后才应用所选模式。
>
> ### 问题修复
>
> * 修复 Fullscreen 输入框总是滞后一帧，必须再按一次键才显示上一个字符的问题。
>
> ***
>
> ## 0.2.0 · 2026-08-20
>
> ### 新增功能
>
> * 重建终端渲染与输入基建，统一 regular/fullscreen、Markdown、Unicode、图片、键盘、鼠标、搜索和窗口 resize 行为。
> * Permission 请求改为完整的审批卡片，清晰展示命令、文件、匹配规则和风险，并区分单次允许、会话允许与拒绝；审批会保持打开，直到 Runtime 确认结果。
> * SSH 会话中的 `/copy` 支持通过终端协议写入本地剪贴板；任务完成通知也会按终端能力去重发送。
> * 新增 `sessionTitle.enabled` 配置，可以关闭 Runtime 的 Session 标题模型请求。
>
> ### 体验改进
>
> * 重新设计 `/context`、`/usage` 与 `/status`，用容量、比例和状态层级展示上下文构成、Token 用量、模型、推理强度、Compaction 与运行状态。
> * Runtime 会根据剩余上下文动态调整输出预算和 Compact 水位，长会话不再因为模型的完整输出上限过早压缩，同时保留安全的单轮输出空间。
> * 长任务存在未完成 Todo 时，Agent 会按 assistant iteration 节奏重新检查任务进度，减少长时间执行后遗漏剩余步骤。
> * Project 级 Skill 会正确进入 TUI Slash Command 补全；MCP Server 冷启动期间保持启动中状态，不再因首次查询超时误报失败。
> * fullscreen 中滚动、搜索、选择和 tail follow 由同一 viewport 管理；regular 与 fullscreen 切换不会重建 Runtime，也不会丢失 Session、Draft、附件或阻塞交互。
>
> ### 问题修复
>
> * 修复 fullscreen 中 Slash Command 补全或功能列表展开时输入框被裁掉、退出后需要额外按键才恢复的问题。
> * 修复 fullscreen AskUser 覆盖最近消息，以及 namespaced AskUser Tool 完成态泄漏到 Transcript 的问题。
> * 修复流式返回时切换 Tool details 导致 viewport 闪回顶部；Windows 图片粘贴改为优先提示 `Alt+V`，并以 `Ctrl+Z` 提供不与 Windows Terminal 缩放冲突的 Editor/Draft undo。
> * 修复 PowerShell 中通过 `Ctrl+G` 编辑 Draft 后，外部编辑器退出但 Composer 无法继续输入的问题。
> * 修复 regular 模式下 Runtime 状态刷新会打断 Slash Command 候选，导致第一次 `/` 不显示、后续输入与候选慢一拍的问题。
> * 修复 regular 模式下长 AskUser、Queue 和 Plan viewer 被直接裁掉，导致问题、当前选项或文档内容不可见的问题。
> * 将 Settings、AskUser 等交互对 Composer 的替换逻辑统一为 Pi 的挂载状态语义，避免切换空帧中输入框闪现但无法输入，或交互结束后旧内容残留。
> * 修复后台 Subagent 完成后复用上一条 Query 的折叠状态和计时，以及 `/review` 排队消息来源与气泡无法正确对账的问题。
> * 修复开启加速索引时，已经失效的 Workspace 阻断当前 Session 继续发送的问题。
> * 修复 Windows 本地文件工具的 Read-Before-Write 路径身份不一致，以及 PowerShell 将 `mcode.ps1` 解析为启动器时被安装器误判失败的问题。
> * 修复 `/update` 在 npm prefix 内原地覆盖导致 native module 锁冲突的问题，更新改为隔离 staging 后原子切换。
>
> ***
>
> ## 0.1.6 · 2026-08-19
>
> ### 问题修复
>
> * 修复 Node.js 26 环境下图片生成、图片搜索与下载、反向搜图、视频和音频等 Matrix 长耗时工具调用失败并提示 `fetch failed` 的问题。
>
> ***
>
> ## 0.1.5 · 2026-08-19
>
> ### 新增功能
>
> * 新增 `/retry`，可在 Provider 或网络故障后重新发送保留的消息；恢复历史 Session 时也能继续未完成的请求，Goal 被阻塞后可以直接恢复。
> * 状态栏支持按配置选择和排列目录、Session、Git、模型、推理强度、上下文等信息，并可显示当前运行状态。
>
> ### 体验改进
>
> * Provider、网络、鉴权和限流错误会给出更清晰的原因与下一步操作；自动重试期间会展示重试进度，失败上下文不会因切换或恢复 Session 丢失。
> * MCP Server 冷启动期间保持启动中状态，不再因首次状态查询超时而误报失败。
> * 模型与推理强度会在首轮请求前正确生效；BYOK 连通性测试和 Codex OAuth 代理行为更准确。
> * 安装器优先安全复用兼容的系统 Node.js，保留已有 PATH，并支持显式选择经过校验的中国大陆下载镜像。
>
> ### 问题修复
>
> * 修复 PowerShell 和 Windows Terminal 中拖选消息并复制时输入框 Draft 被清空的问题。
> * 修复 `/quit` 被恢复为输入框 Draft，以及恢复 Session 时误触发 Queue 发送的问题。
> * 修复图片粘贴后消息重复显示、Goal 内联附件无法启动和历史分页后执行耗时丢失的问题。
> * 修复 Windows launcher 路径转义与部分安装、更新场景的兼容性问题。
>
> ***
>
> ## 0.1.4 · 2026-08-18
>
> ### 新增功能
>
> * 新增 `/goal`，可以在 TUI 中创建、查看和管理当前 Session Goal，并查看目标状态、进度和耗时；Goal 语义与 Desktop 和 Runtime 保持一致。
> * 新增 Plugin 管理：`mcode plugin` 和交互式 Plugin manager 支持浏览官方与本地来源、安装、启用、停用和移除 Plugin。
> * 完善 `/provider` 与 `/model`：可以查看和测试 Provider，在 MiniMax OAuth 与 API Key 之间切换，并选择模型和推理强度；当前模型与推理档位会同步显示在状态栏和 `/status` 中。
> * 完善 ACP 与持续协作：支持持久化 Session 的列举、加载、恢复和关闭；运行中可以 Queue 后续消息并 steer 当前 Draft 或下一条排队消息，`/new` 不再破坏 Session 的对应关系。
>
> ### 体验改进
>
> * 鼠标滚动、`PgUp` / `PgDn`、拖拽选区和复制体验统一优化；选区会随内容滚动保持定位，并支持拖拽选区自动滚动，非 TTY 和兼容终端继续使用终端原生 scrollback。
> * 新增 `/context` 与 `/usage` 的可视化信息，展示上下文窗口、Token 构成、会话用量和 Compaction 状态。
> * 工具调用、Skill 补全和 Queue 消息展示更及时；生成文件回执改为清晰的可点击路径，点击即可打开对应文件或目录。
> * Permission、Questionnaire 和 Compaction 请求统一按 Runtime 合同处理，减少等待中的请求状态丢失或重复展示。
>
> ### 问题修复
>
> * 修复拖拽选区滚动时的复制错位，以及 Queue 消息延迟上屏的问题。
> * 修复启用 `mcode-tools` 开关后内置 Matrix 工具被错误裁剪的问题。
> * 修复 Windows 与 WSL 图片粘贴，以及 TUI 生成文件路径展示中的兼容性问题。
>
> ***
>
> ## 0.1.3 · 2026-08-17
>
> ### 新增功能
>
> * 通过 ACP 接入编辑器时，可以在重启后重新打开或继续之前的 Session，并修复 `/new` 可能导致的 Session 错乱。
> * `mcode exec` 的 JSON 输出会携带实际使用的模型信息，方便统计用量。
> * 新增 `/copy` 命令，将最近一条 Assistant 回复复制到系统剪贴板并保留 Markdown 格式；没有可复制回复或剪贴板不可用时，会给出明确提示和手动复制路径。
>
> ### 体验改进
>
> * Session 标题更准确，工具调用和 Skill 补全也更清晰。
> * macOS 滚动快捷键改为更符合实际键盘的 `Fn` 组合键提示。
>
> ### 问题修复
>
> * 使用 MiniMax API Key 时，未登录状态也能正常开始对话。
> * 修复交付文件路径后粘连额外文本，以及输入框光标和边框频繁闪烁的问题。
> * 改进 WSL 登录和 Windows PowerShell 安装器的兼容性。

> [tab] Web 端
>
> ## 2026-04-16
>
> ### 功能上新
>
> **MaxHermes 上线**：基于 Hermes Agent 构建的云端 AI 助手，支持自我进化，使用越多越懂你。
>
> * **自进化 Skills 系统**：完成复杂任务后自动提炼可复用 Skills，按需加载并持续迭代。
> * **跨会话持久记忆**：Agent 记住历史反馈并持续改进。
> * **自然语言定时任务**：通过自然语言创建定时任务，支持 7×24 小时自动执行。
> * **多子代理并行**：多个子代理并行运行，提升复杂任务处理效率。
> * **MiniMax M2.7 模型驱动**：工具调用准确度、Skills 遵循和 Agent 适配全面提升。
>
> ### 体验优化
>
> * **零门槛接入**：无需自备服务器或 API Key，开箱即用。
> * **多渠道覆盖**：已打通飞书 IM 渠道，支持 7×24 小时实时对话。
>
> ## 2026-04-11
>
> ### 功能上新
>
> * **MaxClaw 设置面板**：MaxClaw 设置面板正式上线，解决了此前反馈较多的定时任务难以管理的问题，同时支持便捷管理 MaxClaw 的连接渠道、人设配置及对应技能。
>
> ### 体验优化
>
> * **个性陪伴 & 办公场景增强**：在输入框上方新增可视化快捷按钮，支持一键创建 PPT、PDF 等文件，并可快速连接微信、飞书等平台，提升办公与个性化陪伴体验。
>
> ## 2026-02-11
>
> ### 功能上新
>
> * **资产**：在 Web 端统一管理上传文件和 AI 生成内容，支持一键下载、复用或跳转到原对话。
>
> ### 系统优化
>
> * **专家**：新增版本历史、对话开场白和社区评分功能。
> * **交付物**：优化了交付物的展示样式，查看更便捷。
>
> ## 2026-02-06
>
> ### 桌面端功能上新
>
> * **定时任务**：在输入框中用自然语言创建周期任务，或前往定时任务页面进行设置。
> * **快捷唤起**：随时通过 Alt+A（Windows）/ Option+A（Mac）唤起 MiniMax Code，开启新对话或从最近对话中继续上次聊天。
>
> ### 系统优化
>
> * Browser Expert 现已支持窗口最小化状态下正常运行。
> * 多处界面样式优化。
>
> ## 2026-01-19
>
> ### 功能上新
>
> * **桌面端上线**：MiniMax Code 现在可以在 Mac 和 Windows 桌面端使用。在桌面端，用户可以选择本地工作空间让 Agent 读取、分析和批量处理文件，或者描述任务让 Agent 在浏览器中进行自动代理。
> * **专家功能**：现支持为重复性任务保存可复用的配置，并创建为"专家"，包括自定义指令、模型和子代理等。
>
> ## 2026-01-07
>
> ### 功能上新
>
> * **自定义指令**：支持设置项目指令来指导 MiniMax Code 在对话中的行为表现。
>
> ![自定义指令](https://cdn.hailuoai.com/hailuo-video-web/public_assets/bd39d838-811f-4773-970c-04648438dc7f.png)
>
> * **多模型支持**：支持在自定义模式中为 Agent 分配适合当前任务的模型。
>
> ![多模型支持](https://cdn.hailuoai.com/hailuo-video-web/public_assets/cf828a1c-d60f-4696-97a5-9cbebb92fb05.png)
>
> * **生成式 UI**：对话中 Agent 可以自主决策将传统文本回答渲染为视觉友好的 UI 元素，提升交互体验。
>
> ### 系统优化
>
> * 对话框中的 URL 现以样式化链接显示，以便识别和点击跳转。
> * 右侧视窗现支持展开和收起。
>
> ## 2025-12-11
>
> ### 功能上新
>
> * **深色模式**：用户现可在浅色、深色及跟随系统主题之间自由切换，有效缓解视觉疲劳。
>
> ![深色模式](https://filecdn.minimax.chat/public/42b66b5b-7971-4628-ac81-ec6ad4452190.png)
>
> * **使用场景示例**：用户现在可以借助使用场景示例，更好地了解 MiniMax Code 的功能。
>
> ![使用场景示例](https://filecdn.minimax.chat/public/3d065f85-a488-47c1-a3ca-271a84900257.png)
>
> ## 2025-11-14
>
> ### 功能上新
>
> * **新增订阅管理页面**：用户现可以便捷查看账户信息、管理订阅计划，并查看任务积分消耗记录。
>
> ![订阅管理页面](https://cdn.hailuoai.com/hailuo-video-web/public_assets/6231e95b-fc7f-4dfc-8b54-f7e82333e4b7.png)
>
> * **自定义标题**：用户可修改"任务"或"分支会话"的名称，以便更好地组织和管理过往任务。
> * **标题搜索**：支持通过任务或分支会话标题进行快速查找。
>
> ### 系统优化
>
> * 优化了 PPT 和 PDF 的导出性能，显著缩短了等待时间。
>
> ## 2025-09-30
>
> ### 功能上新
>
> * **项目设置**：Pro 模式新增项目设置功能，支持配置 Supabase 和 API-Key 密钥。
>
> ![项目设置](https://filecdn.minimax.chat/public/a7f90599-93ee-43d7-9152-dd4c880b24b2.jpeg)
>
> * **分享对话文件**：支持预览、下载和打包来自分享对话中的文件。
>
> ### 系统优化
>
> * 浏览器内存占用优化。
> * 文件预览优化。
>
> ## 2025-09-20
>
> ### 功能上新
>
> **创建分支会话**：专业模式支持对已有项目创建分支会话，共享当前项目文件到新会话。
>
> ![创建分支会话](https://filecdn.minimax.chat/public/c5f6e369-636b-44cc-bb37-ce48b24fef8d.png)
>
> * **复杂 bug 修复**：分支会话仅保留项目文件，避免历史会话的信息干扰。
> * **网页增加新功能**：使用分支会话管理不同的功能，避免不同功能间的信息干扰。
> * **原会话即将超出上下文限制**：可新建分支会话，在新的会话中继续修改项目。
>
> ## 2025-09-12
>
> ### 功能上新
>
> **上线 Lightning 模式**：免费的 Lightning 模式，能以更快的速度处理部分简单任务，如联网信息检索、数据分析等。支持展示模型 thinking 内容并流式输出。
>
> ![Lightning Mode](https://cdn.hailuoai.video/open-hailuo-video-web/public_assets/84002998-71be-42d0-b1de-8d76553f21b7.png)
>
> ### 系统优化 — 文件管理
>
> * 支持随时预览文件，Agent 对文件的引用可以跳转预览。
> * 支持文件编辑及任意粒度的文件夹和文件下载（需 Agent 停止运行）。
> * 优化文件预览的访问速度。
>
> ## 2025-09-05
>
> ### 功能上新
>
> * **Team Plan 上线**：提供共享积分池和集中化的成员与账单管理。
>
> ![Team Plan](https://filecdn.minimax.chat/public/bd32cb87-023f-48b9-8ce6-224c3742e3f8.png)
>
> * **PPT 编辑增强**：支持编辑 PPT 的每个细节。
> * **直接编辑代码**：支持通过点击选择直接编辑代码，技术用户可以不通过 Agent 提示词修改代码。
>
> ![直接编辑代码](https://filecdn.minimax.chat/public/343ae102-b7b6-42fe-adc1-4543a12cd761.png)
>
> ## 2025-08-29
>
> ### 功能上新
>
> * **对话式帮助**：现在可以询问 Agent 有关如何使用 MiniMax Code 的相关问题。
>
> ![对话式帮助](https://filecdn.minimax.chat/public/dde0543b-f4cf-46e8-9ad8-e5995975df32.png)
>
> ### 系统优化
>
> * 提升图片生成效果。
>
> ## 2025-08-23
>
> ### 功能上新
>
> * **图片编辑工具**：可通过自然语言让 Agent 进行图片编辑和物体修改。
>
> ![图片编辑](https://filecdn.minimax.chat/public/cae6ec96-5816-43a9-ab56-decfb062318b.png)
>
> ## 2025-08-15
>
> ### 功能上新
>
> * **PPT 实时预览**：在 PPT 生成时可以看到实时预览。
>
> ![PPT 实时预览](https://filecdn.minimax.chat/public/4da8887f-53e8-484f-a559-13beffb2512d.png)
>
> * **即时导出**：只需点击导出按钮，即可将 PPT 导出为 PDF 或 PPTX 格式，同时 Agent 还可继续工作。
> * **集成雅虎财经插件**：可获取实时股票价格、市场新闻和财务分析。
>
> ## 2025-08-08
>
> ### 功能上新
>
> * **网页选区编辑**：在复杂网页上点击任何元素，直接告诉 Agent 如何改进它。
>
> ![网页选区编辑](https://filecdn.minimax.chat/public/e94b0fa9-0893-4eb1-8c54-6e0d477a8ae2.png)
>
> * **持久文件目录**：在工作流程的所有阶段都有固定的文件目录可查看。
> * **Agent 并行工作**：任务现在会并行运行，等待时间更少，积分成本更低。
>
> ### 系统优化
>
> * 优化大型聊天页面的加载速度。
> * 增强图像搜索和理解能力。
> * 改进报告和网站的视觉质量。
>
> ## 2025-08-01
>
> ### 功能上新
>
> * **自定义域名**：用户现在可以将自己的域名连接到由 MiniMax Code 构建的网站。
> * **自定义 MiniMax 子域名**：用户可以为其 MiniMax 空间设置自定义子域名。
> * **删除网页**：用户可以解绑或完全删除已部署的网站。
>
> ![网站设置](https://filecdn.minimax.chat/public/37dd81b9-c5ce-4e54-bdba-b4211ec9c89a.png)
>
> ## 2025-07-26
>
> ### 功能上新
>
> **发布到画廊 & 重组**：用户可以将项目发布到画廊以增加可见度，并可以重组其他用户发布的项目。
>
> ![发布到画廊](https://filecdn.minimax.chat/public/da24724f-1779-4db8-bd3d-ca481cd44df1.png)
>
> ### 系统优化
>
> * Stripe 订阅：新增月度自动计费订阅支持。
> * 长对话总结：增强处理超长对话的能力。
> * 研究效率：优化研究任务效率，避免冗余 API 调用。
> * 优化图表渲染：新增 Mermaid 图表渲染支持。
>
> ## 2025-07-18
>
> ### 功能上新 — 增强任务管控
>
> * **需求澄清**：复杂任务增加了在执行前与用户确认计划的步骤。
> * **测试确认**：新增在 Agent 执行测试与用户自行确认之间选择的功能。
> * **网页版本历史 & 设置**：历史网页的组织和显示，基础/专业版水印移除设置。
>
> ### 系统优化
>
> * PPT 成本优化：使用低成本模型和批处理模式。
> * 浏览器代理：升级底层模型，降低积分消耗。
> * 动态工具加载：Agent 根据任务需求动态加载所需工具。
>
> ## 2025-07-15
>
> ### 功能上新
>
> * **版本控制**：为 Agent 任务引入版本控制，可以修正之前的执行路径。
>   * **恢复 Checkpoint**：将 Agent 恢复到上一轮执行的状态。
>   * **编辑 & 重新生成**：使用修改后的指令，从 Checkpoint 重新执行任务。
>
> ![版本控制](https://filecdn.minimax.chat/public/1b43de1d-6ba3-4225-b289-f2e07e314ad5.png)
>
> ## 2025-07-10
>
> ### 功能上新
>
> * **Stripe 集成**：支持开发构建集成 Stripe 支付解决方案的网站。
>
> ![Stripe 集成](https://filecdn.minimax.chat/public/7cd86c0a-8b1a-4ce6-84cb-61a26824ac29.jpeg)
>
> ## 2025-07-09
>
> ### 系统优化
>
> * 平均执行时间减少 30%，Token 使用量减少 23%。
> * 使用并行工具调用加速任务。
> * 新增 Python Linter 用于执行前错误检查。
> * **浏览器代理切换到自研方案**：增强长期记忆，降低图像识别积分消耗，改进多轮交互性能。
> * **增强 PPTX 导出质量**：升级 HTML 到 PPTX 转换，实现 SOTA 还原度。
>
> ![PPTX 导出质量](https://filecdn.minimax.chat/public/98a1fad3-8f6e-4656-9d95-0084a022bdc5.jpeg)
>
> ## 2025-07-02
>
> ### 功能上新
>
> * **后端服务**：引入 Supabase 集成，全面支持数据库、身份验证和 API。支持 Cron Job，通过自动化测试保证交付质量。
>
> ![后端服务](https://filecdn.minimax.chat/public/f10a7307-0036-417f-975f-ad3c1c405d70.jpg)
>
> * **MCP 构建器**：从头开始构建自定义 MCP 或通过包装现有工具构建。完成的 MCP 可添加到市场复用。
>
> ![MCP 构建器](https://filecdn.minimax.chat/public/3171bbcf-a37f-45bb-87b3-4766f89405fd.png)
>
> ## 2025-06-23
>
> ### 系统优化
>
> * 优化图像生成和外部 API 调用稳定性。
> * 增强图像、视频和语音的理解，提高大批量媒体文件处理效率。
>
> ### 修复
>
> * 修复内容连接任务中的边缘情况。
> * 浏览器代理使用新模型读取网页，支持更大上下文窗口，成本更低。
> * 修复浏览器使用和 PDF 读取大型文件的问题。
>
> ## 2025-06-16
>
> ### 系统优化
>
> * 提高 Web 开发任务执行效率并降低积分消耗。
> * 提高 Agent 第一句话的响应速度。
> * 优化 MCP 调用稳定性，特别是 MiniMax 音频/视频。
>
> ## 2025-06-12
>
> ### 功能上新
>
> **全新 PPT Agent**：基于新模型生成 PPT，在降低成本的同时提高性能和稳定性。
>
> ![全新 PPT Agent](https://filecdn.minimax.chat/public/28afd3c2-9ba0-42fa-971a-e33a21d30037.png)
>
> ### 系统优化
>
> * 改进多轮性能，保留子 Agent 对话历史。
> * 优化 MCP 初始化，加速首轮响应。
>
> ### 修复
>
> * 修复各种工具错误（文件、图像搜索、下载）。
> * 修复导致长错误的消息连接问题。
>
> ## 2025-06-09
>
> ### 功能上新
>
> * **文档导出**：支持 PDF 和 Docx 格式。
> * **PPT 导出**：支持 PDF 和 PPTX 格式（测试版）。
>
> ### 系统优化
>
> * 显著改进图像搜索相关性。
> * 具有强可视化需求的任务现在会生成 HTML 页面。
> * 长任务优化，添加反思过程，大大提高完成率。
> * 显著提高网页抓取成功率（反爬虫优化）。
> * Python 可视化图表完美支持 CJK 字体。
