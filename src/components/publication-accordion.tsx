"use client";

import { Accordion, AccordionItem, Chip } from "@heroui/react";
import { FileText } from "lucide-react";
import OptimizedImage from "next/image";
import Link from "next/link";

import Markdown from "react-markdown";

type PublicationAccordionProps = {
  heading?: string;
  publications: Array<Publication>;
};

export type Publication = {
  title: string;
  graphicalAbstractSrc?: string;
  authors?: string;
  date?: string;
  publisher?: string;
  abstract: string;
  href?: string;
};

export function PublicationAccordion({
  heading = "Publications",
  publications,
}: PublicationAccordionProps) {
  return (
    <div className="mt-2 space-y-2">
      <h3 className="text-sm font-medium text-muted">{heading}</h3>
      <Accordion variant="surface">
        {publications.map(
          ({
            title,
            publisher,
            graphicalAbstractSrc,
            authors,
            date,
            abstract,
            href,
          }) => (
            <AccordionItem key={title} id={title}>
              <Accordion.Heading>
                <Accordion.Trigger className="font-normal text-small">
                  <div className="flex items-center gap-3 min-w-0 text-left">
                    {publisher ? (
                      <OptimizedImage
                        className="shrink-0 rounded-lg"
                        src={publisher}
                        alt=""
                        width={50}
                        height={50}
                      />
                    ) : (
                      <span className="grid size-[50px] shrink-0 place-items-center rounded-lg bg-default text-muted">
                        <FileText size={24} aria-hidden="true" />
                      </span>
                    )}
                    {title}
                  </div>
                  <Accordion.Indicator className="shrink-0" />
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body>
                  {graphicalAbstractSrc && (
                    <OptimizedImage
                      src={graphicalAbstractSrc}
                      alt={title}
                      width={440}
                      height={211}
                      className="mx-auto mb-1 w-full"
                    />
                  )}
                  {(authors || date) && (
                    <div className="flex flex-wrap justify-between items-center">
                      {authors && <p className="text-medium">{authors}</p>}
                      {date && (
                        <Chip size="md" color="accent">
                          {date}
                        </Chip>
                      )}
                    </div>
                  )}
                  <h5 className="text-medium font-bold mt-3">Summary</h5>
                  <Markdown className="text-sm leading-relaxed">
                    {abstract}
                  </Markdown>
                  {href && (
                    <div className="flex justify-end mt-2">
                      <Link
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="text-sm font-medium underline">
                          Read more
                        </span>
                      </Link>
                    </div>
                  )}
                </Accordion.Body>
              </Accordion.Panel>
            </AccordionItem>
          ),
        )}
      </Accordion>
    </div>
  );
}
