"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  href?: string;
  ctaLabel?: string;
}

interface ImageLightboxModalProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 3.5;
const ZOOM_STEP = 0.5;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getTouchDistance(touches: React.TouchList): number {
  if (touches.length < 2) return 0;
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

export default function ImageLightboxModal({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxModalProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const currentItem = isOpen ? images[activeIndex] : null;

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const pinchStartRef = useRef<{
    distance: number;
    initialScale: number;
  } | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const resetTransform = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  useEffect(() => {
    resetTransform();
  }, [activeIndex, isOpen, resetTransform]);

  const constrainOffset = useCallback(
    (nextX: number, nextY: number, targetScale: number) => {
      if (targetScale <= 1) {
        return { x: 0, y: 0 };
      }
      const rect = stageRef.current?.getBoundingClientRect();
      const maxX = rect ? (rect.width * (targetScale - 1)) / 2 : 360;
      const maxY = rect ? (rect.height * (targetScale - 1)) / 2 : 280;
      return {
        x: clamp(nextX, -maxX, maxX),
        y: clamp(nextY, -maxY, maxY),
      };
    },
    []
  );

  const applyScale = useCallback(
    (nextScale: number) => {
      const clamped = Number(clamp(nextScale, MIN_SCALE, MAX_SCALE).toFixed(2));
      setScale(clamped);
      setOffset((prev) => constrainOffset(prev.x, prev.y, clamped));
    },
    [constrainOffset]
  );

  const handlePrev = useCallback(() => {
    if (!isOpen || images.length <= 1) return;
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [isOpen, images.length, activeIndex, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (!isOpen || images.length <= 1) return;
    onChangeIndex((activeIndex + 1) % images.length);
  }, [isOpen, images.length, activeIndex, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        applyScale(scale + ZOOM_STEP);
      } else if (e.key === "-") {
        e.preventDefault();
        applyScale(scale - ZOOM_STEP);
      } else if (e.key === "0") {
        e.preventDefault();
        resetTransform();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext, applyScale, scale, resetTransform]);

  if (!isOpen || !currentItem) {
    return null;
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyScale(scale + delta);
  };

  const handleDoubleClick = () => {
    if (scale > 1.05) {
      resetTransform();
    } else {
      applyScale(2.2);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (scale <= 1) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    setOffset(
      constrainOffset(
        dragStartRef.current.originX + dx,
        dragStartRef.current.originY + dy,
        scale
      )
    );
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        distance: getTouchDistance(e.touches),
        initialScale: scale,
      };
      dragStartRef.current = null;
      swipeStartRef.current = null;
      return;
    }

    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        handleDoubleClick();
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      const touch = e.touches[0];
      if (scale > 1) {
        dragStartRef.current = {
          clientX: touch.clientX,
          clientY: touch.clientY,
          originX: offset.x,
          originY: offset.y,
        };
      } else {
        swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = getTouchDistance(e.touches);
      if (pinchStartRef.current.distance > 0) {
        const ratio = dist / pinchStartRef.current.distance;
        applyScale(pinchStartRef.current.initialScale * ratio);
      }
      return;
    }

    if (e.touches.length === 1 && scale > 1 && dragStartRef.current) {
      const touch = e.touches[0];
      const dx = touch.clientX - dragStartRef.current.clientX;
      const dy = touch.clientY - dragStartRef.current.clientY;
      setOffset(
        constrainOffset(
          dragStartRef.current.originX + dx,
          dragStartRef.current.originY + dy,
          scale
        )
      );
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStartRef.current = null;
    }
    if (e.touches.length === 0) {
      if (scale <= 1 && swipeStartRef.current && e.changedTouches[0]) {
        const dx = e.changedTouches[0].clientX - swipeStartRef.current.x;
        const dy = e.changedTouches[0].clientY - swipeStartRef.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx > 0) handlePrev();
          else handleNext();
        }
      }
      dragStartRef.current = null;
      swipeStartRef.current = null;
      setIsDragging(false);
    }
  };

  const zoomPercent = Math.round(scale * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${currentItem.title} — image viewer`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0c1d14]/95 backdrop-blur-md text-[#FFFCF5]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Control Toolbar */}
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0c1d14]/80">
        <div className="min-w-0 flex items-center gap-3">
          {images.length > 1 && (
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium tracking-wider text-[#FFFCF5]/90">
              {activeIndex + 1} / {images.length}
            </span>
          )}
          <div className="min-w-0">
            <p className="font-serif text-base sm:text-lg text-[#FFFCF5] truncate">
              {currentItem.title}
            </p>
            {currentItem.subtitle && (
              <p className="text-[11px] uppercase tracking-wider text-[#E9E0D2]/80 truncate">
                {currentItem.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Zoom + Close Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => applyScale(scale - ZOOM_STEP)}
            disabled={scale <= MIN_SCALE}
            aria-label="Zoom out"
            title="Zoom out (-)"
            className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={resetTransform}
            aria-label={`Current zoom ${zoomPercent}%. Click to reset zoom`}
            title="Reset zoom (0)"
            className="min-w-[54px] px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-medium tabular-nums transition-colors"
          >
            {zoomPercent}%
          </button>

          <button
            type="button"
            onClick={() => applyScale(scale + ZOOM_STEP)}
            disabled={scale >= MAX_SCALE}
            aria-label="Zoom in"
            title="Zoom in (+)"
            className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {scale > 1 && (
            <button
              type="button"
              onClick={resetTransform}
              aria-label="Reset image position and zoom"
              title="Reset view"
              className="hidden sm:inline-flex p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <div className="w-[1px] h-5 bg-white/15 mx-0.5 sm:mx-1" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image popup"
            title="Close (Esc)"
            className="inline-flex items-center justify-center p-2 rounded-full bg-[#FFFCF5] text-[#183D2B] hover:bg-[#E9E0D2] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Zoomable Stage */}
      <div
        ref={stageRef}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget && scale <= 1) {
            onClose();
          }
        }}
        className={`relative flex-1 flex items-center justify-center overflow-hidden touch-none select-none px-4 sm:px-14 py-4 ${
          scale > 1
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-zoom-in"
        }`}
      >
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              title="Previous (Left arrow)"
              className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#0c1d14]/75 border border-white/15 hover:bg-[#183D2B] text-[#FFFCF5] transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              title="Next (Right arrow)"
              className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#0c1d14]/75 border border-white/15 hover:bg-[#183D2B] text-[#FFFCF5] transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div
          className="relative flex items-center justify-center max-w-full max-h-full will-change-transform"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: isDragging ? "none" : "transform 160ms ease-out",
          }}
        >
          {/* Native img renders full-resolution asset smoothly during 3.5x zoom/pan */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            draggable={false}
            onClick={(e) => {
              e.stopPropagation();
              if (scale <= 1) {
                applyScale(2);
              }
            }}
            className="max-w-[92vw] max-h-[68vh] sm:max-h-[72vh] w-auto h-auto rounded-lg object-contain shadow-[0_24px_70px_rgba(0,0,0,0.55)] bg-black/20"
          />
        </div>
      </div>

      {/* Bottom Details & Related Action Bar */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0c1d14]/90 px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {currentItem.badge && (
                <span className="px-2 py-0.5 rounded-full bg-[#8B5E35]/30 border border-[#8B5E35]/50 text-[10px] uppercase tracking-wider font-semibold text-[#E9E0D2]">
                  {currentItem.badge}
                </span>
              )}
              <span className="text-[11px] text-[#E9E0D2]/70">
                Scroll, pinch, or double-tap image to zoom &bull; Drag to pan
              </span>
            </div>
            {currentItem.description && (
              <p className="text-xs sm:text-sm text-[#FFFCF5]/85 font-light leading-relaxed line-clamp-2">
                {currentItem.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-1.5 mr-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {currentItem.href && (
              <Link
                href={currentItem.href}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFFCF5] hover:bg-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                <span>{currentItem.ctaLabel || "Explore Destination"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
