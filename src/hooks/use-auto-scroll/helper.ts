import { useEffect, useRef } from 'react';

export const DEFAULT_AUTO_SCROLL_SPEED = 32;
export const DEFAULT_EDGE_PAUSE_MS = 900;
export const DEFAULT_INTERACTION_PAUSE_MS = 2200;

const MAX_FRAME_DELTA_MS = 64;
const MANUAL_SCROLL_TOLERANCE_PX = 2;

export interface AutoScrollStepInput {
  position: number;
  maxScroll: number;
  direction: 1 | -1;
  deltaMs: number;
  pauseUntil: number;
  now: number;
  speedPxPerSec?: number;
  edgePauseMs?: number;
}

export interface AutoScrollStepResult {
  position: number;
  direction: 1 | -1;
  pauseUntil: number;
  moved: boolean;
}

/** Advances virtual float scroll position smoothly and reverses with a brief dwell at each edge. */
export function computeNextAutoScrollStep({
  position,
  maxScroll,
  direction,
  deltaMs,
  pauseUntil,
  now,
  speedPxPerSec = DEFAULT_AUTO_SCROLL_SPEED,
  edgePauseMs = DEFAULT_EDGE_PAUSE_MS,
}: AutoScrollStepInput): AutoScrollStepResult {
  if (maxScroll <= 1) {
    return { position: 0, direction: 1, pauseUntil: 0, moved: false };
  }

  const bounded = Math.min(Math.max(position, 0), maxScroll);
  if (now < pauseUntil || deltaMs <= 0) {
    return { position: bounded, direction, pauseUntil, moved: false };
  }

  const step =
    ((speedPxPerSec * Math.min(deltaMs, MAX_FRAME_DELTA_MS)) / 1000) *
    direction;
  const next = bounded + step;

  if (next >= maxScroll) {
    return {
      position: maxScroll,
      direction: -1,
      pauseUntil: now + edgePauseMs,
      moved: maxScroll !== bounded,
    };
  }

  if (next <= 0) {
    return {
      position: 0,
      direction: 1,
      pauseUntil: now + edgePauseMs,
      moved: bounded !== 0,
    };
  }

  return { position: next, direction, pauseUntil, moved: true };
}

/**
 * Smoothly auto-scrolls a horizontal strip back and forth whenever its contents overflow,
 * pausing automatically on hover, focus, or touch/wheel interaction.
 */
export function useAutoScroll<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = 0;
    let pos = el.scrollLeft;
    let lastWritten = el.scrollLeft;
    let direction: 1 | -1 = 1;
    let edgePauseUntil = 0;
    let interactionPauseUntil = 0;
    let hovering = false;
    let focusing = false;
    let disposed = false;

    const hasOverflow = () => el.scrollWidth - el.clientWidth > 1;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const tick = (now: number) => {
      rafId = 0;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 1) {
        pos = 0;
        lastWritten = 0;
        direction = 1;
        edgePauseUntil = 0;
        lastTime = 0;
        return;
      }

      if (hovering || focusing || now < interactionPauseUntil) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Yield cleanly to manual swipes or trackpad momentum scrolling.
      if (Math.abs(el.scrollLeft - lastWritten) > MANUAL_SCROLL_TOLERANCE_PX) {
        pos = el.scrollLeft;
        lastWritten = el.scrollLeft;
        interactionPauseUntil = now + DEFAULT_INTERACTION_PAUSE_MS;
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const deltaMs = lastTime ? now - lastTime : 16;
      lastTime = now;

      const step = computeNextAutoScrollStep({
        position: pos,
        maxScroll,
        direction,
        deltaMs,
        pauseUntil: edgePauseUntil,
        now,
      });

      pos = step.position;
      direction = step.direction;
      edgePauseUntil = step.pauseUntil;

      if (step.moved) {
        el.scrollLeft = pos;
        lastWritten = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncOverflowState = () => {
      if (hasOverflow()) {
        if (!rafId) {
          lastTime = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const pauseForInteraction = () => {
      interactionPauseUntil = performance.now() + DEFAULT_INTERACTION_PAUSE_MS;
      pos = el.scrollLeft;
      lastWritten = el.scrollLeft;
      lastTime = 0;
    };

    const onPointerEnter = () => {
      hovering = true;
    };
    const onPointerLeave = () => {
      hovering = false;
      pos = el.scrollLeft;
      lastWritten = el.scrollLeft;
      lastTime = 0;
    };
    const onFocusIn = () => {
      focusing = true;
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!el.contains(event.relatedTarget as Node | null)) {
        focusing = false;
        pos = el.scrollLeft;
        lastWritten = el.scrollLeft;
        lastTime = 0;
      }
    };

    el.addEventListener('pointerenter', onPointerEnter);
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    el.addEventListener('pointerdown', pauseForInteraction, { passive: true });
    el.addEventListener('touchstart', pauseForInteraction, { passive: true });
    el.addEventListener('touchend', pauseForInteraction, { passive: true });
    el.addEventListener('wheel', pauseForInteraction, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(syncOverflowState)
        : null;
    resizeObserver?.observe(el);

    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(syncOverflowState)
        : null;
    mutationObserver?.observe(el, { childList: true });

    syncOverflowState();
    void document.fonts?.ready?.then(() => {
      if (!disposed) syncOverflowState();
    });

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
      el.removeEventListener('pointerdown', pauseForInteraction);
      el.removeEventListener('touchstart', pauseForInteraction);
      el.removeEventListener('touchend', pauseForInteraction);
      el.removeEventListener('wheel', pauseForInteraction);
    };
  }, [enabled]);

  return ref;
}
