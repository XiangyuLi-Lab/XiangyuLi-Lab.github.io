# Activities 画廊

使用用户提供的 React Bits CircularGallery（JavaScript + CSS）源码，保留弧形排布、拖动惯性、滚轮切换、键盘浏览、点击展开和资源清理。全部 16 张照片沿用原 Vue 页面，不引入示例图片。

- `main.tsx`：独立 React 挂载入口，使用 bend=3、borderRadius=0.05、scrollEase=0.05。针对实验室合照设置横向卡片（itemAspect=1.5），字体颜色沿用网站主题。
- `CircularGallery.jsx`、`CircularGallery.css`：用户提供的组件源码与样式。增加 onUnavailable 回调，在 WebGL 初始化失败时恢复原照片墙；补上鼠标操作时的焦点处理，使 Escape 和方向键能够响应。
- `CircularGallery.d.ts`：为 TypeScript 挂载入口声明所用属性，不改写用户的 JavaScript 组件。
- `concave-carousel.tsx`：原轮播源码留存，目前不再导入或打包。
- `../../static/js/app.759c0e12d52312dca5a3.js`：Vue 发布包，按路由挂载、卸载画廊，并保留照片墙及其放大弹窗作为降级显示。

运行 `npm run check:activities` 和 `npm run build:activities`。构建输出包含 `static/activities/carousel.js` 和 `carousel.css`，部署时两者均须包含，并同步更新入口资源版本号以避免旧缓存。

React 和画廊代码仅在进入 Activities 时加载，不再打包 Three.js。画廊默认不自动播放；开启系统“减少动态效果”时跳过入场和波动动画，仍可手动浏览。组件内点击照片展开完整画幅，按 Escape 或关闭按钮返回。

组件来源为用户提供的文件，不额外授予或变更原组件许可证。
