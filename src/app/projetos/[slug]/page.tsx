import { notFound } from "next/navigation";
import { Button, PageHero } from "../../../components/editorial";
import { pageMetadata } from "../../../content/seo";
import { instagram, projects } from "../../../content/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? pageMetadata(
        project.title,
        project.text,
        "/projetos/" + slug,
        project.image,
      )
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHero
        label={project.type}
        title={project.title}
        text={project.text}
        image={{ src: project.image, alt: project.alt }}
      />
      <section className="section">
        <div className="shell split">
          <div className="prose-block">
            <h2>Para quem é</h2>
            <p>{project.audience}</p>
            <h2>Como funciona</h2>
            <p>{project.method}</p>
          </div>
          <div className="prose-block">
            <h2>Como começou</h2>
            <p>{project.history}</p>
            {slug === "rota-espanha" ? (
              <Button href={instagram}>Acompanhe no Instagram</Button>
            ) : (
              <Button href="/contato">Converse com o GT</Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
