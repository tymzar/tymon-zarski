"use client";

import { useLocalStorage, useMediaQuery } from "usehooks-ts";
import { useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { UmamiIdentifier } from "./umami-identifier";
import { Footer } from "./footer";

type MainContentProps = {
  children: React.ReactNode;
};

const DynamicNavbar = dynamic(() => import("./navbar"));
const DynamicTableOfContents = dynamic(() =>
  import("./table-of-contents").then((mod) => mod.TableOfContents),
);

export function LayoutHandler({ children }: MainContentProps) {
  const matches = useMediaQuery("(min-width: 1024px)", {
    defaultValue: true,
    initializeWithValue: false,
  });
  const [isDarkMode] = useLocalStorage("usehooks-ts-dark-mode", true);

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";
    const root = document.documentElement;
    root.classList.toggle("dark", isDarkMode);
    root.classList.toggle("light", !isDarkMode);
    root.dataset.theme = theme;
    localStorage.setItem("heroui-theme", theme);
  }, [isDarkMode]);

  return (
    <>
      <Suspense fallback={null}>
        <UmamiIdentifier />
      </Suspense>
      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <aside className="hidden lg:block">
          {matches && <DynamicTableOfContents />}
        </aside>
        <div className="mx-auto w-full min-w-0 max-w-[800px] pt-7 pb-32 sm:pt-12 lg:py-20">
          {children}
          <Footer />
        </div>
      </div>
      {!matches && <DynamicNavbar />}
    </>
  );
}
