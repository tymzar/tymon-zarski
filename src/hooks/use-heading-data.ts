import { useEffect, useState } from "react";

export type HeadingItem = {
  id: string;
  title: string;
  items?: Array<HeadingItem>;
};

function getNestedHeadings(headingElements: NodeListOf<HTMLElement>) {
  const nestedHeadings: Array<HeadingItem> = [];

  headingElements.forEach((headingElement) => {
    const { innerText, tagName, id } = headingElement;

    if (tagName === "H2" && id.startsWith("tc-")) {
      nestedHeadings.push({
        id,
        title: innerText,
        items: [],
      });
    }
  });

  return nestedHeadings;
}

export function useHeadingData(pathname: string) {
  const [nestedHeadings, setNestedHeadings] = useState<Array<HeadingItem>>([]);

  // Read rendered heading text on the next frame after navigation.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const headings = document.querySelectorAll<HTMLElement>("h2");
      setNestedHeadings(getNestedHeadings(headings));
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return { nestedHeadings };
}
