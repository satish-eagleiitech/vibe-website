"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { formatInr } from "@/lib/format";
import type { ShowPriceTier } from "@/lib/data/booking";

type ShowtimeSlotProps = {
  label: string;
  format: string;
  tone: string;
  tiers: ShowPriceTier[];
  onBook: () => void;
};

type TooltipAlign = "start" | "center" | "end";
type TooltipPlace = "below" | "above";

const VIEWPORT_PAD = 12;
const GAP = 10;

function tierStatusClass(status: ShowPriceTier["status"]) {
  if (status === "AVAILABLE") return "text-emerald-500";
  if (status === "FILLING FAST") return "text-amber-500";
  if (status === "SOLD OUT") return "text-text-muted";
  return "text-rose-500";
}

export function ShowtimeSlot({
  label,
  format,
  tone,
  tiers,
  onBook,
}: ShowtimeSlotProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<TooltipPlace>("below");
  const [tipStyle, setTipStyle] = useState<{ left: number; top: number }>({
    left: 0,
    top: 0,
  });

  const updatePosition = useCallback(() => {
    const root = rootRef.current;
    const tooltip = tooltipRef.current;
    if (!root || !tooltip) return;

    const wrap = root.getBoundingClientRect();
    const tipW = tooltip.offsetWidth;
    const tipH = tooltip.offsetHeight;
    const centerX = wrap.left + wrap.width / 2;

    let nextAlign: TooltipAlign = "center";
    if (centerX - tipW / 2 < VIEWPORT_PAD) {
      nextAlign = "start";
    } else if (centerX + tipW / 2 > window.innerWidth - VIEWPORT_PAD) {
      nextAlign = "end";
    }
    let left =
      nextAlign === "start"
        ? wrap.left
        : nextAlign === "end"
          ? wrap.right - tipW
          : centerX - tipW / 2;
    left = Math.min(
      Math.max(left, VIEWPORT_PAD),
      window.innerWidth - tipW - VIEWPORT_PAD,
    );

    const belowTop = wrap.bottom + GAP;
    const aboveTop = wrap.top - tipH - GAP;
    const nextPlace: TooltipPlace =
      belowTop + tipH > window.innerHeight - VIEWPORT_PAD
        ? "above"
        : "below";
    setPlace(nextPlace);

    let top = nextPlace === "below" ? belowTop : aboveTop;
    top = Math.max(top, VIEWPORT_PAD);
    setTipStyle({ left, top });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  const root = rootRef.current;
  const wrap = open && root ? root.getBoundingClientRect() : null;
  const tipW = tooltipRef.current?.offsetWidth ?? 0;
  const arrowLeft =
    wrap && tipW
      ? Math.min(Math.max(wrap.left + wrap.width / 2 - tipStyle.left, 16), tipW - 16)
      : tipW / 2;
  const arrowEdge =
    place === "below"
      ? "-top-[5px] border-t border-l"
      : "-bottom-[5px] border-b border-r";

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={onBook}
        className={`min-w-[92px] rounded-xl border bg-bg px-3 py-2.5 text-center transition-transform hover:scale-[1.02] ${tone}`}
      >
        <span className="block text-[14px] font-extrabold text-text">{label}</span>
        {format ? (
          <span className="block text-[11px] font-semibold opacity-80">{format}</span>
        ) : null}
      </button>
      <div
        ref={tooltipRef}
        style={
          open
            ? { position: "fixed", left: tipStyle.left, top: tipStyle.top }
            : undefined
        }
        className={`pointer-events-none z-[100] w-max ${open ? "block" : "hidden"}`}
      >
        <div className="relative rounded-xl border border-border bg-surface px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
          <div className="flex items-start justify-center gap-6 whitespace-nowrap">
            {tiers.map((tier) => (
              <div key={tier.name} className="min-w-[4.75rem] text-center">
                <p className="text-[10px] font-bold leading-tight tracking-[0.04em] text-text uppercase">
                  {tier.name}
                </p>
                <p className="mt-1.5 text-[15px] font-extrabold leading-none text-text">
                  {formatInr(tier.price)}
                </p>
                <p
                  className={`mt-1 text-[10px] font-bold tracking-wide uppercase ${tierStatusClass(tier.status)}`}
                >
                  {tier.status}
                </p>
              </div>
            ))}
          </div>
          <span
            className={`absolute ${arrowEdge} size-2.5 -translate-x-1/2 rotate-45 border-border bg-surface`}
            style={{ left: arrowLeft }}
          />
        </div>
      </div>
    </div>
  );
}