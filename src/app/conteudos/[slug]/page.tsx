import { notFound } from "next/navigation";
import { Button, PageHero } from "../../../components/editorial";
import { pageMetadata } from "../../../content/seo";
import { articles } from "../../../content/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article
    ? pageMetadata(
        article.title,
        article.summary,
        "/conteudos/" + slug,
        article.image,
      )
    : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <article>
      <PageHero
        label={article.category}
        title={article.title}
        text={article.summary}
        image={{ src: article.image, alt: article.alt }}
      />
      <div className="section">
        <div className="shell prose-block">
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
          <Button href="/conteudos">Explore mais conteúdos</Button>
        </div>
      </div>
    </article>
  );
}
