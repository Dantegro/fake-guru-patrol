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
          <h1 className="app-title">Market Integrity Desk</h1>
          <p className="app-meters" title="Fired at 0 trust: full career wipe">
            ${money} · trust {trust} · {formatGameTime(clock)}
          </p>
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
        <p>
          Fiction and satire only. Not financial, legal, or enforcement advice.
        </p>
      </footer>
    </div>
  );
}
