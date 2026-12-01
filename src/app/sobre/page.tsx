import { Button, FounderMedia, PageHero } from "../../components/editorial";
import { founderPortrait, signature, timeline } from "../../content/site";
import { pageMetadata } from "../../content/seo";

export const metadata = pageMetadata(
  "Sobre nós",
  "Conheça Maria Dumitrache e a história do GT desde sua origem em São Paulo em 2014.",
  "/sobre",
);

export default function About() {
  return (
    <>
      <PageHero
        label="SOBRE NÓS"
        title="Uma história de acolhimento."
        text={signature}
        image={founderPortrait ?? undefined}
      />
      <section className="section">
        <div className="shell split">
          <FounderMedia />
          <div className="prose-block">
            <h2>Maria Dumitrache</h2>
            <p>
              Fundadora do GT Projeto, Maria tem formação em Serviço Social e
              ligação acadêmica com a Pontifícia Universidade Católica de São
              Paulo (PUC-SP). Sua experiência em turismo inclui a passagem pela
              Rextur Operadora, em São Paulo.
            </p>
            <blockquote className="handwriting">
              Um projeto que nasceu do acolhimento e cresceu atravessando
              fronteiras.
            </blockquote>
          </div>
        </div>
      </section>
      <section className="section journey">
        <div className="shell split">
          <div className="journey-intro">
            <h2>Uma jornada em capítulos.</h2>
            <p>
              De São Paulo a Portugal, com iniciativas que chegam à Espanha.
            </p>
          </div>
          <ol className="timeline-list">
            {timeline.map((item, index) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {index === 1 && (
                  <p>
                    O GT Relações e Profissões apoiou especialmente pessoas
                    africanas em busca de reconstruir a vida no Brasil. Naquele
                    período, Maria preparou candidatos para seleções e articulou
                    oportunidades junto a organizações como Carrefour, Grupo Pão
                    de Açúcar, Riachuelo e Besni.
                  </p>
                )}
                {index === 2 && (
                  <p>
                    O trabalho aborda comunicação, apresentação pessoal e
                    postura profissional.
                  </p>
                )}
                {index === 3 && (
                  <p>
                    Em Portugal, o projeto adotou a identidade GT Águias de
                    Cristo e reuniu a experiência em Serviço Social, turismo e
                    orientação migratória em novas atividades.
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section services-section">
        <div className="shell prose-block">
          <h2>Fé, propósito e compromisso</h2>
          <p>
            Segundo seu testemunho pessoal, uma experiência de fé fortaleceu a
            decisão de Maria de ampliar o acolhimento e a orientação a pessoas
            migrantes. A espiritualidade cristã inspira a missão do GT, que
            acolhe pessoas de diferentes crenças e trajetórias.
          </p>
          <p>
            Acreditamos que a informação transforma, a preparação abre portas e
            a fé fortalece aqueles que desejam recomeçar.
          </p>
          <p>
            Nosso compromisso é incentivar decisões informadas, autonomia e
            mobilidade internacional planejada, segura e regular.
          </p>
          <Button href="/contato">Fale com o GT</Button>
        </div>
      </section>
    </>
  );
}
