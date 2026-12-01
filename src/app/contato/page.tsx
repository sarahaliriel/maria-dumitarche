import { Button, PageHero } from "../../components/editorial";
import { pageMetadata } from "../../content/seo";
import { contact, instagram } from "../../content/site";

export const metadata = pageMetadata(
  "Contato",
  "Entre em contato com o GT Projeto pelo canal oficial.",
  "/contato",
);

export default function Contact() {
  return (
    <>
      <PageHero
        label="CONTATO"
        title="Vamos conversar sobre sua jornada?"
        text="Conte para a gente o que você está planejando e em que ponto da jornada você está."
      />
      <section className="section">
        <div className="shell split">
          <div className="prose-block">
            <h2>Canais oficiais</h2>
            <p>
              Envie uma mensagem para @gtprojeto no Instagram e indique o
              assunto do seu contato.
            </p>
            {contact.email && (
              <p>
                <a href={"mailto:" + contact.email}>{contact.email}</a>
              </p>
            )}
            {contact.phone && (
              <p>
                <a href={"tel:" + contact.phone}>{contact.phone}</a>
              </p>
            )}
            <Button href={instagram}>Fale pelo Instagram</Button>
          </div>
          <div>
            <h3>Assuntos de contato</h3>
            <ul className="contact-categories">
              <li>Turismo e passagens</li>
              <li>Orientação migratória</li>
              <li>Mobilidade e preparação profissional</li>
              <li>Projetos e iniciativas sociais</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
