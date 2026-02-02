# 待办事项应用 (Todo App)

一个基于 **React + Vite** 构建的现代化待办事项管理应用，支持任务的增删改查、日历视图以及数据持久化存储。

## ✨ 功能特性

- 📝 **任务管理** - 添加、完成、删除待办事项
- 📅 **日历视图** - 以日历形式查看任务
- 💾 **数据持久化** - 使用 SQLite 数据库存储数据
- 🎨 **流畅动画** - 使用 Framer Motion 实现优雅的过渡动画
- 📱 **响应式设计** - 适配多种屏幕尺寸

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | React 19 |
| 构建工具 | Vite 7 |
| 后端框架 | Express 5 |
| 数据库 | SQLite |
| 动画库 | Framer Motion |
| 图标库 | Lucide React |

## 📁 项目结构

```
my_work/
├── public/              # 静态资源
├── server/              # 后端服务
│   ├── index.js         # Express 服务器入口
│   └── todos.db         # SQLite 数据库文件
├── src/                 # 前端源码
│   ├── assets/          # 资源文件
│   ├── components/      # 通用组件
│   │   ├── BottomControlBar.jsx  # 底部控制栏
│   │   └── TodoItem.jsx          # 待办事项组件
│   ├── pages/           # 页面组件
│   │   ├── HomePage.jsx          # 首页
│   │   └── CalendarPage.jsx      # 日历页
│   ├── App.jsx          # 应用主组件
│   ├── App.css          # 应用样式
│   ├── index.css        # 全局样式
│   └── main.jsx         # 入口文件
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── vite.config.js       # Vite 配置
└── eslint.config.js     # ESLint 配置
```

## 🚀 快速开始

### 前置要求

- Node.js (推荐 18.x 或更高版本)
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动后端服务

```bash
npm run server
```

后端服务将在 `http://localhost:3001` 启动。

### 启动前端开发服务器

在新的终端窗口中运行：

```bash
npm run dev
```

前端应用将在 `http://localhost:5173` 启动。

## 📜 可用脚本

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动前端开发服务器 |
| `npm run server` | 启动后端 API 服务 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | 运行 ESLint 代码检查 |

## 🔌 API 接口

后端提供以下 RESTful API：

| 方法 | 路径 | 描述 |
|------|------|------|
| `GET` | `/api/todos` | 获取所有待办事项 |
| `POST` | `/api/todos` | 创建新的待办事项 |
| `PUT` | `/api/todos/:id` | 更新指定待办事项 |
| `DELETE` | `/api/todos/:id` | 删除指定待办事项 |

## 📄 许可证

本项目仅供学习和个人使用。
