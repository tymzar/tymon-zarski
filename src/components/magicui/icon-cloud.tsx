"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { DATA } from "@/data/resume";
import { renderSimpleIcon, type SimpleIcon } from "react-icon-cloud";
import logos from "@/data/skill-icons.json";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function useDocumentTheme() {
  return useSyncExternalStore(
    subscribeToTheme,
    () =>
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    () => "light",
  );
}

const renderCustomIcon = (
  icon: SimpleIcon,
  theme: string,
  select: () => void,
) => {
  const bgHex = theme === "light" ? "#f3f2ef" : "#080510";
  const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff";
  const minContrastRatio = 3;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: "#tc-skills",
      target: undefined,
      rel: undefined,
      tabIndex: -1,
      onClick: (e) => {
        e.preventDefault();
        select();
      },
    },
  });
};

// Simple Icons (CC0) 16.41.0, with AWS and Playwright from 12.0.0.
// Use local symbols for skills without a matching mark in that collection.
const icons = {
  ...logos,
  SQL: {
    hex: "3084D1",
    path: "M2 5a10 4 0 1 0 20 0 10 4 0 1 0-20 0M2 8.5q10 5 20 0V12c0 5-20 5-20 0ZM2 15q10 5 20 0v4c0 5-20 5-20 0Z",
  },
  SGLang: {
    hex: "E87832",
    path: "M1 2h22v9H1ZM4 5v3h3V5Zm6 0v3h10V5ZM1 13h22v9H1Zm3 3v3h3v-3Zm6 0v3h10v-3Z",
  },
  RAG: {
    hex: "8B60DC",
    path: "M2 1h16v7h-2V3H4v17h6v2H2ZM6 5h8v2H6Zm0 4h5v2H6Zm10 1a5 5 0 1 0 2.5 9.33L22 23l1.5-1.5-3.6-3.5A5 5 0 0 0 16 10Zm0 2a3 3 0 1 1 0 6 3 3 0 1 1 0-6",
  },
  LiteLLM: {
    hex: "16A394",
    path: "M14 1 3 14h8l-2 9 12-14h-8Z",
  },
  pgvector: {
    hex: "477CB9",
    path: "M2 2h2v15L17 4h-6V2h10v10h-2V6L6 19h16v2H2Z",
  },
};

// Interleave categories along a Fibonacci sphere so neighboring icons are unrelated.
const groups = Object.values(DATA.skillGroups);
const sector = (2 * Math.PI) / groups.length;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const skills = groups.flatMap((items, group) =>
  items.map((title, index) => {
    const row = Math.floor(index / 3);
    const columns = Math.min(3, items.length - row * 3);
    return {
      title,
      group,
      index,
      column: (index % 3) - (columns - 1) / 2,
      row: row - (Math.ceil(items.length / 3) - 1) / 2,
    };
  }),
);
const points = skills
  .sort((a, b) => a.index - b.index || a.group - b.group)
  .map((skill, i) => {
    const y = 1 - (2 * i + 1) / skills.length;
    return {
      ...skill,
      longitude: i * goldenAngle,
      radius: Math.sqrt(1 - y * y),
      y,
    };
  })
  .sort((a, b) => a.group - b.group || a.index - b.index);

interface Props {
  active: number | null;
  onSelect: (index: number) => void;
}

export function IconCloud({ active, onSelect }: Props) {
  const theme = useDocumentTheme();
  const globe = useRef<HTMLDivElement>(null);
  const angle = useRef(0.35);
  const alignment = useRef(groups.map(() => 0));

  useEffect(() => {
    const element = globe.current;
    if (!element) return;

    const nodes = Array.from(element.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let lastTime = 0;

    function draw(time: number) {
      const seconds = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      const animate = !reduced.matches;
      const ease = animate ? 1 - Math.exp(-seconds * 9) : 1;
      let moving = false;
      if (active === null) {
        moving = animate;
        if (animate) angle.current += seconds * 0.25;
      } else {
        const delta = active * sector - angle.current;
        const distance = Math.atan2(Math.sin(delta), Math.cos(delta));
        moving = animate && Math.abs(distance) > 0.002;
        angle.current += distance * (moving ? ease : 1);
      }

      // Keep each group's progress so rapid changes reverse from the current pose.
      const weights = alignment.current;
      groups.forEach((_, group) => {
        const target = active === group ? 1 : 0;
        const remaining = target - weights[group];
        if (animate && Math.abs(remaining) > 0.001) {
          weights[group] += remaining * ease;
          moving = true;
        } else {
          weights[group] = target;
        }
      });

      const tilt = 0.46 + 0.18 * Math.sin(angle.current);
      const cos = Math.cos(tilt);
      const sin = Math.sin(tilt);
      points.forEach(({ longitude, radius, y, group, column, row }, index) => {
        const theta = longitude - angle.current;
        const x = radius * Math.sin(theta);
        const depth = radius * Math.cos(theta);
        const z = depth * cos + y * sin;
        const height = y * cos - depth * sin;
        const perspective = 1 / (1 - z * 0.28);
        const align = weights[group];
        const free = (1 - align) * perspective;
        // Distances are percentages of the icon wrapper, which is 14% of the globe.
        const left = x * free * 290 + column * align * 175;
        const top = height * free * 290 + row * align * 175;
        const scale = (0.76 + z * 0.18) * free + 1.28 * align;
        const style = nodes[index].style;
        style.transform = `translate(-50%, -50%) translate(${left}%, ${top}%) scale(${scale})`;
        style.zIndex = String(Math.round(100 + z * 100 + align * 220));
        style.setProperty("--depth", String(0.72 + z * 0.28));
      });
      if (visible && moving) frame = requestAnimationFrame(draw);
    }

    function restart() {
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(element);
    reduced.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", restart);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  return (
    <div ref={globe} aria-hidden="true" className="relative isolate size-full">
      {points.map(({ title, group }) => (
        <div
          key={title}
          data-skill={title}
          className="absolute top-1/2 left-1/2 grid aspect-square w-[14%] place-items-center rounded-full motion-safe:transition-[opacity,background-color,box-shadow] motion-safe:duration-300 [&_a]:w-[65%] [&_img]:h-auto [&_img]:w-full"
          style={{
            opacity:
              active === null ? "var(--depth, 0)" : active === group ? 1 : 0.14,
            backgroundColor: active === group ? "var(--surface)" : undefined,
            boxShadow:
              active === group
                ? "0 0 0 1px var(--border), 0 4px 14px #0001"
                : undefined,
          }}
        >
          {renderCustomIcon(
            { ...icons[title], title, slug: title },
            theme,
            () => onSelect(group),
          )}
        </div>
      ))}
    </div>
  );
}
