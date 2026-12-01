import elMetodo from './el-metodo.json'
import deGutenbergADarwin from './de-gutenberg-a-darwin.json'
import queVieneElLobo from './que-viene-el-lobo.json'
import fijarLasFronteras from './fijar-las-fronteras.json'
import laFabricaDespuesDelCodigo from './la-fabrica-despues-del-codigo.json'
import queQuedaCuandoPensarEsGratis from './que-queda-cuando-pensar-es-gratis.json'
import oficioDeObra from './oficio-de-obra.json'
import elDesordenYaTieneNumeros from './el-desorden-ya-tiene-numeros.json'
import justAHobby from './just-a-hobby.json'
import manifiesto from './manifiesto.json'
import softwareAMedida from './software-a-medida.json'
import softwarePersonal from './software-personal.json'

export interface JournalArticle {
  slug: string
  date: string
  author: string
  readingTime: number
  published?: boolean
  title: { es: string; en: string }
  subtitle: { es: string; en: string }
  excerpt: { es: string; en: string }
  body: { es: string[]; en: string[] }
}

export const articles: JournalArticle[] = [
  elMetodo as JournalArticle,
  deGutenbergADarwin as JournalArticle,
  queVieneElLobo as JournalArticle,
  fijarLasFronteras as JournalArticle,
  laFabricaDespuesDelCodigo as JournalArticle,
  queQuedaCuandoPensarEsGratis as JournalArticle,
  oficioDeObra as JournalArticle,
  elDesordenYaTieneNumeros as JournalArticle,
  justAHobby as JournalArticle,
  softwarePersonal as JournalArticle,
  softwareAMedida as JournalArticle,
  manifiesto as JournalArticle,
]

export function getArticle(slug: string): JournalArticle | undefined {
  return articles.find((a) => a.slug === slug)
}

export function getArticlesByLocale(locale: 'es' | 'en') {
  return articles.map((a) => ({
    slug: a.slug,
    date: a.date,
    author: a.author,
    readingTime: a.readingTime,
    title: a.title[locale],
    subtitle: a.subtitle[locale],
    excerpt: a.excerpt[locale],
  }))
}

// Los N artículos publicados más recientes por fecha, de forma automática.
export function getLatestArticles(locale: 'es' | 'en', limit = 3) {
  return articles
    .filter((a) => a.published !== false)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
    .map((a) => ({
      slug: a.slug,
      date: a.date,
      readingTime: a.readingTime,
      title: a.title[locale],
    }))
}
