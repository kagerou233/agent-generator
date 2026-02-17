# 交互式实验教学平台

一个智能实验教学平台，能够自动将技术实验手册转换为个性化的AI导师，提供交互式学习体验。

## 快速开始

### 前置要求

- Python 3.9+
- Node.js 18+

### 安装步骤

#### 1. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，配置必需变量：
#   - JWT_SECRET_KEY（必需）
#   - ADMIN_TOKEN（必需）
```

#### 2. 安装后端依赖

```bash
conda create -n LabTeaching python=3.9 -y
conda activate LabTeaching
pip install -r requirements.txt
```

#### 3. 安装前端依赖

```bash
cd frontend
npm install
cd ..
```

### 启动服务

```bash
# 终端1：启动后端
conda activate LabTeaching
python src/app.py
# 访问: http://localhost:8000
# API文档: http://localhost:8000/docs

# 终端2：启动前端
cd frontend
npm run dev
# 访问: http://localhost:5173
```

## 使用指南

### 注册管理员账户

1. 访问 http://localhost:5173/register
2. 填写信息：
   - 用户名：admin
   - 密码：设置你的密码
   - 角色：选择"管理员"
   - 管理员令牌：输入 `.env` 文件中的 `ADMIN_TOKEN`
3. 点击注册

### 登录系统

1. 访问 http://localhost:5173/login
2. 输入用户名和密码
3. 点击登录

## 当前功能

### ✅ 已实现

- **用户认证系统**
  - 用户注册（支持管理员/教师/学生）
  - 用户登录
  - JWT Token 认证
  - 密码加密（bcrypt）
- **前端界面**
  - 登录页面
  - 注册页面
  - 主页面
  - 路由保护
- **后端 API**
  - 认证 API（注册/登录/获取用户信息）
  - 数据库（SQLite + SQLAlchemy）
  - 用户管理

### ⏳ 开发中

- Profile 管理系统
- AI 生成器（Persona + Curriculum）
- 聊天界面
- 会话管理
- 班级管理

## 技术栈

### 后端

- Python 3.9
- FastAPI
- SQLAlchemy
- SQLite
- JWT (python-jose)
- bcrypt (passlib)

### 前端

- React 18
- TypeScript
- Material-UI
- Vite
- React Router
- Axios

## 项目结构

```
agent-generator/
├── frontend/              # 前端应用
│   ├── src/
│   │   ├── api/          # API 客户端
│   │   ├── contexts/     # React Context
│   │   ├── pages/        # 页面组件
│   │   └── types/        # TypeScript 类型
│   └── package.json
├── src/                   # 后端应用
│   ├── api/              # API 路由
│   ├── core/             # 核心功能
│   ├── models/           # 数据库模型
│   ├── schemas/          # 数据模式
│   ├── utils/            # 工具函数
│   ├── app.py           # 应用入口
│   └── config.py        # 配置管理
├── data/                 # 数据目录
│   ├── documents/       # 用户文档
│   ├── skills/          # 技能定义
│   └── socratic_agent.db # 数据库
├── .env                 # 环境变量
├── .env.example        # 环境变量示例
├── requirements.txt    # Python 依赖
└── README.md           # 本文件
```

## 常见问题

### Q: 如何重置数据库？

A: 删除 `data/socratic_agent.db` 文件，重启后端服务会自动重新创建。

### Q: 前端无法连接后端？

A: 检查后端是否运行在 http://localhost:8000，查看 `frontend/vite.config.ts` 中的代理配置。

### Q: 忘记管理员令牌？

A: 查看 `.env` 文件中的 `ADMIN_TOKEN` 值。

## 开发指南

### 添加新的 API 路由

1. 在 `src/api/routes/` 创建新的路由文件
2. 在 `src/app.py` 中注册路由
3. 更新前端 API 客户端

### 添加新的页面

1. 在 `frontend/src/pages/` 创建新组件
2. 在 `frontend/src/App.tsx` 添加路由

## 许可证

MIT License
