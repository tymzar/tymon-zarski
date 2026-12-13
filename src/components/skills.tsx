"use client";

import { DATA } from "@/data/resume";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const groups = Object.entries(DATA.skillGroups);
const IconCloud = dynamic(
  () => import("./magicui/icon-cloud").then((mod) => mod.IconCloud),
  { ssr: false },
);

export function Skills() {
  const container = useRef<HTMLDivElement>(null);
  const [showCloud, setShowCloud] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = hovered ?? focused ?? selected;

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowCloud(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle(index: number) {
    setSelected((current) => (current === index ? null : index));
  }

  return (
    <div
      className="grid items-center gap-6 sm:grid-cols-2"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setSelected(null);
          setHovered(null);
          setFocused(null);
        }
      }}
    >
      <div ref={container} className="mx-auto aspect-square w-full max-w-sm">
        {showCloud && <IconCloud active={active} onSelect={toggle} />}
      </div>
      <div className="space-y-1">
        {groups.map(([group, skills], index) => (
          <button
            type="button"
            key={group}
            aria-pressed={selected === index}
            data-active={active === index}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(index);
            }}
            onPointerLeave={() => setHovered(null)}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible"))
                setFocused(index);
            }}
            onBlur={() => setFocused(null)}
            onClick={() => toggle(index)}
            className="block w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-[15px] motion-safe:transition-colors data-[active=true]:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-focus"
          >
            <span className="block font-semibold">{group}</span>
            <span className="mt-1 block leading-relaxed text-muted">
              {skills.join(", ")}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
