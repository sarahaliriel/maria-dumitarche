import { ArticleLibrary } from "../../components/article-library";
import { Button, PageHero, Photo } from "../../components/editorial";
import { pageMetadata } from "../../content/seo";
import { articles } from "../../content/site";

export const metadata = pageMetadata(
  "Conteúdos",
  "Explore artigos sobre preparação profissional, viagens e planejamento migratório.",
  "/conteudos",
);

export default function Content() {
  const featured = articles[0];
  return (
    <>
      <PageHero
        label="CONTEÚDOS"
        title="Informação para quem deseja ir mais longe."
        text="Guias introdutórios sobre trabalho, viagens e planejamento de mudança."
      />
      <section className="section">
        <div className="shell">
          <div className="split">
            <div className="article-image">
              <Photo src={featured.image} alt={featured.alt} />
            </div>
            <div>
              <span className="eyebrow">EM DESTAQUE</span>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <div className="interior-actions">
                <Button href={"/conteudos/" + featured.slug}>
                  Leia o artigo
                </Button>
              </div>
            </div>
          </div>
          <div className="interior-actions">
            <ArticleLibrary />
          </div>
        </div>
      </section>
    </>
  );
}
