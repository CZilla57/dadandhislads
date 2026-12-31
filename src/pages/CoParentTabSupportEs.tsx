import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../lib/contact'
import { usePageMeta } from '../lib/usePageMeta'
import { routeMeta } from '../lib/routeMeta'

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "¿La otra persona necesita la app?",
    body: (
      <>
      <p>
        No. Le envías un mensaje y un PDF, y nunca tiene que instalar ni pagar nada.
      </p>
      </>
    ),
  },
  {
    title: "¿Cómo se calcula la parte de cada quien?",
    body: (
      <>
      <p>
        Ingresa el costo total y quién pagó. La app aplica el reparto habitual, el de la categoría o el que elijas para ese gasto. Si sobra un centavo al repartirlo, lo cubre quien pagó.
      </p>
      </>
    ),
  },
  {
    title: "¿Puedo usar otra moneda que no sea el dólar estadounidense?",
    body: (
      <>
      <p>
        Sí. Elígela al empezar o más tarde en Configuración, en Moneda. La app no convierte montos: si la cambias, los números quedan igual y solo cambia el símbolo. Una vez que agregas un gasto o un pago, solo puedes cambiar a una moneda con la misma cantidad de decimales. Por ejemplo, de dólares a euros sí, pero de dólares a yenes no.
      </p>
      </>
    ),
  },
  {
    title: "¿Puedo usar la app en español?",
    body: (
      <>
      <p>
        Sí. La app usa el idioma de tu iPhone. Para elegir un idioma solo para esta app, abre Configuración en tu iPhone, luego Apps, CoParent Tab e Idioma. Si no aparece Idioma, primero agrega español en General, en Idioma y región. Las solicitudes y los PDF se crean en el idioma de la app. Lo que ya guardaste, como los nombres de las categorías, no cambia.
      </p>
      </>
    ),
  },
  {
    title: "¿Cuánto cuesta?",
    body: (
      <>
      <p>
        Puedes registrar tus primeros 15 gastos gratis. Después, para registrar más necesitas una suscripción anual. La app muestra el precio antes de que compres la suscripción. Consultar y editar tus registros, exportarlos y hacer copias de seguridad siempre es gratis, incluso cuando termina la suscripción.
      </p>
      </>
    ),
  },
  {
    title: "¿Cómo cancelo?",
    body: (
      <>
      <p>
        En la app, abre Configuración, luego Suscripción y Administrar o cancelar. También puedes abrir Configuración en tu iPhone, tocar tu nombre y luego Suscripciones. Tu suscripción sigue activa hasta que termine el periodo anual que pagaste.
      </p>
      </>
    ),
  },
  {
    title: "¿Cómo pido un reembolso?",
    body: (
      <>
      <p>
        Apple se encarga de los pagos y los reembolsos. Pídelo en{' '}<a href="https://reportaproblem.apple.com" className="text-volt hover:underline">reportaproblem.apple.com</a>.
      </p>
      </>
    ),
  },
  {
    title: "Tengo un iPhone nuevo o borré la app. ¿Cómo recupero mi suscripción?",
    body: (
      <>
      <p>
        Abre Configuración en la app y luego Suscripción. Si no aparece activa, toca Restaurar suscripción. Esto no recupera tus registros; consulta la siguiente pregunta.
      </p>
      </>
    ),
  },
  {
    title: "¿Cómo paso mis registros a un iPhone nuevo?",
    body: (
      <>
      <p>
        En el iPhone anterior, abre Configuración en la app, luego Copia de seguridad y restauración, y guarda una copia de seguridad en un lugar al que tengas acceso, como iCloud Drive. En el nuevo, elige Restaurar desde una copia de seguridad en la pantalla de bienvenida.
      </p>
      <p>
        No tenemos una copia de tus registros, así que no podemos recuperarlos sin una copia de seguridad.
      </p>
      </>
    ),
  },
  {
    title: "Eliminé algo por error.",
    body: (
      <>
      <p>
        Abre Configuración, luego Elementos eliminados, y toca Restaurar.
      </p>
      </>
    ),
  },
  {
    title: "¿La app puede enviar o cobrar dinero?",
    body: (
      <>
      <p>
        No. Lleva la cuenta de lo que se gastó y se pagó. Pueden hacerse los pagos como prefieran y registrarlos aquí.
      </p>
      </>
    ),
  },
]

export function CoParentTabSupportEs() {
  usePageMeta(routeMeta.coParentTabSupportEs)

  return (
    <div lang="es" className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-1.5 text-sm text-mist">
        <span aria-hidden>🛟</span> Ayuda
      </span>

      <Link to="/coparenttab/support" lang="en" className="ml-4 text-sm text-volt hover:underline">
        English
      </Link>

      <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cloud sm:text-5xl">
        Ayuda de
        <span className="bg-gradient-to-r from-ember to-volt bg-clip-text text-transparent">
          {' '}
          CoParent Tab
        </span>
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-mist">
        CoParent Tab te ayuda a llevar la cuenta de lo que tú y la otra persona gastan en sus hijos. Escríbenos a{' '}<a href={`mailto:${CONTACT_EMAIL}`} className="text-volt hover:underline">{CONTACT_EMAIL}</a>. No incluyas nombres, montos ni recibos, a menos que hagan falta para explicar el problema.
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

      <p className="mt-14">
        <Link to="/coparenttab/es/privacy" className="text-volt hover:underline">
          Política de privacidad
        </Link>
      </p>
    </div>
  )
}
