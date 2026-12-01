import { Button, PageHero } from "../../components/editorial";
import { pageMetadata } from "../../content/seo";

export const metadata = {
  ...pageMetadata(
    "Termos de uso",
    "Informações provisórias sobre os termos de uso do site do GT.",
    "/termos",
  ),
  robots: { index: false, follow: true },
};

export default function Terms() {
  return (
    <>
      <PageHero
        label="TERMOS DE USO"
        title="Termos de uso"
        text="Documento em preparação e sujeito à validação antes da publicação definitiva."
      />
      <section className="section">
        <div className="shell prose-block">
          <p>
            Os artigos apresentam informações introdutórias. Para consultar
            requisitos aplicáveis à sua situação, procure os canais oficiais do
            destino.
          </p>
          <Button href="/contato">Canais de contato</Button>
        </div>
      </section>
    </>
  );
}
