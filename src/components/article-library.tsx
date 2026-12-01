"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { articles } from "../content/site";
import { ArticleCard } from "./editorial";

const categories = ["Todos", ...new Set(articles.map((item) => item.category))];
const pageSize = 3;
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .trim();

export function ArticleLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [page, setPage] = useState(1);
  const reducedMotion = useReducedMotion();
  const results = articles.filter(
    (article) =>
      (category === "Todos" || article.category === category) &&
      normalize(article.title).includes(normalize(query)),
  );
  const pages = Math.ceil(results.length / pageSize);
  return (
    <>
      <div className="filters" role="search" aria-label="Pesquisar conteúdos">
        <label htmlFor="article-search">Buscar por título</label>
        <input
          type="search"
          id="article-search"
          value={query}
          placeholder="Ex.: currículo"
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
        <div
          className="filter-items"
          role="group"
          aria-label="Filtrar por categoria"
        >
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={item === category}
              onClick={() => {
                setCategory(item);
                setPage(1);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        {results.length
          ? results.length +
            " " +
            (results.length === 1
              ? "artigo encontrado"
              : "artigos encontrados") +
            ". Página " +
            page +
            " de " +
            pages +
            "."
          : "Nenhum artigo encontrado."}
      </p>
      {results.length > 0 ? (
        <div className="article-grid">
          {results
            .slice((page - 1) * pageSize, page * pageSize)
            .map((article) => (
              <motion.div
                key={article.slug}
                initial={false}
                whileHover={reducedMotion ? undefined : { y: -3 }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
        </div>
      ) : (
        <p>Experimente outro termo ou categoria.</p>
      )}
      {pages > 1 && (
        <nav className="filter-items" aria-label="Paginação dos conteúdos">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={"Página " + (index + 1)}
              aria-pressed={page === index + 1}
              onClick={() => setPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
