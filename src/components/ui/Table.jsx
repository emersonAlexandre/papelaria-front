import React from 'react'
import styles from './Table.module.css'

export function Table({ children, ...props }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table} {...props}>{children}</table>
    </div>
  )
}

export function Th({ children, sortable, sorted, dir, onSort, ...props }) {
  return (
    <th
      className={`${styles.th} ${sortable ? styles.sortable : ''} ${sorted ? styles.sorted : ''}`}
      onClick={sortable ? onSort : undefined}
      {...props}
    >
      {children}
      {sortable && (
        <span className={styles.sortIcon}>
          {sorted ? (dir === 'asc' ? '↑' : '↓') : '↕'}
        </span>
      )}
    </th>
  )
}

export function Td({ children, ...props }) {
  return <td className={styles.td} {...props}>{children}</td>
}

export function Tr({ children, onClick, ...props }) {
  return (
    <tr
      className={`${styles.tr} ${onClick ? styles.clickable : ''}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </tr>
  )
}
