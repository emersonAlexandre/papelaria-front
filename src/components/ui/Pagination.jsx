import React from 'react'
import styles from './Pagination.module.css'

const PAGE_SIZE = 20

export default function Pagination({ count, page, onPageChange }) {
  const total = Math.ceil(count / PAGE_SIZE)
  if (total <= 1) return null

  const pages = Array.from({ length: total }, (_, i) => i + 1)

  return (
    <div className={styles.wrapper}>
      <span className={styles.info}>
        {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, count)} de {count}
      </span>
      <div className={styles.controls}>
        <button
          className={styles.btn}
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          ‹
        </button>
        {pages.map((p) => (
          <button
            key={p}
            className={`${styles.btn} ${p === page ? styles.active : ''}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          className={styles.btn}
          disabled={page === total}
          onClick={() => onPageChange(page + 1)}
        >
          ›
        </button>
      </div>
    </div>
  )
}
