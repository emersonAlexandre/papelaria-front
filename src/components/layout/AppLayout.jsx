import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import styles from './AppLayout.module.css'

const NAV = [
  { to: '/vendas', key: 'vendas', label: 'Vendas', icon: '/icons/cash-register.svg' },
  { to: '/comissoes', key: 'comissoes', label: 'Comissões', icon: '/icons/calculator.svg' },
]

const ROUTE_TITLE = {
  '/vendas/nova': 'Nova Venda',
  '/vendas/editar': 'Alterar Venda',
  '/comissoes': 'Comissões',
  '/vendas': 'Vendas',
}

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [titleOverride, setTitleOverride] = useState(null)
  const location = useLocation()

  // Limpa o override sempre que a rota muda
  useEffect(() => { setTitleOverride(null) }, [location.pathname])

  const routeTitle =
    Object.entries(ROUTE_TITLE).find(([path]) => location.pathname.startsWith(path))?.[1] ?? 'Vendas'

  const title = titleOverride ?? routeTitle

  return (
    <div className={styles.shell}>
      {/* ── Top Bar ── */}
      <header className={styles.topbar}>
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          <img src="/icons/bars.svg" alt="" style={{ width: 24, height: 24 }} />
        </button>
        <img src="/logo-placeholder.svg" alt="Logo" className={styles.logo} />
        <div className={styles.topbarTitle}>{title}</div>
      </header>

      {/* ── Drawer overlay ── */}
      <main
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ── Side drawer ── */}
      <nav className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        {NAV.map((item, i) => {
          const isActive = location.pathname.startsWith(item.to)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={`${styles.drawerItem} ${isActive ? styles.drawerItemActive : ''} ${i ? styles.drawerItemGap : ''}`}
            >
              <img
                src={item.icon}
                alt=""
                style={{ width: 15, height: 15, flexShrink: 0 }}
              />
              <span className={styles.drawerLabel}>{item.label}</span>
              <svg
                width="8" height="13" viewBox="0 0 8 13" fill="none"
                style={{ marginLeft: 'auto', flexShrink: 0 }}
              >
                <path
                  d="M1 1l6 5.5L1 12"
                  stroke={isActive ? '#42474A' : '#DADADA'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </NavLink>
          )
        })}
      </nav>

      {/* ── Content ── */}
      <main className={styles.main}>
        <Outlet context={{ setPageTitle: setTitleOverride }} />
      </main>
    </div>
  )
}
