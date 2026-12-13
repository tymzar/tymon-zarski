import { useEffect, useState } from "react";

export function useIntersectionObserver(pathname: string): [string] {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('h2[id^="tc-"]'),
    );
    const update = () => {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      // Several anchors can share the same maximum scroll position.
      const target = headings.find((heading) => "#" + heading.id === location.hash);
      const current = atEnd
        ? target && target.getBoundingClientRect().top >= 0
          ? target
          : headings.at(-1)
        : headings
            .filter(
              (heading) =>
                heading.getBoundingClientRect().top <=
                window.innerHeight * 0.25,
            )
            .at(-1);
      setActiveId(current?.id ?? headings[0]?.id ?? "");
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.75)}px 0px`,
    });
    headings.forEach((heading) => observer.observe(heading));
    // The last sections may be too short to reach the top of the viewport.
    window.addEventListener("scrollend", update);
    window.addEventListener("hashchange", update);
    const frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scrollend", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname]);

  return [activeId];
}
