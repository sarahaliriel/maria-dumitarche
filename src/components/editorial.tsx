import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { Brand } from "./navigation";
import {
  articles,
  contact,
  founderPortrait,
  instagram,
  navigation,
  projects,
  services,
  signature,
  imageCredits,
} from "../content/site";

export function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      className={"button" + (secondary ? " button-secondary" : "")}
      href={href}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function Heading({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <i />
        {label}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Photo({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 760px) 100vw, 45vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} />;
}

export function FounderMedia() {
  return founderPortrait ? (
    <div className="founder-media">
      <Photo {...founderPortrait} />
    </div>
  ) : (
    <figure className="founder-media">
      <Photo
        src="/images/caderno.jpg"
        alt="Imagem ilustrativa de um caderno de anotações"
      />
      <figcaption>Imagem ilustrativa</figcaption>
    </figure>
  );
}

export function ProjectCards() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <Link
          className="project-card"
          href={"/projetos/" + project.slug}
          key={project.slug}
        >
          <Photo src={project.image} alt={project.alt} />
          <div>
            <small>{project.type}</small>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <span>
              Conheça a iniciativa <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ArticleCard({
  article,
}: {
  article: (typeof articles)[number];
}) {
  return (
    <article className="article-card">
      <Link href={"/conteudos/" + article.slug}>
        <div className="article-image">
          <Photo src={article.image} alt={article.alt} />
        </div>
        <span className="eyebrow">{article.category}</span>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
      </Link>
    </article>
  );
}

export function ServiceList() {
  return (
    <div className="service-list">
      {services.map((service, index) => (
        <details key={service.slug} id={service.slug} open>
          <summary>
            <span>0{index + 1}</span>
            <h3>{service.title}</h3>
          </summary>
          <div>
            <small>{service.type}</small>
            <p>{service.text}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{signature}</p>
            <a className="social" href={instagram}>
              <Instagram size={17} /> @gtprojeto
            </a>
            {contact.email && (
              <a href={"mailto:" + contact.email}>{contact.email}</a>
            )}
            {contact.phone && (
              <a href={"tel:" + contact.phone}>{contact.phone}</a>
            )}
          </div>
          <div>
            <h2>Navegação</h2>
            {navigation.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Projetos</h2>
            {projects.map((project) => (
              <Link key={project.slug} href={"/projetos/" + project.slug}>
                {project.title}
              </Link>
            ))}
          </div>
          <div>
            <h2>Serviços</h2>
            {services.map((service) => (
              <Link key={service.slug} href={"/servicos#" + service.slug}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          GT Projeto<span>.</span>
        </div>
        <div className="footer-bottom">
          <span>
            © GT Projeto — Águias de Cristo. Todos os direitos reservados.
          </span>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
          <details className="credits">
            <summary>Créditos de imagem</summary>
            <ul>
              {imageCredits.map(({ label, href }) => (
                <li key={label}>{href ? <a href={href}>{label}</a> : label}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  label,
  title,
  text,
  image,
}: {
  label: string;
  title: string;
  text: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section className={"page-hero" + (image ? " has-image" : "")}>
      <div className="shell page-hero-inner">
        <div>
          <span className="eyebrow">
            <i />
            {label}
          </span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        {image && (
          <div className="page-photo">
            <Photo {...image} priority />
          </div>
        )}
      </div>
    </section>
  );
}
