import Link from 'next/link';
import { supabaseConfig } from '@/lib/supabase/config';
import { BoardPreview } from './board-preview';

const features = [
  {
    number: '01',
    title: 'A home for every team',
    description:
      'Give each project a place to live. Invite teammates and choose who can view, edit, or manage the work.',
    detail: 'Workspaces · Projects · Permissions',
  },
  {
    number: '02',
    title: 'Boards that stay in sync',
    description:
      'Move a task once and everyone sees the change. Presence and clear conflict messages keep plans current.',
    detail: 'Live updates · Presence · Version control',
  },
  {
    number: '03',
    title: 'Context lives with the task',
    description:
      'Keep assignments, comments, files, due dates, and activity together so the next step is easy to find.',
    detail: 'Comments · Files · Notifications',
  },
];

export default function Home() {
  const accountAccess = Boolean(supabaseConfig());
  return (
    <div className="site-page">
      <header className="site-header">
        <div className="site-container site-header-inner">
          <Link
            href="/"
            className="brand site-brand"
            aria-label="SyncSpace home"
          >
            <span className="brand-mark">S</span>SyncSpace
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            {accountAccess && <Link href="/login">Sign in</Link>}
          </nav>
          <Link
            className="site-nav-cta"
            href={accountAccess ? '/signup' : '#demo'}
          >
            {accountAccess ? 'Get started' : 'Try demo'}{' '}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <main>
        <section className="site-hero" aria-labelledby="site-title">
          <div className="site-container site-hero-grid">
            <div className="site-hero-copy">
              <h1 id="site-title">
                Plan projects on <em>shared boards.</em>
              </h1>
              <p>
                Assign tasks, share files and see updates as your team moves
                work across the board.
              </p>
              <div className="site-hero-actions">
                <Link
                  className="site-primary"
                  href={accountAccess ? '/signup' : '#demo'}
                >
                  {accountAccess ? 'Start a workspace' : 'Try the board'}{' '}
                  <span aria-hidden="true">→</span>
                </Link>
                <a className="site-secondary" href="#how-it-works">
                  How it works <span aria-hidden="true">↓</span>
                </a>
              </div>
              {!accountAccess && (
                <p className="site-access-note" role="status">
                  Try the sample board without an account. Sign-in is
                  unavailable on this instance.
                </p>
              )}
            </div>
            <BoardPreview />
          </div>
        </section>
        <section
          className="site-features site-container"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="site-section-heading">
            <div>
              <p className="site-section-label">THE WORK, ALL IN ONE PLACE</p>
              <h2 id="features-title">Less chasing. More doing.</h2>
            </div>
            <p>
              From the first idea to the final update, your team has a shared
              view of what matters.
            </p>
          </div>
          <div className="site-feature-grid">
            {features.map((feature) => (
              <article className="site-feature" key={feature.number}>
                <span className="site-feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <small>{feature.detail}</small>
              </article>
            ))}
          </div>
        </section>
        <section
          className="site-workflow"
          id="how-it-works"
          aria-labelledby="workflow-title"
        >
          <div className="site-container site-workflow-grid">
            <div>
              <p className="site-section-label">SIMPLE BY DESIGN</p>
              <h2 id="workflow-title">
                Bring the team in. Keep the work moving.
              </h2>
              <p>
                SyncSpace gives every teammate the right view and keeps the
                conversation close to the work.
              </p>
            </div>
            <ol>
              <li>
                <span>01</span>
                <div>
                  <strong>Create a workspace</strong>
                  <p>Give your team a shared home for projects and boards.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Plan the work</strong>
                  <p>
                    Organize tasks, owners, priorities, and due dates in one
                    view.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Move together</strong>
                  <p>
                    See updates, comments, activity, and teammates in real time.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="site-final site-container">
          <div>
            <p className="site-section-label">READY WHEN YOUR TEAM IS</p>
            <h2>A clearer way to work together.</h2>
            <p>
              Make room for the work that matters, and keep everyone moving in
              the same direction.
            </p>
          </div>
          <Link
            className="site-primary"
            href={accountAccess ? '/signup' : '#demo'}
          >
            {accountAccess ? 'Create your workspace' : 'Try the board'}{' '}
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-container">
          <span>
            <span className="site-footer-mark">S</span> SyncSpace
          </span>
          <p>Built for teams that move together.</p>
          <a
            href="https://github.com/minkoi007cs/collaborative_workspace"
            target="_blank"
            rel="noreferrer"
          >
            View source ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
