import { useEffect, useRef } from 'react';

/** 이만큼 넘게 끌어야 '끌기'로 보고, 손을 뗄 때 클릭을 막습니다 */
const DRAG_SLOP = 5;

/**
 * 가로로 넘치는 줄을 PC 마우스로도 움직이게 합니다 (보고 18).
 * - 마우스로 끌면 좌우로 스크롤. 끈 뒤에는 카드 · 탭이 눌리지 않음
 * - 세로 휠은 좌우 스크롤로 바꿈. 더 갈 곳이 없으면 원래대로(홈 펼침 등) 넘김
 * 손가락 · 펜은 브라우저 기본 스크롤을 그대로 씁니다.
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startX = 0;
    let startScroll = 0;
    let pointerId: number | null = null;
    let dragged = false;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      dragged = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      if (!dragged && Math.abs(dx) > DRAG_SLOP) {
        dragged = true;
        el.setPointerCapture?.(e.pointerId);
        el.dataset.dragging = 'true';
      }
      if (dragged) el.scrollLeft = startScroll - dx;
    };
    const onPointerEnd = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
      delete el.dataset.dragging;
    };
    // 끌기 직후의 클릭은 막음 (카드 · 탭이 눌리지 않게)
    const onClick = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // 트랙패드 가로 밀기는 기본대로
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const canMove = e.deltaY > 0 ? el.scrollLeft < max - 1 : el.scrollLeft > 0;
      if (!canMove) return;
      e.preventDefault();
      e.stopPropagation();
      el.scrollBy({ left: e.deltaY });
    };

    // 사진을 끌면 브라우저가 사진 끌기를 시작해 스크롤이 끊기므로 막음
    const onDragStart = (e: DragEvent) => e.preventDefault();

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerEnd);
    el.addEventListener('pointercancel', onPointerEnd);
    el.addEventListener('click', onClick, true);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('dragstart', onDragStart);
    el.dataset.dragScroll = 'true';
    return () => {
      el.removeEventListener('dragstart', onDragStart);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerEnd);
      el.removeEventListener('pointercancel', onPointerEnd);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  return ref;
}
