import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../lib/contact'
import { usePageMeta } from '../lib/usePageMeta'
import { routeMeta } from '../lib/routeMeta'

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Lo que se queda en tu iPhone",
    body: (
      <>
      <p>
        Los nombres, gastos, pagos, notas y fotos de recibos que agregas se guardan solo en tu iPhone. No tenemos un servidor para almacenar esos datos y no podemos verlos. También pueden formar parte de las copias de seguridad de tu iPhone, como Respaldo en iCloud, que Apple administra según la configuración de tu cuenta de Apple.
      </p>
      </>
    ),
  },
  {
    title: "Cuándo sale algo de tu iPhone",
    body: (
      <>
      <p>
        Tus registros salen de la app solo cuando tú los compartes o guardas fuera de ella. Esto ocurre cuando compartes una solicitud, exportas tus registros o guardas una copia de seguridad. Tú decides dónde se envían o guardan, y quien los recibe puede conservarlos. A partir de ahí, la app o el servicio que elegiste los maneja según su propia política de privacidad.
      </p>
      </>
    ),
  },
  {
    title: "Cámara, fotos y Face ID",
    body: (
      <>
      <p>
        La app solicita acceso a la cámara solo si tomas una foto de un recibo. Cuando eliges un recibo de tu fototeca, la app recibe únicamente las fotos que seleccionas. Si activas el bloqueo con Face ID, tu iPhone verifica tu identidad y solo informa a la app si la verificación fue exitosa.
      </p>
      </>
    ),
  },
  {
    title: "Suscripciones",
    body: (
      <>
      <p>
        Apple se encarga de la compra y de tus datos de pago. Nunca vemos tu tarjeta, y la app solo sabe si hay una suscripción activa. Apple nos da informes de ventas y renovaciones que no incluyen tu nombre.
      </p>
      </>
    ),
  },
  {
    title: "Informes de fallos y uso",
    body: (
      <>
      <p>
        Si en la configuración de tu iPhone elegiste compartir datos de análisis con los desarrolladores de apps, Apple puede enviarnos informes de fallos y cifras de uso que no te identifican. La app nunca incluye en ellos nombres, montos ni notas. No usamos ningún otro servicio de análisis.
      </p>
      </>
    ),
  },
  {
    title: "Menores",
    body: (
      <>
      <p>
        Esta app es para madres y padres. Los nombres de los hijos que escribes se quedan en tu iPhone, como todo lo demás.
      </p>
      </>
    ),
  },
  {
    title: "Borrar tu información",
    body: (
      <>
      <p>
        Lo que eliminas se queda en la app para que puedas restaurarlo. Al borrar la app se elimina todo lo que guardó en tu iPhone. Las copias de seguridad, exportaciones y solicitudes que guardaste o enviaste a otro lugar permanecen allí hasta que las elimines de ese lugar.
      </p>
      </>
    ),
  },
  {
    title: "Cambios y preguntas",
    body: (
      <>
      <p>
        Si esta política cambia, la nueva versión aparecerá aquí con una fecha nueva. Si tienes preguntas, escribe a{' '}<a href={`mailto:${CONTACT_EMAIL}`} className="text-volt hover:underline">{CONTACT_EMAIL}</a>.
      </p>
      </>
    ),
  },
]

export function CoParentTabPrivacyEs() {
  usePageMeta(routeMeta.coParentTabPrivacyEs)

  return (
    <div lang="es" className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-1.5 text-sm text-mist">
        <span aria-hidden>📄</span> Privacidad
      </span>

      <Link to="/coparenttab/privacy" lang="en" className="ml-4 text-sm text-volt hover:underline">
        English
      </Link>

      <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cloud sm:text-5xl">
        Política de privacidad de
        <span className="bg-gradient-to-r from-ember to-volt bg-clip-text text-transparent">
          {' '}
          CoParent Tab
        </span>
      </h1>

      <p className="mt-4 text-sm text-mist/70">Última actualización: 30 de diciembre de 2026</p>

      <p className="mt-4 text-lg leading-relaxed text-mist">
        CoParent Tab es una app de Dad & His Lads. Guarda tus registros en tu iPhone. No hay cuentas, anuncios ni seguimiento, y nunca recibimos los datos que ingresas.
      </p>

      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-xl font-semibold text-cloud">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-mist">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
