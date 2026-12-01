import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Compass,
  HeartHandshake,
  MapPin,
  Plane,
} from "lucide-react";
import {
  ArticleCard,
  Button,
  FounderMedia,
  Heading,
  Photo,
  ProjectCards,
  ServiceList,
} from "../components/editorial";
import { Impact } from "../components/impact";
import { Movement } from "../components/movement";
import { Stories } from "../components/stories";
import { articles, heroImage, instagram, timeline } from "../content/site";
import { pageMetadata } from "../content/seo";

export const metadata: Metadata = pageMetadata(
  "GT Projeto × Maria Dumitrache",
  "Cada recomeço tem uma história. Conheça a trajetória, os serviços e as iniciativas do GT Projeto.",
  "/",
  "/images/hero.webp",
);

const tickets = [
  {
    title: "Turismo & Mobilidade",
    category: "Viagens",
    text: "Planeje sua viagem com apoio de quem conhece o caminho.",
    href: "/servicos#turismo",
    icon: Plane,
  },
  {
    title: "Orientação & Conhecimento",
    category: "Preparação",
    text: "Encontre informação para tomar decisões com mais autonomia.",
    href: "/servicos#orientacao",
    icon: BookOpen,
  },
  {
    title: "Projetos & Impacto Social",
    category: "Iniciativas",
    text: "Conheça o trabalho que conecta pessoas a novas oportunidades.",
    href: "/projetos",
    icon: HeartHandshake,
  },
];

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <Photo src={heroImage.src} alt={heroImage.alt} priority sizes="100vw" />
      </div>
      <div className="hero-shade" />
      <div className="shell hero-shell">
        <div className="hero-content">
          <span className="eyebrow">
            <i /> GT PROJETO × MARIA DUMITRACHE
          </span>
          <h1 id="hero-title">
            Cada recomeço
            <br className="hero-break" /> tem uma <em>história.</em>
          </h1>
          <p>
            Desde 2014, conectamos pessoas, conhecimento e oportunidades para
            transformar novos caminhos em possibilidades reais.
          </p>
          <div className="actions">
            <Button href="/sobre">Conheça nossa história</Button>
            <Button href="#proposito" secondary>
              Explore o GT Projeto
            </Button>
          </div>
        </div>
        <div className="hero-meta">
          <Link href="#proposito" className="scroll-link">
            <span>
              <ArrowDown size={15} />
            </span>{" "}
            Role para explorar
          </Link>
          {heroImage.illustrative && (
            <span className="hero-credit">Imagem ilustrativa</span>
          )}
          <span className="hero-route">
            <MapPin size={15} /> São Paulo <i /> Portugal <i /> Espanha
          </span>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="section intro" id="proposito">
      <div className="shell">
        <div className="intro-heading" data-reveal>
          <Heading label="NOSSO PROPÓSITO" title="Muito além de uma viagem." />
          <p>
            O GT nasceu do encontro entre experiência profissional, compromisso
            social e vontade de ajudar pessoas a construir novos caminhos.
          </p>
        </div>
        <div className="ticket-grid">
          {tickets.map(({ icon: Icon, ...ticket }, index) => (
            <Link className="ticket" href={ticket.href} key={ticket.title}>
              <div className="ticket-top">
                <span>GT / 0{index + 1}</span>
                <Icon size={23} />
              </div>
              <div className="ticket-content">
                <small>{ticket.category}</small>
                <h3>{ticket.title}</h3>
                <p>{ticket.text}</p>
              </div>
              <div className="ticket-foot">
                <span>Conheça</span>
                <ArrowUpRight size={17} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey">
      <div className="shell split">
        <div className="journey-intro">
          <Heading
            label="NOSSA TRAJETÓRIA"
            title="De São Paulo para o mundo."
            text="Uma história construída com trabalho, fé e compromisso com pessoas."
          />
          <div className="journey-image">
            <Photo src="/images/lisboa.jpg" alt="Vista ilustrativa de Lisboa" />
          </div>
        </div>
        <div className="timeline-track">
          <span aria-hidden="true" className="timeline-progress" />
          <ol className="timeline-list">
            {timeline.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <section className="section founder">
        <div className="shell split">
          <FounderMedia />
          <div data-reveal>
            <Heading
              label="A PESSOA POR TRÁS DO PROJETO"
              title="Conheça Maria Dumitrache."
              text="Assistente social de formação, profissional com experiência no turismo e na orientação migratória, Maria construiu uma trajetória dedicada a aproximar pessoas de novas oportunidades."
            />
            <blockquote className="handwriting">
              Um projeto que nasceu do acolhimento e cresceu atravessando
              fronteiras.
            </blockquote>
            <Button href="/sobre">Conheça sua trajetória</Button>
          </div>
        </div>
      </section>
      <Journey />
      <Impact />
      <section className="section">
        <div className="shell">
          <Heading
            label="NOSSOS PROJETOS"
            title="Diferentes caminhos. Um só propósito."
          />
          <ProjectCards />
        </div>
      </section>
      <section className="section services-section">
        <div className="shell split">
          <div>
            <Heading
              label="ÁREAS DE ATUAÇÃO"
              title="Como podemos ajudar você?"
            />
            <Button href="/servicos">Conheça os serviços</Button>
          </div>
          <ServiceList />
        </div>
      </section>
      <section className="section stories-section">
        <div className="shell split">
          <Heading
            label="HISTÓRIAS REAIS"
            title="Por trás de cada jornada, existe uma pessoa."
          />
          <Stories />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="heading-row">
            <Heading
              label="CONTEÚDOS"
              title="Informação para quem deseja ir mais longe."
            />
            <Button href="/conteudos">Ver todos os conteúdos</Button>
          </div>
          <div className="article-grid">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="final-media">
          <Photo src="/images/hero.webp" alt="" sizes="100vw" />
        </div>
        <div className="shell">
          <Compass size={29} />
          <h2>
            O próximo capítulo
            <br /> pode ser seu.
          </h2>
          <p>
            Grandes mudanças começam com informação, coragem e preparação.
            Conheça nosso trabalho e descubra os caminhos disponíveis para sua
            jornada.
          </p>
          <div className="actions">
            <Button href="/contato">Entre em contato</Button>
            <Button href={instagram} secondary>
              Acompanhe no Instagram
            </Button>
          </div>
          <p className="handwriting">Com fé, conhecimento e propósito.</p>
        </div>
      </section>
      <Movement />
    </>
  );
}
