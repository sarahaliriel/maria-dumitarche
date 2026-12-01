import { Button, PageHero } from "../components/editorial";

export default function NotFound() {
  return (
    <>
      <PageHero
        label="ERRO 404"
        title="Esta rota mudou."
        text="A página que você procurou está indisponível. Você pode voltar ao início para encontrar os conteúdos do GT."
      />
      <section className="section">
        <div className="shell">
          <Button href="/">Voltar ao início</Button>
        </div>
      </section>
    </>
  );
}
