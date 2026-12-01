import { Button, PageHero, ServiceList } from "../../components/editorial";
import { pageMetadata } from "../../content/seo";

export const metadata = pageMetadata(
  "Serviços",
  "Conheça as áreas de turismo, passagens, orientação migratória e mobilidade internacional do GT.",
  "/servicos",
);

const faq = [
  [
    "Como iniciar o contato?",
    "Envie uma mensagem pelo Instagram oficial com o tema de interesse, seu destino e a etapa em que você está. O GT pode informar o escopo e a disponibilidade para sua necessidade.",
  ],
  [
    "As informações da Rota Espanha são gratuitas?",
    "Sim. A Rota Espanha é uma iniciativa voluntária e as informações públicas divulgadas nas redes são de acesso gratuito.",
  ],
  [
    "Quem decide sobre vistos e contratações?",
    "As autoridades competentes decidem sobre vistos. Empregadores conduzem seus processos seletivos e decidem sobre contratações.",
  ],
];

export default function Services() {
  return (
    <>
      <PageHero
        label="SERVIÇOS"
        title="Apoio para planejar seu próximo passo."
        text="Turismo, orientação migratória e informação para quem está considerando uma mudança."
      />
      <section className="section">
        <div className="shell split">
          <div>
            <h2>Áreas de atuação</h2>
            <p>
              Confira o escopo de cada área e entre em contato para conhecer a
              disponibilidade de atendimento.
            </p>
          </div>
          <ServiceList />
        </div>
      </section>
      <section className="section services-section">
        <div className="shell prose-block faq">
          <h2>Como funciona o contato</h2>
          <p>
            Conte um pouco sobre o que você está planejando. O GT poderá
            orientar você sobre os recursos e serviços disponíveis para o seu
            momento.
          </p>
          <h2>Perguntas frequentes</h2>
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <Button href="/contato">Entre em contato</Button>
        </div>
      </section>
    </>
  );
}
