/**
 * Carrega o Mural (catalog/mural.yaml) e confere cada item no build.
 * Item com campo faltando ou dataset fora do catálogo quebra o build, para o
 * erro aparecer no pull request e não no site.
 */
import { readFileSync } from "fs";
import { resolve } from "path";
import yaml from "js-yaml";
import { getDataset } from "./catalog.js";

const MURAL_PATH = resolve("../catalog/mural.yaml");
const OBRIGATORIOS = ["id", "titulo", "url", "autoria", "data", "descricao", "datasets"];

export function getMural() {
  const { publicacoes = [] } = yaml.load(readFileSync(MURAL_PATH, "utf-8")) ?? {};
  const ids = new Set();
  return publicacoes
    .map((p) => {
      const restrito = p.acesso === "restrito";   // trabalho sem link público: o autor manda o endereço a quem quiser
      for (const campo of OBRIGATORIOS.filter((c) => !(restrito && c === "url"))) {
        if (p[campo] === undefined || p[campo] === "") throw new Error(`mural.yaml: item ${p.id ?? "?"} sem o campo "${campo}"`);
      }
      const id = String(p.id).padStart(3, "0");
      if (ids.has(id)) throw new Error(`mural.yaml: id ${id} repetido`);
      ids.add(id);
      if (!restrito && !/^https?:\/\//.test(p.url)) throw new Error(`mural.yaml: item ${id} com url que não é http(s)`);
      const datasets = p.datasets.map((d) => {
        const slug = typeof d === "string" ? d : d.slug;
        const ds = getDataset(slug);
        if (!ds) throw new Error(`mural.yaml: item ${id} cita o dataset "${slug}", que não está no catálogo`);
        return { slug, rotulo: (typeof d === "object" && d.rotulo) || ds.title };
      });
      return { ...p, id, datasets, tags: p.tags ?? [], restrito };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}
