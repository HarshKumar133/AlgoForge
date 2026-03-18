"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type SplitPaneProps = {
  storageKey: string;
  left: ReactNode;
  right: ReactNode;
  className?: string;
  defaultLeftPercent?: number;
  minLeftPercent?: number;
  maxLeftPercent?: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function SplitPane({
  storageKey,
  left,
  right,
  className,
  defaultLeftPercent = 60,
  minLeftPercent = 38,
  maxLeftPercent = 72
}: SplitPaneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [leftPercent, setLeftPercent] = useState<number>(defaultLeftPercent);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        return;
      }
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        setLeftPercent(clamp(parsed, minLeftPercent, maxLeftPercent));
      }
    } catch {
      // Ignore localStorage failures and keep default.
    }
  }, [defaultLeftPercent, maxLeftPercent, minLeftPercent, storageKey]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.setItem(storageKey, leftPercent.toFixed(2));
    } catch {
      // Ignore localStorage failures.
    }
  }, [leftPercent, storageKey]);

  const updateFromClientX = (clientX: number) => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }

    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setLeftPercent(clamp(nextPercent, minLeftPercent, maxLeftPercent));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") {
      return;
    }

    if (window.innerWidth < 1024) {
      return;
    }

    event.preventDefault();
    document.body.classList.add("editor-split-dragging");

    const onPointerMove = (moveEvent: PointerEvent) => {
      updateFromClientX(moveEvent.clientX);
    };

    const onPointerUp = () => {
      document.body.classList.remove("editor-split-dragging");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setLeftPercent((current) => clamp(current - 2, minLeftPercent, maxLeftPercent));
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      setLeftPercent((current) => clamp(current + 2, minLeftPercent, maxLeftPercent));
    }
  };

  const style = useMemo(
    () =>
      ({
        "--split-left": `${leftPercent.toFixed(2)}%`
      } as CSSProperties),
    [leftPercent]
  );

  return (
    <div ref={containerRef} className={`editor-split ${className || ""}`} style={style}>
      <div className="editor-split-left">{left}</div>
      <div
        role="separator"
        aria-label="Resize editor panels"
        aria-orientation="vertical"
        aria-valuemin={minLeftPercent}
        aria-valuemax={maxLeftPercent}
        aria-valuenow={Math.round(leftPercent)}
        tabIndex={0}
        className="editor-split-divider"
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
      />
      <div className="editor-split-right">{right}</div>
    </div>
  );
}
