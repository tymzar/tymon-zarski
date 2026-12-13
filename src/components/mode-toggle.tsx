"use client";

import { Button, Tooltip } from "@heroui/react";
import { Moon, Sun } from "lucide-react";
import { useLocalStorage } from "usehooks-ts";

export function ModeToggle() {
  const [, setDarkMode] = useLocalStorage("usehooks-ts-dark-mode", true);

  return (
    <Tooltip>
      <Button
        variant="ghost"
        type="button"
        aria-label="Toggle color theme"
        isIconOnly
        onPress={() => setDarkMode((previous) => !previous)}
      >
        <Sun className="hidden size-5 dark:block" />
        <Moon className="size-5 dark:hidden" />
      </Button>
      <Tooltip.Content>Toggle color theme</Tooltip.Content>
    </Tooltip>
  );
}
