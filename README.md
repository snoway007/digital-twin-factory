# 封测制造中心数字孪生平台

> 封装测试制造中心数字孪生大屏，基于 Vue 3 + Three.js + Blender + ECharts 构建。

## ✨ 功能特性

- **3D 数字孪生场景**：Three.js 加载 `chip_packaging_center.glb`（GLB + DRACO 压缩），还原封测中心厂房、设备与产线布局
- **设备拾取与详情**：点击设备弹出详情浮窗，展示设备型号、编码、运行状态
- **漫游巡检**：沿模型预设的巡更点（Waypoint）自动漫游
- **设备告警模拟**：随机设备红色高亮告警，并自动聚焦镜头
- **六块数据面板**：
  - 产线设备概览
  - 产线设备综合效率
  - 封装测试良率趋势
  - 设备停机对比
  - 重点工位监控
  - 生产预警
- **屏幕自适应**：autofit.js 基于 1920×1080 设计稿等比缩放

## 🛠 技术栈

Vue 3 · TypeScript · Vite 5 · Three.js · Blender · ECharts · TWEEN · autofit.js · SCSS

## 🚀 运行

```bash
# 安装依赖（存在 peer 依赖冲突，需使用 --legacy-peer-deps）
npm install --legacy-peer-deps

# 启动开发服务器（默认 http://localhost:8090）
npm run dev
```

## 📦 构建

```bash
npm run build
```

构建产物输出到 `docs/` 目录（配合 `base: './'`，可直接用于 GitHub Pages 部署）。

## 📷 截图

### 全景

![封测中心全景](screenshots/factory_racks_final_review.png)

### 设备细节

![松下倒扣机 MD-P300](screenshots/md_p300_front.png)
