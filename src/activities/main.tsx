import { createRoot } from "react-dom/client";
import CircularGallery from "./CircularGallery";

/**
 * 在 Vue 提供的独立容器内展示既有照片，放大与关闭由 CircularGallery 管理。
 * onUnavailable 在 WebGL 不可用时恢复 Vue 照片墙；离开路由时卸载并释放资源。
 */
export function mount(host: HTMLElement, photos: string[], onUnavailable: () => void) {
  const root = createRoot(host);
  const items = photos.map((image, index) => ({ image, alt: `Lab activity photo ${index + 1}` }));
  const textColor = getComputedStyle(host).getPropertyValue("--xylab-blue-dark").trim() || "#315d75";
  root.render(
    <CircularGallery
      items={items}
      bend={3}
      textColor={textColor}
      borderRadius={0.05}
      scrollEase={0.05}
      itemAspect={1.5}
      itemSize={0.85}
      showTitles={false}
      font="bold 30px Lato"
      dpr={1.5}
      aria-label={`Lab activities: ${items.length} photos. Drag, scroll or use arrow keys to browse. Click or press Enter to enlarge. Escape closes the photo.`}
      onUnavailable={() => queueMicrotask(onUnavailable)}
    />,
  );
  return { unmount: () => root.unmount() };
}
