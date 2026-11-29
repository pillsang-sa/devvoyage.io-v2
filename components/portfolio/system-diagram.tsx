export type DiagramNode = {
  name: string;
  detail?: string;
  /* Set in a monospace face: a file, a function, a config key. Prose stays in
     the sans face, because Geist Mono has no Hangul and spaces it oddly. */
  code?: boolean;
  /* The part the surrounding story is about. */
  focus?: boolean;
};

export type DiagramTier = {
  /* Where these parts run: a process, a thread, a service. */
  label: string;
  nodes: DiagramNode[];
  /* What crosses from this tier into the next one. Left out on the last tier,
     and on a tier whose next one is not downstream of it. */
  link?: string;
  /* A tier that sits beside the flow rather than in it. */
  aside?: boolean;
};

/* Text between backticks is code: a file, a call, a header. */
function Inline({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.95em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

/**
 * A system drawn as a stack of boundaries, top to bottom, with what crosses
 * each gap written on the connector. Built from HTML rather than SVG so the
 * nodes reflow at phone width instead of shrinking their text, and so every
 * color comes from the theme tokens.
 */
export function SystemDiagram({
  title,
  tiers,
}: {
  title: string;
  tiers: DiagramTier[];
}) {
  return (
    <figure aria-label={title} className="mt-3">
      <ol className="space-y-0">
        {tiers.map((tier, index) => (
          <li key={tier.label}>
            {index > 0 && !tiers[index - 1].link ? (
              <div aria-hidden="true" className="h-4" />
            ) : null}
            <section
              aria-label={tier.label.replaceAll("`", "")}
              className={`rounded-[3px] border p-3 sm:p-4 ${
                tier.aside ? "border-dashed border-border" : "border-border"
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  tier.aside ? "text-muted" : "text-foreground"
                }`}
              >
                <Inline text={tier.label} />
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {tier.nodes.map((node) => (
                  <li
                    key={node.name}
                    className={`min-w-0 flex-[1_1_9rem] rounded-[3px] border bg-subtle/60 px-3 py-2 ${
                      node.focus ? "border-foreground" : "border-transparent"
                    }`}
                  >
                    <span
                      className={`block leading-snug text-foreground ${
                        node.code ? "font-mono text-[13px]" : "text-sm"
                      } ${node.focus ? "font-semibold" : "font-medium"}`}
                    >
                      <Inline text={node.name} />
                      {node.focus ? (
                        <span className="sr-only"> (핵심)</span>
                      ) : null}
                    </span>
                    {node.detail ? (
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        <Inline text={node.detail} />
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
            {tier.link ? (
              <div className="flex items-stretch gap-3 ps-5 sm:ps-6">
                <span
                  aria-hidden="true"
                  className="flex w-2 shrink-0 flex-col items-center text-muted"
                >
                  <span className="w-px flex-1 bg-current" />
                  <svg viewBox="0 0 8 5" className="h-[5px] w-2 fill-current">
                    <path d="M0 0h8L4 5z" />
                  </svg>
                </span>
                <p className="py-2.5 text-xs leading-relaxed text-muted">
                  <span className="sr-only">다음 단계로: </span>
                  <Inline text={tier.link} />
                </p>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
