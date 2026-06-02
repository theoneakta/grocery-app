import { rebates } from '../../../data/rebates'
import RebateCard from '../components/RebateCard'
import AuthButtons from '../components/AuthButtons'

const features = [
  { title: 'Quebec grocery rebates', description: 'Browse current rebate programs for grocery categories in Quebec.' },
  { title: 'Shared grocery lists', description: 'Create and share lists with family, friends, and roommates.' },
  { title: 'Multi-provider auth', description: 'Log in with Google, Facebook, Apple, or Microsoft.' }
]

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Quebec Grocery Rebates</p>
          <h1>Save on groceries across Quebec and share shopping lists with anyone.</h1>
          <p>Track rebate offers, build reusable grocery lists, and sign in securely with popular providers.</p>
          <AuthButtons />
        </div>
        <div className="hero-card">
          <h2>Featured rebate offers</h2>
          <div className="rebate-grid">
            {rebates.slice(0, 4).map((rebate) => (
              <RebateCard key={rebate.id} rebate={rebate} />
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="list-preview">
        <h2>Your first shared list</h2>
        <p>Start a list, invite collaborators, and keep everyone updated in real time.</p>
        <div className="list-card">
          <div>
            <strong>Weekly grocery list</strong>
            <p>Milk, eggs, cheese, seasonal produce, and kitchen staples.</p>
          </div>
          <div className="badge">Shared</div>
        </div>
      </section>
    </main>
  )
}
