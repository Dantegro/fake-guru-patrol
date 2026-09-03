import { NavLink, Outlet } from 'react-router-dom';
import { NAV_ITEMS } from '../routes';
import { useInvestigation } from '../investigation/InvestigationContext';
import { formatGameTime } from '../case';

export function AppLayout() {
  const { money, trust, clock } = useInvestigation();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <p className="app-eyebrow">Guru Patrol</p>
          <span className="app-meters">
            <span className="meter-cash">${money}</span>
            <span className="meter-trust" title="0 trust is a career wipe">
              <span className="meter-trust-label">Trust</span>
              <span className="trust-track">
                <span className="trust-fill" style={{ width: `${trust}%` }} />
              </span>
            </span>
            <time className="meter-clock">{formatGameTime(clock)}</time>
          </span>
        </div>
        <nav className="app-nav" aria-label="Investigation screens">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link--active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Fiction and satire. Not advice.</p>
      </footer>
    </div>
  );
}
