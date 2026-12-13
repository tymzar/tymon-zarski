"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { Link, Tooltip } from "@heroui/react";

export default function Navbar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14"
    >
      <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)] dark:bg-background"></div>
      <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-1 bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] ">
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <Link
                href={item.href}
                aria-label={item.label}
                className="grid size-10 place-items-center rounded-full"
              >
                <item.icon className="size-4" />
              </Link>
              <Tooltip.Content>{item.label}</Tooltip.Content>
            </Tooltip>
          </DockIcon>
        ))}
        <span aria-hidden className="h-5 w-px bg-border" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <Link
                  href={social.url}
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full"
                >
                  <social.icon className="size-4" />
                </Link>
                <Tooltip.Content>{name}</Tooltip.Content>
              </Tooltip>
            </DockIcon>
          ))}
        <span aria-hidden className="h-5 w-px bg-border" />
        <DockIcon>
          <ModeToggle />
        </DockIcon>
      </Dock>
    </nav>
  );
}
