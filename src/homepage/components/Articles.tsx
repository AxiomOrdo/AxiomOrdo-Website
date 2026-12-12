import { articles, articlesSection } from "../content";
import { Container, LabelWithArrow, SectionHeading } from "./ui";

/**
 * Existing articles at their existing URLs. Each anchor is the article's own
 * title and goes straight to the page on the site that publishes it. Owner,
 * topic, author and date sit outside the anchor so the link text stays clean.
 */
export function Articles() {
  return (
    <section id="articles" aria-labelledby="articles-heading">
      <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="articles-heading">{articlesSection.heading}</SectionHeading>
          <p className="mt-5 max-w-sm text-[0.9375rem] leading-7 text-muted">{articlesSection.note}</p>
        </div>

        <div className="lg:col-span-8">
          {[
            { title: "Articles by Phillip Inzaghi", items: articles.filter(article => article.author === "Phillip Inzaghi") },
            { title: "General Information", items: articles.filter(article => article.author !== "Phillip Inzaghi") }
          ].map(group => (
          <div key={group.title} className="mb-6">
          <h3 className="mb-3 text-xl font-semibold">{group.title}</h3>
          <ul className="border-t border-edge">
            {group.items.map((article) => (
              <li key={article.href} className="border-b border-edge">
                <a
                  href={article.href}
                  className="block pb-1 pt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-ink underline decoration-edge decoration-1 underline-offset-[5px] transition-colors hover:text-blue hover:decoration-blue sm:pt-5 sm:text-lg"
                >
                  {article.title}
                </a>
                <p className="pb-4 text-sm leading-6 text-muted sm:pb-5">
                  {article.owner} · {article.topic}
                  {article.author ? ` · By ${article.author}` : null}
                  {article.published ? (
                    <>
                      {" · Published "}
                      <time dateTime={article.published.iso}>{article.published.display}</time>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
          </div>
          ))}
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href={articlesSection.all.href}
              data-group-brand="meriden"
              data-placement="articles"
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-blue underline decoration-blue/35 underline-offset-4 transition-colors hover:decoration-blue"
            >
              <span>
                <LabelWithArrow label={articlesSection.all.label} external />
              </span>
            </a>
            <a
              href={articlesSection.resources.href}
              data-placement="articles"
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-blue underline decoration-blue/35 underline-offset-4 transition-colors hover:decoration-blue"
            >
              <span>
                <LabelWithArrow label={articlesSection.resources.label} />
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
