import { LegalLayout } from './LegalLayout'
import { SEO } from '../../seo/SEO'
import type { Locale } from '../../seo/routes'

const ES = (
  <>
    <h2>1. Identificación del titular</h2>
    <p>
      El presente sitio web es propiedad de Autarquico Labs S.L.U., con NIF B93768125
      (en adelante, "la Empresa"), con domicilio social en Calle Bicacarera, 7, 38390
      Santa Úrsula (Santa Cruz de Tenerife), y correo electrónico de contacto:
      info@autarqui.co.
    </p>
    <p>
      Inscrita en el Registro Mercantil de Santa Cruz de Tenerife, Sección 8,
      Hoja TF‑77875, Inscripción 1ª.
    </p>

    <h2>2. Objeto</h2>
    <p>
      Los presentes Términos de Uso regulan el acceso y utilización del sitio web
      autarqui.co (en adelante, "el Sitio"), así como los servicios de gestión
      empresarial automatizada mediante inteligencia artificial que se ofrecen a
      través del mismo.
    </p>

    <h2>3. Aceptación</h2>
    <p>
      El acceso y uso del Sitio implica la aceptación plena y sin reservas de todos
      los términos y condiciones recogidos en el presente documento. Si no está de
      acuerdo con alguno de ellos, le rogamos que no utilice el Sitio.
    </p>

    <h2>4. Condiciones de uso</h2>
    <p>El usuario se compromete a:</p>
    <ul>
      <li>Utilizar el Sitio y sus servicios de conformidad con la ley, la moral, el orden público y los presentes Términos.</li>
      <li>No utilizar el Sitio con fines ilícitos o que puedan resultar lesivos para los derechos e intereses de terceros.</li>
      <li>No introducir virus informáticos, código malicioso o cualquier otro sistema que pueda causar daños en los sistemas de la Empresa.</li>
      <li>Proporcionar información veraz y actualizada en los formularios del Sitio.</li>
    </ul>

    <h2>5. Propiedad intelectual e industrial</h2>
    <p>
      Todos los contenidos del Sitio (textos, imágenes, marcas, logotipos, software,
      diseño gráfico y código fuente) están protegidos por las leyes de propiedad
      intelectual e industrial vigentes en España y en la Unión Europea. Queda
      prohibida su reproducción, distribución o transformación sin autorización
      expresa de la Empresa.
    </p>

    <h2>6. Exclusión de garantías y responsabilidad</h2>
    <p>
      La Empresa no garantiza la disponibilidad continua e ininterrumpida del Sitio.
      En la medida permitida por la legislación aplicable, la Empresa no será
      responsable de los daños o perjuicios derivados del uso del Sitio, incluyendo
      errores u omisiones en los contenidos, falta de disponibilidad o transmisión de
      virus.
    </p>

    <h2>7. Enlaces a terceros</h2>
    <p>
      El Sitio puede contener enlaces a sitios web de terceros. La Empresa no se
      responsabiliza del contenido ni de las políticas de privacidad de dichos sitios.
    </p>

    <h2>8. Modificaciones</h2>
    <p>
      La Empresa se reserva el derecho de modificar los presentes Términos en
      cualquier momento. Las modificaciones serán efectivas desde su publicación en
      el Sitio.
    </p>

    <h2>9. Legislación aplicable y jurisdicción</h2>
    <p>
      Los presentes Términos se rigen por la legislación española. Para la resolución
      de cualquier controversia, las partes se someterán a los juzgados y tribunales
      del domicilio del usuario cuando este tenga la condición de consumidor, de
      conformidad con el Real Decreto Legislativo 1/2007.
    </p>
  </>
)

const EN = (
  <>
    <h2>1. Owner identification</h2>
    <p>
      This website is owned by Autarquico Labs S.L.U., with Spanish tax ID (NIF)
      B93768125 (hereinafter, "the Company"), with registered office at Calle
      Bicacarera, 7, 38390 Santa Úrsula (Santa Cruz de Tenerife, Spain), and contact
      email: info@autarqui.co.
    </p>
    <p>
      Registered in the Commercial Registry of Santa Cruz de Tenerife, Section 8,
      Sheet TF‑77875, Entry 1.
    </p>

    <h2>2. Purpose</h2>
    <p>
      These Terms of Use govern the access to and use of the website autarqui.co
      (hereinafter, "the Site"), as well as the automated business management services
      powered by artificial intelligence offered through it.
    </p>

    <h2>3. Acceptance</h2>
    <p>
      Accessing and using the Site implies full and unreserved acceptance of all the
      terms and conditions set out in this document. If you do not agree with any of
      them, please do not use the Site.
    </p>

    <h2>4. Conditions of use</h2>
    <p>The user undertakes to:</p>
    <ul>
      <li>Use the Site and its services in accordance with the law, morality, public order and these Terms.</li>
      <li>Not use the Site for unlawful purposes or in ways that may harm the rights and interests of third parties.</li>
      <li>Not introduce computer viruses, malicious code or any other system that may cause damage to the Company's systems.</li>
      <li>Provide truthful and up-to-date information in the Site's forms.</li>
    </ul>

    <h2>5. Intellectual and industrial property</h2>
    <p>
      All content on the Site (texts, images, trademarks, logos, software, graphic
      design and source code) is protected by the intellectual and industrial property
      laws in force in Spain and the European Union. Its reproduction, distribution or
      transformation without the Company's express authorisation is prohibited.
    </p>

    <h2>6. Exclusion of warranties and liability</h2>
    <p>
      The Company does not guarantee the continuous and uninterrupted availability of
      the Site. To the extent permitted by applicable law, the Company shall not be
      liable for any damages arising from the use of the Site, including errors or
      omissions in the content, lack of availability or transmission of viruses.
    </p>

    <h2>7. Third-party links</h2>
    <p>
      The Site may contain links to third-party websites. The Company is not
      responsible for the content or privacy policies of those sites.
    </p>

    <h2>8. Changes</h2>
    <p>
      The Company reserves the right to modify these Terms at any time. Changes take
      effect upon their publication on the Site.
    </p>

    <h2>9. Governing law and jurisdiction</h2>
    <p>
      These Terms are governed by Spanish law. For the resolution of any dispute, the
      parties shall submit to the courts and tribunals of the user's domicile where the
      user is a consumer, in accordance with Royal Legislative Decree 1/2007.
    </p>
  </>
)

export const TerminosPage: React.FC<{ locale?: Locale }> = ({ locale = 'es' }) => {
  const en = locale === 'en'
  return (
    <LegalLayout
      title={en ? 'Terms of Use' : 'Términos de Uso'}
      lastUpdated={en ? '23 April 2026' : '23 de abril de 2026'}
      locale={locale}
    >
      <SEO routeId="terms" locale={locale} />
      {en ? EN : ES}
    </LegalLayout>
  )
}
