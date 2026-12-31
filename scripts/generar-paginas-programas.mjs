import { mkdir, readFile, writeFile } from "node:fs/promises"
import programas from "../src/data/data-programas.js"

const carpetaDist = new URL("../dist/", import.meta.url)
const htmlInicio = new URL("index.html", carpetaDist)
const htmlBase = await readFile(htmlInicio, "utf8")
const canonical = /(<link\s+rel="canonical"\s+href=")([^"]+)("\s*\/?>)/
const ogUrl = /(<meta\s+property="og:url"\s+content=")([^"]+)("\s*\/?>)/
const urlInicio = htmlBase.match(canonical)?.[2]

if (!urlInicio || htmlBase.match(ogUrl)?.[2] !== urlInicio) {
    throw new Error("Las direcciones canonical y og:url del inicio deben coincidir")
}

for (const programa of programas) {
    if (!/^[a-z0-9-]+$/.test(programa.slug)) {
        throw new Error(`Slug inválido: ${programa.slug}`)
    }

    const carpetaPrograma = new URL(
        `programas/${programa.slug}/`,
        carpetaDist
    )
    const htmlPrograma = new URL("index.html", carpetaPrograma)
    const urlPrograma = new URL(`programas/${programa.slug}/`, urlInicio).href
    const htmlDetalle = htmlBase
        .replace(/\s*<link\b(?=[^>]*\bdata-home-preload\b)[^>]*>/, "")
        .replace(canonical, (_, inicio, _url, fin) => `${inicio}${urlPrograma}${fin}`)
        .replace(ogUrl, (_, inicio, _url, fin) => `${inicio}${urlPrograma}${fin}`)

    await mkdir(carpetaPrograma, { recursive: true })
    await writeFile(htmlPrograma, htmlDetalle, "utf8")
}

console.log(`Páginas generadas: ${programas.length}`)
