# AGENTS.md - 开发指南

## 项目概述
这是一个基于 React + Vite 的待办事项应用，包含前端和后端服务。前端使用 React 19 和 Vite 7，后端使用 Express 5 和 SQLite。

## 构建/ lint/测试命令

### 依赖安装
```bash
npm install
```

### 启动开发服务

#### 后端服务
```bash
npm run server
```
- 端口：http://localhost:3001
- 使用 Express 5 和 SQLite
- 提供 RESTful API 接口

#### 前端开发服务器
```bash
npm run dev
```
- 端口：http://localhost:5173
- 使用 Vite 7 作为构建工具
- 支持热更新和快速刷新

### 生产构建
```bash
npm run build
```
- 生成优化后的生产版本
- 输出到 `dist` 目录

### 预览生产构建
```bash
npm run preview
```
- 在本地预览生产构建
- 默认端口：http://localhost:4173

### 代码检查
```bash
npm run lint
```
- 使用 ESLint 检查代码质量
- 配置文件：`eslint.config.js`

### 测试
目前项目没有专门的测试脚本，建议使用以下方法：

1. **手动测试**：
   - 启动前端和后端服务
   - 在浏览器中访问应用
   - 测试任务管理功能

2. **集成测试**：
   - 使用 Postman 或类似工具测试 API 接口
   - 验证数据持久化功能

3. **代码检查**：
   - 运行 `npm run lint` 检查代码风格
   - 手动检查组件和页面行为

## 代码风格指南

### 1. 导入语句
- 统一使用 ES6 模块语法 (`import`/`export`)
- 按以下顺序组织导入：
  1. React 核心库
  2. 第三方库
  3. 自定义组件
  4. 样式文件
  5. 工具函数和其他资源

```javascript
// 示例
import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Trash2, CheckCircle, Circle, Clock } from 'lucide-react';
import HomePage from './pages/HomePage';
import './index.css';
```

### 2. 代码格式化
- 使用 2 个空格缩进
- 字符串使用单引号或双引号保持一致（项目中主要使用单引号）
- 函数名使用驼峰式命名
- 组件名使用 PascalCase 命名

### 3. 类型
- 项目使用 JavaScript（非 TypeScript）
- 尽量使用默认参数值和类型检查
- 避免使用 `any` 类型，尽量明确类型

### 4. 命名约定

#### 变量和函数
- 使用有意义的变量和函数名
- 变量名使用驼峰式命名
- 布尔变量名前加 `is`、`has` 等前缀
- 函数名使用动词开头，如 `loadTodos`, `addTodo`

#### 组件
- 组件名使用 PascalCase
- 文件名与组件名保持一致（.jsx 扩展名）
- 文件夹名使用 kebab-case（如 `bottom-control-bar`）

#### API 和数据库
- API 路径使用 kebab-case（如 `/api/todos`）
- 数据库表名使用小写复数（如 `todos`）
- 数据库字段名使用小写蛇形命名（如 `created_date`）

### 5. 错误处理

#### 前端错误处理
```javascript
// 使用 try-catch 处理异步操作
const loadTodos = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    setTodos(data);
  } catch (error) {
    console.error('Error loading todos:', error);
  }
};
```

#### 后端错误处理
```javascript
// 统一错误响应格式
app.get('/api/todos', (req, res) => {
  db.all('SELECT * FROM todos ORDER BY id ASC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});
```

### 6. React 组件编写规范

#### 函数组件
```javascript
import React from 'react';

const ComponentName = ({ prop1, prop2 }) => {
  // 组件逻辑
  
  return (
    <div className="component-container">
      {/* JSX 内容 */}
    </div>
  );
};

export default ComponentName;
```

#### 状态管理
- 使用 React Hooks（`useState`, `useEffect`）
- 保持组件状态最小化
- 复杂状态逻辑使用自定义 Hook

#### 样式
- 使用 CSS 变量和类名
- 避免内联样式，尽可能使用 CSS 文件
- 项目使用 CSS Variables 定义主题颜色

### 7. 文件结构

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
└── package.json         # 项目配置
```

### 8. ESLint 规则

项目使用以下 ESLint 规则：
- 禁止未使用变量（`no-unused-vars`）
- 强制使用 React Hooks 规则（`react-hooks`）
- 强制使用 React Refresh 规则（`react-refresh`）
- 忽略大写变量（如常量）的未使用警告

### 9. 性能优化

#### 前端优化
- 使用 `React.memo` 优化组件渲染
- 使用 `useCallback` 缓存函数引用
- 避免在渲染过程中创建新函数

#### 后端优化
- 使用数据库索引优化查询
- 缓存常用数据
- 压缩响应数据

### 10. 注释规范

```javascript
// 单行注释 - 用于说明代码逻辑
const loadTodos = async () => {
  // 从服务器获取待办事项
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    setTodos(data);
  } catch (error) {
    console.error('Error loading todos:', error);
  }
};

/* 多行注释 - 用于复杂逻辑或函数说明 */
/**
 * 删除待办事项
 * @param {number} id - 待删除的待办事项 ID
 * @returns {Promise<void>}
 */
const deleteTodo = async (id) => {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setTodos(todos.filter(t => t.id !== id));
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
};
```

## 最佳实践

### 1. 代码复用
- 识别重复代码并提取为可复用组件
- 通用逻辑提取为工具函数
- 使用组件组合提高代码复用性

### 2. 版本控制
- 使用有意义的提交信息
- 分支命名遵循 `feature/` 或 `fix/` 前缀
- 定期合并和同步分支

### 3. 安全
- 避免在客户端存储敏感信息
- 服务器端验证所有输入
- 使用 HTTPS 在生产环境传输数据

### 4. 文档
- 为复杂组件和函数编写文档
- 保持 README.md 最新
- 记录 API 接口和使用方法

## 调试技巧

### 前端调试
- 使用 Chrome DevTools 检查组件状态
- 添加 console.log 调试信息
- 使用 React Developer Tools 浏览器扩展

### 后端调试
- 使用 Node.js 调试工具
- 检查 SQLite 数据库内容
- 查看服务器日志

## 总结
遵循以上代码风格和最佳实践将有助于保持项目的代码质量和可维护性。当遇到不确定的情况时，参考项目中现有的代码示例或与团队成员讨论。
