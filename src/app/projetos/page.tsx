import { Button, PageHero, ProjectCards } from "../../components/editorial";
import { Impact } from "../../components/impact";
import { pageMetadata } from "../../content/seo";

export const metadata = pageMetadata(
  "Projetos",
  "Conheça o GT Águias de Cristo, o Projeto Rota Espanha e o Método G3.",
  "/projetos",
);

export default function Projects() {
  return (
    <>
      <PageHero
        label="PROJETOS"
        title="Diferentes caminhos. Um só propósito."
        text="Do acolhimento à preparação profissional, as iniciativas do GT ajudam pessoas a fazer escolhas com mais informação e autonomia."
      />
      <section className="section">
        <div className="shell">
          <h2>Conheça as iniciativas</h2>
          <ProjectCards />
        </div>
      </section>
      <Impact />
      <section className="section">
        <div className="shell">
          <h2>Converse com o GT.</h2>
          <div className="interior-actions">
            <Button href="/contato">Entre em contato</Button>
          </div>
        </div>
      </section>
    </>
  );
}
