import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { commissionsApi } from '../../api'
import { formatCurrency, toISODate } from '../../utils/format'
import { Table, Th, Td, Tr } from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import { Field, Input } from '../../components/ui/Field'
import { LoadingSpinner, EmptyState } from '../../components/ui/Misc'
import styles from './Commissions.module.css'

const today = toISODate(new Date())
const firstOfMonth = `${today.slice(0, 7)}-01`

export default function CommissionsPage() {
  const [startDate, setStartDate] = useState(firstOfMonth)
  const [endDate, setEndDate] = useState(today)
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleFetch = async () => {
    if (!startDate || !endDate) { toast.error('Preencha as duas datas.'); return }
    if (startDate > endDate) { toast.error('A data inicial não pode ser posterior à final.'); return }

    setLoading(true)
    try {
      const { data } = await commissionsApi.report({ start_date: startDate, end_date: endDate })
      setReport(data)
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Erro ao buscar relatório.')
    } finally {
      setLoading(false)
    }
  }

  const pad = (id) => String(id).padStart(3, '0')

  return (
    <div className={styles.page}>
      <div className={styles.content}>

        {/* Cabeçalho: h2 + filtros */}
        <div className={styles.sectionHeader}>
          <h2 className={styles.h2}>Relatório de Comissões</h2>
          <div className={styles.filters}>
            <Field>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{ width: 180 }}
              />
            </Field>
            <Field>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{ width: 180 }}
              />
            </Field>
            <Button
              variant="secondary"
              onClick={handleFetch}
              loading={loading}
              style={{ padding: '11px 14px' }}
            >
              🔍
            </Button>
          </div>
        </div>

        {/* Resultados */}
        {loading ? (
          <LoadingSpinner />
        ) : report ? (
          report.salespersons.length === 0 ? (
            <EmptyState
              title="Sem resultados"
              description="Nenhuma venda encontrada neste período."
            />
          ) : (
            <Table>
              <thead>
                <tr>
                  <Th style={{ width: 120 }}>Cód.</Th>
                  <Th>Vendedor</Th>
                  <Th style={{ textAlign: 'center' }}>Total de Vendas</Th>
                  <Th style={{ textAlign: 'right' }}>Total de Comissões</Th>
                </tr>
              </thead>
              <tbody>
                {report.salespersons.map((sp) => (
                  <Tr key={sp.id}>
                    <Td>{pad(sp.id)}</Td>
                    <Td>{sp.name}</Td>
                    <Td style={{ textAlign: 'center' }}>{sp.total_sales ?? '—'}</Td>
                    <Td style={{ textAlign: 'right' }}>{formatCurrency(sp.total_commission)}</Td>
                  </Tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} className={styles.footerLabel}>
                    Total de Comissões do Período
                  </td>
                  <td className={styles.footerValue}>
                    {formatCurrency(report.grand_total)}
                  </td>
                </tr>
              </tfoot>
            </Table>
          )
        ) : (
          <div className={styles.placeholder}>
            Para visualizar o relatório, selecione um período nos campos acima.
          </div>
        )}
      </div>
    </div>
  )
}
