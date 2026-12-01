import { Button, PageHero } from "../../components/editorial";
import { pageMetadata } from "../../content/seo";

export const metadata = {
  ...pageMetadata(
    "Privacidade",
    "Informações provisórias sobre a política de privacidade do GT.",
    "/privacidade",
  ),
  robots: { index: false, follow: true },
};

export default function Privacy() {
  return (
    <>
      <PageHero
        label="PRIVACIDADE"
        title="Política de privacidade"
        text="Documento em preparação e sujeito à validação antes da publicação definitiva."
      />
      <section className="section">
        <div className="shell prose-block">
          <p>
            Esta versão do site direciona o contato ao Instagram oficial. Para
            dúvidas sobre privacidade ou autorização de uso de relatos e
            imagens, procure o GT pelo canal oficial.
          </p>
          <Button href="/contato">Canais de contato</Button>
        </div>
      </section>
    </>
  );
}
