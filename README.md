# Docker 应用商店项目

## 项目概述

- 用户注册/登录，基于邮箱绑定
- 用户可分阶段创建应用：
  1. 上传应用图片、填写 ID、名称、简介、版本号（默认 0.0.1）
  2. 配置创建选项表单（支持文本、开关、数字三类）
  3. 预填写 `docker-compose.yaml`，支持使用创建选项通过 `{{id}}` 格式插值
- 用户应用管理：列表（分页支持 ID/名称搜索）、创建、编辑（按阶段调整并选择版本号升级策略）、删除（含二次确认）

## 实现步骤

1. 搭建基于 pnpm 的 monorepo 多项目开发环境
2. 初始化 Vue + Vite + TypeScript 前端项目
3. 初始化 Egg.js + TypeScript 后端项目
4. 配置 ESLint 8+ 与 Prettier 统一代码规范
5. 配置 Husky 提交规范

## 当前进度

- [x] 记录需求与实施计划
- [x] 搭建 pnpm monorepo
- [x] 初始化前端项目
- [x] 初始化后端项目
- [x] 配置 ESLint + Prettier
- [x] 配置 Husky

## 后端现状

- 全局中间件 `responseFormatter` 提供统一响应包装，支持 `ApiError` 与 `ResponseRaw`
- 示例接口：
  - `GET /` 返回 `{ code: 0, msg: 'success', data: 'hello world' }`
  - `GET /raw` 返回原始 `<h1>Hello world</h1>`
