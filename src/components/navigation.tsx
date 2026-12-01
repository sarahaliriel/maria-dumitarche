"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Plane, X } from "lucide-react";
import { navigation, officialLogo, projects, services } from "../content/site";

export function Brand() {
  if (officialLogo)
    return (
      <Link className="brand" href="/" aria-label="GT Projeto, início">
        <Image {...officialLogo} alt="" unoptimized />
      </Link>
    );
  return (
    <Link className="brand" href="/" aria-label="GT Projeto, início">
      <span className="brand-icon">
        <Plane size={20} />
      </span>
      <span>
        GT<span className="brand-light"> Projeto</span>
        <small>ÁGUIAS DE CRISTO</small>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen("");
    setMobile(false);
  };
  return (
    <header
      className={pathname === "/" ? "header header-home" : "header"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) {
          setOpen("");
          trigger.current?.focus();
        } else if (mobile) {
          setMobile(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell nav-shell">
        <Brand />
        <button
          className="mobile-toggle"
          ref={toggle}
          aria-label={mobile ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobile}
          aria-controls="navigation"
          onClick={() => {
            setMobile(!mobile);
            setOpen("");
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Navegação principal"
          className={mobile ? "nav-links is-open" : "nav-links"}
        >
          {navigation.map(([label, href]) => {
            const entries =
              href === "/servicos"
                ? services.map((item) => ({
                    label: item.title,
                    href: "/servicos#" + item.slug,
                    type: item.type,
                  }))
                : href === "/projetos"
                  ? projects.map((item) => ({
                      label: item.title,
                      href: "/projetos/" + item.slug,
                      type: item.type,
                    }))
                  : null;
            const active =
              href === "/" ? pathname === href : pathname.startsWith(href);
            const id = href.slice(1) + "-menu";
            return (
              <div key={href} className="nav-item">
                <Link
                  href={href}
                  onClick={close}
                  className={active ? "active" : ""}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
                {entries && (
                  <button
                    className="chevron"
                    aria-label={"Opções de " + label}
                    aria-expanded={open === href}
                    aria-controls={id}
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setOpen(open === href ? "" : href);
                    }}
                  >
                    <ChevronDown size={13} />
                  </button>
                )}
                {entries && (
                  <div id={id} className="mega" hidden={open !== href}>
                    {entries.map((item) => (
                      <Link key={item.href} href={item.href} onClick={close}>
                        <small>{item.type}</small>
                        {item.label}
                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/contato"
            className="button nav-mobile-cta"
            onClick={close}
          >
            Fale com o GT <ArrowUpRight size={15} />
          </Link>
        </nav>
        <Link href="/contato" className="button nav-cta" onClick={close}>
          Fale com o GT <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
}
