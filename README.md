# 政务数据管理后台

基于 Vue 3 + Vite + JavaScript + Element Plus 构建的现代化政务数据管理后台 Mock 系统。

## 技术栈

- **前端框架：** Vue 3 (Composition API)
- **构建工具：** Vite
- **UI 组件库：** Element Plus
- **路由管理：** Vue Router 4
- **状态管理：** Pinia
- **HTTP 请求：** Axios
- **数据可视化：** ECharts + echarts-for-vue
- **图标库：** @element-plus/icons-vue

## 功能特性

- ✅ 登录认证（Mock）
- ✅ 首页 Dashboard（统计卡片 + ECharts 图表）
- ✅ 用户管理（CRUD + 分页 + 搜索 + 批量操作 + 状态切换）
- ✅ 数据管理（数据录入 + 审核流程 + 导入导出预留）
- ✅ 系统设置（基本设置 + 安全设置 + 通知设置 + 备份恢复）
- ✅ 响应式布局（PC + 平板适配）
- ✅ 组件化开发
- ✅ 中文注释

## 项目结构

```
gov-data-admin/
├── public/              # 静态资源
├── src/
│   ├── api/             # API 接口封装
│   │   └── request.js   # Axios 统一封装
│   ├── assets/          # 资源文件
│   │   └── styles/
│   │       └── global.css  # 全局样式
│   ├── components/      # 公共组件
│   │   └── Layout.vue   # 主布局（侧边栏 + 顶栏 + 内容区）
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── stores/          # Pinia 状态管理
│   │   └── user.js
│   ├── views/           # 页面视图
│   │   ├── Login.vue         # 登录页
│   │   ├── Dashboard.vue     # 首页
│   │   ├── UserManagement.vue # 用户管理
│   │   ├── DataManagement.vue # 数据管理
│   │   └── Settings.vue      # 系统设置
│   ├── App.vue
│   └── main.js          # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 默认账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin  | 123456 | 超级管理员 |

## 预留扩展

- [ ] RBAC 权限控制系统
- [ ] 文件上传与管理
- [ ] 数据导入导出（Excel/CSV）
- [ ] 大屏可视化模块
- [ ] 多租户支持
- [ ] 真实后端接口对接

## 开发说明

### API 接口

当前使用 Mock 数据，后续对接真实接口时：

1. 修改 `vite.config.js` 中的 proxy 配置
2. 在 `src/api/` 目录下创建对应的接口文件
3. 使用 `src/api/request.js` 中封装的 request 实例

### 状态管理

使用 Pinia 进行状态管理，当前实现了用户状态管理：

- `src/stores/user.js` - 用户登录状态、用户信息

### 路由守卫

登录验证在 `src/router/index.js` 中实现，后续可扩展为 RBAC 权限控制。

## License

MIT
