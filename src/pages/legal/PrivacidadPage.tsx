import { LegalLayout } from './LegalLayout'
import { SEO } from '../../seo/SEO'
import type { Locale } from '../../seo/routes'

const ES = (
  <>
    <h2>1. Responsable del tratamiento</h2>
    <p>
      Autarquico Labs S.L.U., con NIF B93768125 (en adelante, "el Responsable"), con
      domicilio social en Calle Bicacarera, 7, 38390 Santa Úrsula (Santa Cruz de
      Tenerife) y correo electrónico de contacto: info@autarqui.co, es el responsable
      del tratamiento de los datos personales recogidos a través del sitio web
      autarqui.co.
    </p>

    <h2>2. Datos que recogemos</h2>
    <p>Recogemos los siguientes datos personales:</p>
    <ul>
      <li><strong>Datos del formulario de contacto:</strong> nombre, dirección de correo electrónico, empresa y el contenido del mensaje que nos facilite.</li>
      <li><strong>Dirección de correo electrónico:</strong> proporcionada voluntariamente a través del formulario de suscripción al boletín.</li>
      <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas y tiempo de permanencia, recogidos mediante tecnologías estándar.</li>
    </ul>

    <h2>3. Finalidad del tratamiento</h2>
    <p>Los datos personales se tratan con las siguientes finalidades:</p>
    <ul>
      <li>Atender y responder las consultas y solicitudes de contacto que nos remita a través del formulario.</li>
      <li>Gestionar la suscripción al boletín y enviar comunicaciones relacionadas con novedades y contenidos.</li>
      <li>Analizar el uso del sitio web para mejorar la experiencia del usuario.</li>
    </ul>

    <h2>4. Base jurídica</h2>
    <p>
      El tratamiento de datos se basa en el consentimiento del interesado (artículo
      6.1.a del RGPD), otorgado al facilitar sus datos en el formulario de contacto o
      de suscripción. Para datos de navegación, la base es el interés legítimo del
      Responsable (artículo 6.1.f del RGPD) en mejorar el servicio.
    </p>

    <h2>5. Conservación de los datos</h2>
    <p>
      Los datos personales se conservarán mientras el interesado no solicite su
      supresión o revoque su consentimiento. Los datos de navegación se conservarán
      de forma anonimizada durante un máximo de 24 meses.
    </p>

    <h2>6. Destinatarios</h2>
    <p>
      Los datos personales no se cederán a terceros salvo obligación legal. Para la
      prestación del servicio se utilizan proveedores que actúan como encargados del
      tratamiento conforme al artículo 28 del RGPD, con los que se han suscrito los
      correspondientes acuerdos de tratamiento: <strong>Cloudflare, Inc.</strong>
      (infraestructura y procesamiento de los formularios) y <strong>Resend</strong>
      (envío de correo electrónico transaccional y boletines).
    </p>

    <h2>7. Derechos del interesado</h2>
    <p>
      De conformidad con el RGPD y la Ley Orgánica 3/2018, de 5 de diciembre, de
      Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD),
      el interesado puede ejercer los siguientes derechos:
    </p>
    <ul>
      <li><strong>Acceso:</strong> conocer qué datos personales tratamos.</li>
      <li><strong>Rectificación:</strong> solicitar la corrección de datos inexactos.</li>
      <li><strong>Supresión:</strong> solicitar la eliminación de sus datos.</li>
      <li><strong>Oposición:</strong> oponerse al tratamiento de sus datos.</li>
      <li><strong>Limitación:</strong> solicitar la restricción del tratamiento.</li>
      <li><strong>Portabilidad:</strong> recibir sus datos en un formato estructurado y de uso común.</li>
    </ul>
    <p>
      Para ejercer estos derechos, puede enviar un correo electrónico a
      info@autarqui.co indicando el derecho que desea ejercer y adjuntando copia de
      su documento de identidad.
    </p>
    <p>
      Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española
      de Protección de Datos (AEPD) en <strong>www.aepd.es</strong>.
    </p>

    <h2>8. Seguridad</h2>
    <p>
      El Responsable ha adoptado las medidas técnicas y organizativas necesarias para
      garantizar la seguridad de los datos personales y evitar su alteración, pérdida,
      tratamiento o acceso no autorizado, conforme al estado de la tecnología y la
      naturaleza de los datos.
    </p>

    <h2>9. Modificaciones</h2>
    <p>
      El Responsable se reserva el derecho de modificar la presente Política de
      Privacidad. Cualquier modificación será publicada en esta página con
      indicación de la fecha de última actualización.
    </p>
  </>
)

const EN = (
  <>
    <h2>1. Data controller</h2>
    <p>
      Autarquico Labs S.L.U., with Spanish tax ID (NIF) B93768125 (hereinafter, "the
      Controller"), with registered office at Calle Bicacarera, 7, 38390 Santa Úrsula
      (Santa Cruz de Tenerife, Spain) and contact email: info@autarqui.co, is the
      controller of the personal data collected through the website autarqui.co.
    </p>

    <h2>2. Data we collect</h2>
    <p>We collect the following personal data:</p>
    <ul>
      <li><strong>Contact form data:</strong> name, email address, company and the content of the message you send us.</li>
      <li><strong>Email address:</strong> provided voluntarily through the newsletter subscription form.</li>
      <li><strong>Browsing data:</strong> IP address, browser type, pages visited and time spent, collected through standard technologies.</li>
    </ul>

    <h2>3. Purpose of processing</h2>
    <p>Personal data is processed for the following purposes:</p>
    <ul>
      <li>To handle and respond to the queries and contact requests you send us through the form.</li>
      <li>To manage the newsletter subscription and send communications about news and content.</li>
      <li>To analyse the use of the website in order to improve the user experience.</li>
    </ul>

    <h2>4. Legal basis</h2>
    <p>
      Data processing is based on the data subject's consent (Article 6.1.a GDPR),
      given when providing their data in the contact or subscription form. For browsing
      data, the basis is the Controller's legitimate interest (Article 6.1.f GDPR) in
      improving the service.
    </p>

    <h2>5. Data retention</h2>
    <p>
      Personal data will be kept until the data subject requests its deletion or
      withdraws consent. Browsing data will be kept in anonymised form for a maximum of
      24 months.
    </p>

    <h2>6. Recipients</h2>
    <p>
      Personal data will not be shared with third parties except where legally
      required. To provide the service we use providers that act as processors under
      Article 28 GDPR, with whom the corresponding data processing agreements have been
      signed: <strong>Cloudflare, Inc.</strong> (infrastructure and form processing)
      and <strong>Resend</strong> (transactional email and newsletter delivery).
    </p>

    <h2>7. Data subject rights</h2>
    <p>
      In accordance with the GDPR and Spanish Organic Law 3/2018 of 5 December on the
      Protection of Personal Data and the guarantee of digital rights (LOPDGDD), the
      data subject may exercise the following rights:
    </p>
    <ul>
      <li><strong>Access:</strong> to know what personal data we process.</li>
      <li><strong>Rectification:</strong> to request the correction of inaccurate data.</li>
      <li><strong>Erasure:</strong> to request the deletion of their data.</li>
      <li><strong>Objection:</strong> to object to the processing of their data.</li>
      <li><strong>Restriction:</strong> to request the restriction of processing.</li>
      <li><strong>Portability:</strong> to receive their data in a structured, commonly used format.</li>
    </ul>
    <p>
      To exercise these rights, you may send an email to info@autarqui.co stating the
      right you wish to exercise and attaching a copy of your identity document.
    </p>
    <p>
      You also have the right to lodge a complaint with the Spanish Data Protection
      Agency (AEPD) at <strong>www.aepd.es</strong>.
    </p>

    <h2>8. Security</h2>
    <p>
      The Controller has adopted the technical and organisational measures necessary to
      guarantee the security of personal data and prevent its alteration, loss,
      unauthorised processing or access, in accordance with the state of technology and
      the nature of the data.
    </p>

    <h2>9. Changes</h2>
    <p>
      The Controller reserves the right to modify this Privacy Policy. Any change will
      be published on this page with the date of its last update.
    </p>
  </>
)

export const PrivacidadPage: React.FC<{ locale?: Locale }> = ({ locale = 'es' }) => {
  const en = locale === 'en'
  return (
    <LegalLayout
      title={en ? 'Privacy Policy' : 'Política de Privacidad'}
      lastUpdated={en ? '23 April 2026' : '23 de abril de 2026'}
      locale={locale}
    >
      <SEO routeId="privacy" locale={locale} />
      {en ? EN : ES}
    </LegalLayout>
  )
}
