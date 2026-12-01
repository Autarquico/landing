import type { RouteRecord } from 'vite-react-ssg'
import App from './App'
import { AyudasPage } from './pages/AyudasPage'
import { FirmPage } from './pages/FirmPage'
import { WorkPage } from './pages/WorkPage'
import { TerminosPage } from './pages/legal/TerminosPage'
import { PrivacidadPage } from './pages/legal/PrivacidadPage'
import { GdprPage } from './pages/legal/GdprPage'
import { JournalIndex } from './pages/journal/JournalIndex'
import { JournalArticle } from './pages/journal/JournalArticle'
import { NotFoundPage } from './pages/NotFoundPage'

export const routes: RouteRecord[] = [
  { path: '/',                       element: <App locale="es" /> },
  { path: '/en',                     element: <App locale="en" /> },
  { path: '/work',                   element: <WorkPage locale="es" /> },
  { path: '/en/work',                element: <WorkPage locale="en" /> },
  { path: '/firm',                   element: <FirmPage locale="es" /> },
  { path: '/en/firm',                element: <FirmPage locale="en" /> },
  { path: '/ayudas',                 element: <AyudasPage locale="es" /> },
  { path: '/en/ayudas',              element: <AyudasPage locale="en" /> },
  { path: '/legal/terminos',         element: <TerminosPage locale="es" /> },
  { path: '/en/legal/terminos',      element: <TerminosPage locale="en" /> },
  { path: '/legal/privacidad',       element: <PrivacidadPage locale="es" /> },
  { path: '/en/legal/privacidad',    element: <PrivacidadPage locale="en" /> },
  { path: '/legal/gdpr',             element: <GdprPage locale="es" /> },
  { path: '/en/legal/gdpr',          element: <GdprPage locale="en" /> },
  { path: '/journal',                element: <JournalIndex locale="es" /> },
  { path: '/en/journal',             element: <JournalIndex locale="en" /> },
  { path: '/journal/el-metodo', element: <JournalArticle locale="es" slug="el-metodo" /> },
  { path: '/en/journal/el-metodo', element: <JournalArticle locale="en" slug="el-metodo" /> },
  { path: '/journal/de-gutenberg-a-darwin', element: <JournalArticle locale="es" slug="de-gutenberg-a-darwin" /> },
  { path: '/en/journal/de-gutenberg-a-darwin', element: <JournalArticle locale="en" slug="de-gutenberg-a-darwin" /> },
  { path: '/journal/que-viene-el-lobo', element: <JournalArticle locale="es" slug="que-viene-el-lobo" /> },
  { path: '/en/journal/que-viene-el-lobo', element: <JournalArticle locale="en" slug="que-viene-el-lobo" /> },
  { path: '/journal/fijar-las-fronteras', element: <JournalArticle locale="es" slug="fijar-las-fronteras" /> },
  { path: '/en/journal/fijar-las-fronteras', element: <JournalArticle locale="en" slug="fijar-las-fronteras" /> },
  { path: '/journal/la-fabrica-despues-del-codigo', element: <JournalArticle locale="es" slug="la-fabrica-despues-del-codigo" /> },
  { path: '/en/journal/la-fabrica-despues-del-codigo', element: <JournalArticle locale="en" slug="la-fabrica-despues-del-codigo" /> },
  { path: '/journal/que-queda-cuando-pensar-es-gratis', element: <JournalArticle locale="es" slug="que-queda-cuando-pensar-es-gratis" /> },
  { path: '/en/journal/que-queda-cuando-pensar-es-gratis', element: <JournalArticle locale="en" slug="que-queda-cuando-pensar-es-gratis" /> },
  { path: '/journal/oficio-de-obra', element: <JournalArticle locale="es" slug="oficio-de-obra" /> },
  { path: '/en/journal/oficio-de-obra', element: <JournalArticle locale="en" slug="oficio-de-obra" /> },
  { path: '/journal/el-desorden-ya-tiene-numeros', element: <JournalArticle locale="es" slug="el-desorden-ya-tiene-numeros" /> },
  { path: '/en/journal/el-desorden-ya-tiene-numeros', element: <JournalArticle locale="en" slug="el-desorden-ya-tiene-numeros" /> },
  { path: '/journal/just-a-hobby', element: <JournalArticle locale="es" slug="just-a-hobby" /> },
  { path: '/en/journal/just-a-hobby', element: <JournalArticle locale="en" slug="just-a-hobby" /> },
  { path: '/journal/software-a-medida', element: <JournalArticle locale="es" slug="software-a-medida" /> },
  { path: '/en/journal/software-a-medida', element: <JournalArticle locale="en" slug="software-a-medida" /> },
  { path: '/journal/software-personal', element: <JournalArticle locale="es" slug="software-personal" /> },
  { path: '/en/journal/software-personal', element: <JournalArticle locale="en" slug="software-personal" /> },
  { path: '/journal/manifiesto', element: <JournalArticle locale="es" slug="manifiesto" /> },
  { path: '/en/journal/manifiesto', element: <JournalArticle locale="en" slug="manifiesto" /> },
  { path: '*', element: <NotFoundPage /> },
]
