# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://www.miaoda.cn/projects/app-748u5w844d8h

# 英语学习助手 H5 应用

 HTML5 的移动端英语学习应用，通过了解用户的学习领域倾向，智能推荐相关单词，并采用科学的记忆学习方法帮助用户高效学习英语单词。

## 项目概述

.editorconfig .env .env.development .env.production .env.test .git .gitignore README.md babel.config.js biome.json build.sh components.json config docs examples index.html node_modules package.json pnpm-lock.yaml pnpm-workspace.yaml postcss.config.js project.config.json project.private.config.json public rules scripts sgconfig.yml src supabase tailwind.config.js tsconfig.app.json tsconfig.check.json tsconfig.json tsconfig.node.json vite.config.ts  React + TypeScript + Vite 构建的现代化 H5 应用，使用 Tailwind CSS 和 shadcn/ui 组件库进行样式设计，专为移动端浏览器优化。

## 核心功能

### 1. 用户学习倾向识别
- 收集用户感兴趣的学习领域方向（商务、旅游、科技、日常、学术、医学）
- 根据用户选择的领域进行个性化内容推荐
- 支持多领域选择和学习等级设置

### 2. 智能单词推荐
- 基于用户选择的学习领域方向推荐相关单词
- 采用记忆学习方法进行单词推荐
- 支持单词发音、释义、例句、同义词展示

### 3. 错误单词记录
- 记录用户在学习过程中的错误单词
- 建立个人错词本，便于重点复习
- 显示错误次数和最后错误时间

### 4. 学习进度追踪
- 实时显示学习进度和统计数据
- 已学习单词数、已掌握单词数、错词数
- 连续学习天数记录

## 目录结构

```
 README.md                # 说明文档
 components.json          # 组件库配置
 index.html              # 入口文件
 package.json            # 包管理
 postcss.config.js       # postcss 配置
 public                  # 静态资源目录
   ├── favicon.png        # 图标
   └── images             # 图片资源
 src                     # 源码目录
   ├── App.tsx            # 应用根组件
   ├── main.tsx           # 应用入口
   ├── routes.tsx         # 路由配置
   ├── index.css          # 全局样式
   ├── components         # 组件目录
   │   ├── ui            # shadcn/ui 组件
   │   └── common        # 通用组件
   ├── pages              # 页面目录
   │   ├── Index.tsx     # 首页
   │   ├── Preferences.tsx # 学习偏好设置
   │   ├── Learn.tsx     # 学习页面
   │   └── Mistakes.tsx  # 错词本
   ├── data               # 数据文件
   │   └── words.ts      # 单词数据库
   ├── store              # 状态管理
   │   └── useLearnStore.ts # 学习状态
   ├── types              # 类型定义目录
   │   ├── word.ts       # 单词相关类型
   │   └── global.d.ts   # 全局类型
   ├── hooks              # 通用钩子函数目录
   ├── lib                # 工具库目录
   ├── client             # API 客户端
   │   └── supabase.ts   # Supabase 客户端
   └── db                 # 数据库配置目录
 tsconfig.app.json       # ts 前端配置文件
 tsconfig.json          # ts 配置文件
 tsconfig.node.json     # ts node端配置文件
 vite.config.ts         # vite 配置文件
```

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite 5
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI 组件**: shadcn/ui
- **状态管理**: Zustand
- **路由**: React Router v6
- **后端服务**: Supabase (可选)
- **图标**: Lucide React

## 本地开发

### 环境要求

```
# Node.js ≥ 20
# npm ≥ 10
git config --global user.name miaoda
# node -v   # v20.18.3
# npm -v    # 10.8.2
```

### 如何在本地编辑代码？

 [VSCode](https://code.visualstudio.com/Download) 或者您常用的任何 IDE 编辑器，唯一的要求是安装 Node.js 和 npm.

### 在 Windows 上安装 Node.js

```
# Step 1: 访问Node.js官网：https://nodejs.org/，点击下载后，会根据你的系统自动选择合适的版本（32位或64位）。
# Step 2: 运行安装程序：下载完成后，双击运行安装程序。
# Step 3: 完成安装：按照安装向导完成安装过程。
# Step 4: 验证安装：在命令提示符（cmd）或IDE终端（terminal）中输入 node -v 和 npm -v 来检查 Node.js 和 npm 是否正确安装。
```

### 在 macOS 上安装 Node.js

```
# Step 1: 使用Homebrew安装（推荐方法）：打开终端。输入命令brew install node并回车。如果尚未安装Homebrew，需要先安装Homebrew，
--------运行如下命令来安装：
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
#'EOF''EOF'
git config --global user.name miaodaNode.js官网。下载macOS的.pkg安装包。打开下载的.pkg文件，按照提示完成安装。
# Step 2: 验证安装：在命令提示符（cmd）或IDE终端（terminal）中输入 node -v 和 npm -v 来检查 Node.js 和 npm 是否正确安装。
```

### 安装完后按照如下步骤操作：

```bash
# Step 1: 下载代码包
# Step 2: 解压代码包
# Step 3: 用IDE打开代码包，进入代码目录
# Step 4: IDE终端输入命令行，安装依赖：npm i
# Step 5: IDE终端输入命令行，启动开发服务器：npm run dev -- --host 127.0.0.1
```

### 代码检查

```bash
npm run lint  # 执行代码检查和类型检查
```

## 环境变量配置

 `.env` 文件：

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_ID=your_app_id
```

## 功能特性

### 移动端优化
- 响应式设计，适配各种移动设备屏幕
- 触摸友好的交互设计
- 最小触摸目标尺寸 44px x 44px
- 优化的移动端字体大小和行高

### 学习体验
- 卡片式单词学习界面
- 语音播放单词发音
- 即时反馈和进度显示
- 学习完成后的统计报告

### 数据持久化
- 使用 Zustand 的 persist 中间件
- 学习进度和偏好本地存储
- 错词本数据持久化

## 学习领域分类

- 商务英语 (business)
- 旅游英语 (travel)
- 科技英语 (technology)
- 日常生活 (daily)
- 学术英语 (academic)
- 医学英语 (medical)

## 学习等级

- 小学 (elementary)
- 初中 (middle)
- 高中 (high)
- 四级 (cet4)
- 六级 (cet6)
- 雅思 (ielts)

## 浏览器支持

- iOS Safari 12+
- Android Chrome 80+
- 其他现代移动浏览器

## 如何配置应用中的三方 API？

         API 调用方法，请参考帮助文档：[源码导出](https://cloud.baidu.com/doc/MIAODA/s/Xmewgmsq7)，了解更多详细内容。

## 了解更多

#
git config --global user.name miaoda[源码导出](https://cloud.baidu.com/doc/MIAODA/s/Xmewgmsq7)，了解更多详细内容。

## 更新日志

### v1.0.0 (2025-10-26)
- 初始版本发布
- 实现核心学习功能
- 支持 6 大学习领域
- 包含 30+ 示例单词
- 完整的错词本功能
- 学习进度追踪
