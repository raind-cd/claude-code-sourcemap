# claude-code-sourcemap

[![linux.do](https://img.shields.io/badge/linux.do-huo0-blue?logo=linux&logoColor=white)](https://linux.do)

> [!WARNING]
> This repository is **unofficial** and is reconstructed from the public npm package and source map analysis, **for research purposes only**.
> It does **not** represent the original internal development repository structure.
>
> 本仓库为**非官方**整理版，基于公开 npm 发布包与 source map 分析还原，**仅供研究使用**。
> **不代表**官方原始内部开发仓库结构。
> 一切基于L站"飘然与我同"的情报提供

## 概述

本仓库通过 npm 发布包（`@anthropic-ai/claude-code`）内附带的 source map（`cli.js.map`）还原的 TypeScript 源码，版本为 `2.1.88`。

## 来源

- npm 包：[@anthropic-ai/claude-code](https://www.npmjs.com/package/@anthropic-ai/claude-code)
- 还原版本：`2.1.88`
- 还原文件数：**4756 个**（含 1884 个 `.ts`/`.tsx` 源文件）
- 还原方式：提取 `cli.js.map` 中的 `sourcesContent` 字段

## 目录结构

```
.
├── restored-src/src/         # Claude Code 源代码还原
│   ├── main.tsx              # CLI 入口
│   ├── tools/                # 工具实现（Bash、FileEdit、Grep、MCP 等 30+ 个）
│   ├── commands/             # 命令实现（commit、review、config 等 40+ 个）
│   ├── services/             # API、MCP、分析等服务
│   ├── utils/                # 工具函数（git、model、auth、env 等）
│   ├── context/              # React Context
│   ├── coordinator/          # 多 Agent 协调模式
│   ├── assistant/            # 助手模式（KAIROS）
│   ├── buddy/                # AI 伴侣 UI
│   ├── remote/               # 远程会话
│   ├── plugins/              # 插件系统
│   ├── skills/               # 技能系统
│   ├── voice/                # 语音交互
│   └── vim/                  # Vim 模式
├── skills/                   # Claude Code 技能扩展
│   └── findskills/           # 网站前端设计分析技能
│       ├── SKILL.md          # 技能定义
│       ├── findskills.js     # 实现脚本
│       ├── README.md         # 使用文档
│       ├── INTEGRATION.md    # 集成指南
│       ├── EXAMPLE_REPORT.md # 示例报告
│       ├── install.sh        # Linux/Mac 安装脚本
│       ├── install.bat       # Windows 安装脚本
│       └── package.json      # 依赖配置
└── package.json              # 项目依赖
```

## 新增功能

### 🎨 FindSkills - 网站前端设计分析技能

一个强大的 Claude Code 技能，可以分析任何网站的前端设计并提供详细的实现建议。

**功能特性:**
- 🔍 深度分析网站前端架构
- 📐 提取设计系统和组件结构
- 🎨 识别色彩方案和排版系统
- ⚙️ 检测技术栈和开发框架
- 📋 生成结构化分析报告
- 🚀 支持快速/标准/深度三种分析模式

**使用示例:**
```bash
# 快速分析
node skills/findskills/findskills.js https://vercel.com quick

# 标准分析
node skills/findskills/findskills.js https://example.com standard

# 深度分析
node skills/findskills/findskills.js https://stripe.com deep
```

**在 Claude Code 中使用:**
```
/findskills https://example.com

分析这个网站的设计: https://vercel.com

Show me the design patterns of https://stripe.com
```

**安装:**
```bash
# Linux/Mac
bash skills/findskills/install.sh

# Windows
skills/findskills/install.bat
```

详见 [FindSkills 文档](./skills/findskills/README.md)

---

## 声明

- 源码版权归 [Anthropic](https://www.anthropic.com) 所有
- 本仓库仅用于技术研究与学习，请勿用于商业用途
- FindSkills 技能遵循 MIT 许可证
- 如有侵权，请联系删除
