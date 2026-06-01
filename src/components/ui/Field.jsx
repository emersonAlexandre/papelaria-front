import React, { forwardRef } from 'react'
import styles from './Field.module.css'

export const Field = forwardRef(function Field(
  { label, error, hint, required, children, ...props },
  ref
) {
  return (
    <div className={styles.field} {...props}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
})

export const Input = forwardRef(function Input({ error, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`${styles.input} ${error ? styles.inputError : ''}`}
      {...props}
    />
  )
})

export const Select = forwardRef(function Select({ error, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={`${styles.input} ${styles.select} ${error ? styles.inputError : ''}`}
      {...props}
    >
      {children}
    </select>
  )
})
