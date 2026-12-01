import { Button, PageHero } from "../../components/editorial";
import { Stories } from "../../components/stories";
import { pageMetadata } from "../../content/seo";

export const metadata = pageMetadata(
  "Histórias reais",
  "Um espaço para histórias de recomeço compartilhadas com autorização.",
  "/historias",
);

export default function StoriesPage() {
  return (
    <>
      <PageHero
        label="HISTÓRIAS REAIS"
        title="Por trás de cada jornada, existe uma pessoa."
        text="Um espaço dedicado a quem compartilha sua experiência, com respeito à privacidade e ao tempo de cada pessoa."
      />
      <section className="section">
        <div className="shell prose-block">
          <Stories />
          <Button href="/contato">Converse com o GT</Button>
        </div>
      </section>
    </>
  );
}
