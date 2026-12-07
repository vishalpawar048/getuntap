import type { PostBlock } from "../lib/content";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="prose-untap mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--foreground)]">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "p":
  return (
    <p
      key={i}
      className="text-[var(--foreground)]/80"
      dangerouslySetInnerHTML={{ __html: block.text }}
    />
  );
          case "h2": {
            const id = block.id ?? slugify(block.text);
            return (
              <h2
                key={i}
                id={id}
                className="mt-12 scroll-mt-28 text-3xl font-bold tracking-tight"
              >
                {block.text}
              </h2>
            );
          }
          case "h3": {
            const id = block.id ?? slugify(block.text);
            return (
              <h3
                key={i}
                id={id}
                className="mt-8 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {block.text}
              </h3>
            );
          }
          case "ul":
            return (
              <ul
                key={i}
                className="list-disc space-y-2 pl-6 text-[var(--foreground)]/80 marker:text-[var(--accent)]"
              >
                {block.items.map((item, j) => (
                 <li
  key={j}
  dangerouslySetInnerHTML={{ __html: item }}
/>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol
                key={i}
                className="list-decimal space-y-2 pl-6 text-[var(--foreground)]/80 marker:text-[var(--accent)] marker:font-semibold"
              >
                {block.items.map((item, j) => (
                  <li
          key={j}
          dangerouslySetInnerHTML={{ __html: item }}
        />
                ))}
              </ol>
            );
            case "table":
  return (
    <div
      key={i}
      className="my-8 overflow-x-auto rounded-2xl border border-[var(--border)]"
    >
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-[var(--card)]">
          <tr>
            {block.headers.map((header, j) => (
              <th
                key={j}
                scope="col"
                className="border-b border-[var(--border)] px-5 py-4 font-semibold text-[var(--foreground)]"
              >
                {header || <span className="sr-only">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {block.rows.map((row, j) => (
            <tr
              key={j}
              className="transition-colors hover:bg-[var(--card)]/60"
            >
              {row.map((cell, k) => (
                <td
                  key={k}
                  className={`px-5 py-4 align-top leading-relaxed ${
                    k === 0
                      ? "font-semibold text-[var(--foreground)]"
                      : "text-[var(--foreground)]/75"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
          case "quote":
            return (
              <blockquote
                key={i}
                className="rounded-2xl border-l-4 border-[var(--accent)] bg-[var(--card)] p-6 text-xl italic leading-relaxed text-[var(--foreground)]/85"
              >
                <p>&ldquo;{block.text}&rdquo;</p>
                {block.cite ? (
                  <footer className="mt-3 text-base not-italic text-[var(--muted)]">
                    — {block.cite}
                  </footer>
                ) : null}
              </blockquote>
            );
          case "stat":
            return (
              <div
                key={i}
                className="flex flex-col items-start gap-1 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
              >
                <span className="text-4xl font-bold text-[var(--accent)]">
                  {block.value}
                </span>
                <span className="text-base text-[var(--muted)]">
                  {block.label}
                </span>
                {block.source ? (
                  <span className="mt-1 text-xs text-[var(--muted)]">
                    Source: {block.source}
                  </span>
                ) : null}
              </div>
            );
          case "callout":
            return (
              <aside
                key={i}
                className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {block.title}
                </p>
                <p className="mt-2 text-[var(--foreground)]/85">{block.text}</p>
              </aside>
            );
        }
      })}
    </div>
  );
}
