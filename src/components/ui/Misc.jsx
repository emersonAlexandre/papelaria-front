import React from 'react'
import styles from './Misc.module.css'

export function EmptyState({ icon = '📋', title, description }) {
  return (
    <div className={styles.empty}>
      <span className={styles.emptyIcon}>{icon}</span>
      <h3 className={styles.emptyTitle}>{title}</h3>
      {description && <p className={styles.emptyDesc}>{description}</p>}
    </div>
  )
}

export function LoadingSpinner({ size = 'md' }) {
  return (
    <div className={styles.spinnerWrap}>
      <span className={`${styles.spinner} ${styles[size]}`} />
    </div>
  )
}

export function Badge({ children, variant = 'default' }) {
  return <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
}

export function Stat({ label, value, sub }) {
  return (
    <div className={styles.stat}>
      <p className={styles.statLabel}>{label}</p>
      <p className={styles.statValue}>{value}</p>
      {sub && <p className={styles.statSub}>{sub}</p>}
    </div>
  )
}
