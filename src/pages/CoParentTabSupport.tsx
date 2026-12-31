import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../lib/contact'
import { usePageMeta } from '../lib/usePageMeta'
import { routeMeta } from '../lib/routeMeta'

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Does the other parent need the app?",
    answer: (
      <>
      <p>
        No. You send them a message and a PDF, and they never need to install or pay for anything.
      </p>
      </>
    ),
  },
  {
    question: "How is each share worked out?",
    answer: (
      <>
      <p>
        Enter the full price and who paid. The app applies your usual split, the category’s split, or one you set for that expense. If the split leaves an odd cent, the parent who paid covers it.
      </p>
      </>
    ),
  },
  {
    question: "Can I use a currency other than US dollars?",
    answer: (
      <>
      <p>
        Yes. Choose it when you set up the app, or later in Settings, then Currency. The app doesn’t convert amounts, so changing it keeps every number the same and only changes the symbol. Once you’ve added an expense or payment, you can only change to a currency with the same number of decimals, so dollars to euros works but dollars to yen doesn’t.
      </p>
      </>
    ),
  },
  {
    question: "Can I use the app in Spanish?",
    answer: (
      <>
      <p>
        Yes. It follows your iPhone’s language. To choose one just for this app, open your iPhone’s Settings, then Apps, then CoParent Tab, then Language. If Language isn’t there, first add Spanish under General, then Language & Region. Requests and PDFs are made in the app’s language. What you’ve already saved, such as category names, doesn’t change.
      </p>
      </>
    ),
  },
  {
    question: "What does it cost?",
    answer: (
      <>
      <p>
        Your first 15 expenses are free. After that, adding more takes a yearly subscription. The price is shown in the app before you buy. Seeing, editing, exporting and backing up your records is always free, even after a subscription ends.
      </p>
      </>
    ),
  },
  {
    question: "How do I cancel?",
    answer: (
      <>
      <p>
        In the app, open Settings, then Subscription, then Manage or cancel. You can also open your iPhone’s Settings, tap your name, then Subscriptions. You keep the subscription until the end of the year you paid for.
      </p>
      </>
    ),
  },
  {
    question: "How do I get a refund?",
    answer: (
      <>
      <p>
        Apple handles payments and refunds. Ask at{' '}<a href="https://reportaproblem.apple.com" className="text-volt hover:underline">reportaproblem.apple.com</a>.
      </p>
      </>
    ),
  },
  {
    question: "I have a new iPhone, or deleted the app. How do I get my subscription back?",
    answer: (
      <>
      <p>
        Open Settings in the app, then Subscription. If it isn’t already active, tap Restore Subscription. Your records don’t come back this way, so see the next question.
      </p>
      </>
    ),
  },
  {
    question: "How do I move my records to a new iPhone?",
    answer: (
      <>
      <p>
        On the old iPhone, open Settings in the app, then Backup and restore, and save a backup somewhere you can reach, such as iCloud Drive. On the new one, choose Restore from a backup on the welcome screen.
      </p>
      <p>
        We don’t have a copy of your records, so we can’t recover them without a backup.
      </p>
      </>
    ),
  },
  {
    question: "I deleted something by mistake.",
    answer: (
      <>
      <p>
        Open Settings, then Deleted items, and tap Restore.
      </p>
      </>
    ),
  },
  {
    question: "Can the app send or collect money?",
    answer: (
      <>
      <p>
        No. It keeps track of what was spent and paid. You and the other parent pay each other however you like, and you record it here.
      </p>
      </>
    ),
  },
  {
    question: 'Is my data private?',
    answer: (
      <p>
        Yes. Your records stay on your iPhone unless you send them somewhere. See the full{' '}
        <Link to="/coparenttab/privacy" className="text-volt hover:underline">
          privacy policy
        </Link>
        .
      </p>
    ),
  },
]

export function CoParentTabSupport() {
  usePageMeta(routeMeta.coParentTabSupport)

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-1.5 text-sm text-mist">
        <span aria-hidden>🛟</span> Support
      </span>

      <Link to="/coparenttab/es/support" lang="es" className="ml-4 text-sm text-volt hover:underline">
        Español
      </Link>

      <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cloud sm:text-5xl">
        Need a hand with
        <span className="bg-gradient-to-r from-ember to-volt bg-clip-text text-transparent">
          {' '}
          CoParent Tab?
        </span>
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-mist">
        Answers to the most common questions are below. Can't find what you're
        looking for? Reach out and we'll help directly.
      </p>

      <div className="mt-10 space-y-10">
        {faqs.map((faq) => (
          <section key={faq.question}>
            <h2 className="font-display text-xl font-semibold text-cloud">
              {faq.question}
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-mist">
              {faq.answer}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-xl2 border border-line bg-ink-2 p-6">
        <h2 className="font-display text-lg font-semibold text-cloud">
          Still need help?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-volt hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          and we'll get back to you. Please leave out
          names, amounts and receipts unless they're needed to explain the problem.
        </p>
      </div>
    </div>
  )
}
