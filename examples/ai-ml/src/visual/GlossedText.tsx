import type { ReactNode } from "react";
import { Gloss } from "@forgefront/ui-components";
import { GLOSS_MATCH, glossCopy, type GlossId } from "./glossary";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function GlossedText({
  text,
  locale,
}: {
  text: string;
  locale: "en" | "es";
}) {
  const terms = GLOSS_MATCH.flatMap((entry) =>
    entry[locale].map((term) => ({ id: entry.id, term })),
  ).sort((a, b) => b.term.length - a.term.length);

  const pattern = new RegExp(
    `(${terms.map((t) => escapeRegExp(t.term)).join("|")})`,
    "gi",
  );

  const paragraphs = text.split(/\n\n+/);
  const used = new Set<string>();
  return (
    <div className="glossed-copy">
      {paragraphs.map((para, i) => (
        <p key={i} className="block">
          {wrapParagraph(para, terms, locale, pattern, used)}
        </p>
      ))}
    </div>
  );
}

function wrapParagraph(
  para: string,
  terms: { id: GlossId; term: string }[],
  locale: "en" | "es",
  pattern: RegExp,
  used: Set<string>,
): ReactNode[] {
  const parts = para.split(pattern);
  return parts.map((part, index) => {
    const hit = terms.find((t) => t.term.toLowerCase() === part.toLowerCase());
    if (!hit) return part;
    if (used.has(hit.id)) return part;
    used.add(hit.id);
    const copy = glossCopy(hit.id, locale);
    return (
      <Gloss
        key={`${hit.id}-${index}`}
        id={hit.id}
        term={copy.term}
        what={copy.what}
        why={copy.why}
        fail={copy.fail}
      >
        {part}
      </Gloss>
    );
  });
}
