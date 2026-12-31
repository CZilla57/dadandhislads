import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../lib/contact'
import { usePageMeta } from '../lib/usePageMeta'
import { routeMeta } from '../lib/routeMeta'

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Overview",
    body: (
      <>
      <p>
        CoParent Tab is made by Dad & His Lads. It keeps your records on your iPhone. There is no account, no ads and no tracking, and we never receive what you enter.
      </p>
      </>
    ),
  },
  {
    title: "What stays on your iPhone",
    body: (
      <>
      <p>
        The names, expenses, payments, notes and receipt photos you add are saved only on your iPhone. We have no server for them and can’t see them. They may also be part of your iPhone’s own backups, such as iCloud Backup, which Apple runs under your Apple Account settings.
      </p>
      </>
    ),
  },
  {
    title: "When something leaves your iPhone",
    body: (
      <>
      <p>
        Your records leave the app only when you send them. That happens when you share a request, export your records or save a backup. You choose where each one goes, and whoever receives it can keep it. After that, the app or service you picked handles it under its own privacy policy.
      </p>
      </>
    ),
  },
  {
    title: "Camera, photos and Face ID",
    body: (
      <>
      <p>
        The app asks for your camera only if you take a photo of a receipt. When you pick a receipt from your photos, the app gets only the photos you choose. If you turn on the Face ID lock, your iPhone does the check and tells the app only whether it passed.
      </p>
      </>
    ),
  },
  {
    title: "Subscriptions",
    body: (
      <>
      <p>
        Apple handles the purchase and your payment details. We never see your card, and the app learns only whether a subscription is active. Apple gives us sales and renewal reports that don’t include your name.
      </p>
      </>
    ),
  },
  {
    title: "Crash reports and usage",
    body: (
      <>
      <p>
        If you’ve chosen to share analytics with app developers in your iPhone’s settings, Apple may send us crash reports and usage totals that don’t identify you. The app never puts names, amounts or notes in them. We use no other analytics.
      </p>
      </>
    ),
  },
  {
    title: "Children",
    body: (
      <>
      <p>
        This app is for parents. The names of children you enter stay on your iPhone like everything else.
      </p>
      </>
    ),
  },
  {
    title: "Deleting your information",
    body: (
      <>
      <p>
        Deleted items stay in the app so you can restore them. Deleting the app removes everything it saved on your iPhone. Backups, exports and requests you saved or sent elsewhere stay until you delete them there.
      </p>
      </>
    ),
  },
  {
    title: "Changes and questions",
    body: (
      <>
      <p>
        If this policy changes, the new version will appear here with a new date. For questions, email{' '}<a href={`mailto:${CONTACT_EMAIL}`} className="text-volt hover:underline">{CONTACT_EMAIL}</a>.
      </p>
      </>
    ),
  },
]

export function CoParentTabPrivacy() {
  usePageMeta(routeMeta.coParentTabPrivacy)

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-1.5 text-sm text-mist">
        <span aria-hidden>📄</span> Privacy Policy
      </span>

      <Link to="/coparenttab/es/privacy" lang="es" className="ml-4 text-sm text-volt hover:underline">
        Español
      </Link>

      <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cloud sm:text-5xl">
        CoParent Tab
        <span className="bg-gradient-to-r from-ember to-volt bg-clip-text text-transparent">
          {' '}
          keeps it on your iPhone.
        </span>
      </h1>

      <p className="mt-4 text-sm text-mist/70">Last updated December 30, 2026</p>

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
