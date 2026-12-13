"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Faq = { question: string; answer: string; steps: string[] };

export function FaqList({ items }: { items: Faq[] }) {
  const [search, setSearch] = useState("");
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter((item) =>
    words.every((word) => `${item.question} ${item.answer}`.toLowerCase().includes(word)),
  );

  return (
    <div>
      <Label htmlFor="faq-search">Search the help</Label>
      <div className="relative mt-2">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          id="faq-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Try: room, password, route"
          className="pl-10"
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {found.length
          ? `${found.length} ${found.length === 1 ? "answer" : "answers"}`
          : `Nothing found for "${search.trim()}". Try one shorter word, or ask us below.`}
      </p>
      <Accordion type="single" collapsible className="mt-4 w-full">
        {found.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.steps.length > 1 ? (
                <ol className="list-decimal space-y-1.5 pl-5">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              ) : (
                item.answer
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
