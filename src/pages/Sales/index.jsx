import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { salesApi } from '../../api'
import { usePaginated } from '../../hooks/usePaginated'
import { formatCurrency, formatDatetime } from '../../utils/format'
import { Table, Th, Td, Tr } from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Pagination from '../../components/ui/Pagination'
import { EmptyState, LoadingSpinner } from '../../components/ui/Misc'
import styles from './Sales.module.css'

/* ── Sub-tabela de itens (linha colapsável) ── */
function SaleItemsRow({ saleData }) {
  const items = saleData.items ?? []
  const totalQty = items.reduce((s, i) => s + Number(i.quantity ?? 0), 0)
  const totalValue = Number(saleData.total_value ?? 0)
  const totalCommission = items.reduce((s, i) => s + Number((i.subtotal * (i.product_detail.commission_percentage / 100)) ?? 0), 0)

  const cell = (txt, bold, align) => (
    <div style={{
      fontFamily: 'Roboto, sans-serif',
      fontWeight: bold ? 700 : 400,
      fontSize: 16,
      color: '#000',
      textAlign: align || 'left',
    }}>{txt}</div>
  )

  return (
    <div className={styles.expandedContent}>
      <div className={styles.innerGrid + ' ' + styles.innerHeader}>
        {cell('Produtos/Serviço', true)}
        {cell('Quantidade', true, 'center')}
        {cell('Preço unitário', true, 'center')}
        {cell('Total do Produto', true, 'center')}
        {cell('% de Comissão', true, 'center')}
        {cell('Comissão', true, 'right')}
      </div>
      {items.map((item, i) => (
        <div key={i} className={styles.innerGrid + ' ' + styles.innerRow}>
          {cell(item.product_detail.description)}
          {cell(item.quantity, false, 'center')}
          {cell(item.product_detail.unit_price ? formatCurrency(item.product_detail.unit_price) : '—', false, 'center')}
          {cell(item.subtotal ? formatCurrency(item.subtotal) : '—', false, 'center')}
          {cell(item.product_detail.commission_percentage != null ? `${item.product_detail.commission_percentage}%` : '—', false, 'center')}
          {cell(item.product_detail.commission_percentage ? formatCurrency(item.subtotal * (item.product_detail.commission_percentage / 100)) : '—', false, 'right')}
        </div>
      ))}
      <div className={styles.innerGrid + ' ' + styles.innerFooter}>
        {cell('Total da Venda', true)}
        {cell(String(totalQty), true, 'center')}
        {cell('', true, 'center')}
        {cell(formatCurrency(totalValue), true, 'center')}
        {cell('', true, 'center')}
        {cell(totalCommission > 0 ? formatCurrency(totalCommission) : '—', true, 'right')}
      </div>
    </div>
  )
}

/* ── Página de listagem ── */
export default function SalesPage() {
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [expanded, setExpanded] = useState(new Set())
  const [itemsCache, setItemsCache] = useState({})
  const [itemsLoading, setItemsLoading] = useState(new Set())

  const fetcher = useCallback((params) => salesApi.list(params), [])

  const { data: sales, count, page, setPage, loading, refresh } =
    usePaginated(fetcher, { ordering: '-invoice_number' })

  const handleDelete = async () => {
    try {
      await salesApi.delete(deleteTarget.id)
      toast.success('Venda removida.')
      setDeleteTarget(null)
      refresh()
    } catch {
      toast.error('Não foi possível remover a venda.')
    }
  }

  const toggleExpand = async (saleId) => {
    const isOpen = expanded.has(saleId)
    setExpanded((prev) => {
      const next = new Set(prev)
      isOpen ? next.delete(saleId) : next.add(saleId)
      return next
    })
    if (!isOpen && !itemsCache[saleId]) {
      setItemsLoading((prev) => new Set([...prev, saleId]))
      try {
        const { data } = await salesApi.get(saleId)
        setItemsCache((prev) => ({ ...prev, [saleId]: data }))
      } catch {
        toast.error('Erro ao carregar itens da venda.')
        setExpanded((prev) => { const n = new Set(prev); n.delete(saleId); return n })
      } finally {
        setItemsLoading((prev) => { const n = new Set(prev); n.delete(saleId); return n })
      }
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>

        <div className={styles.sectionHeader}>
          <h2 className={styles.h2}>Vendas Realizadas</h2>
          <Button onClick={() => navigate('/vendas/nova')}>Inserir nova Venda</Button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : sales.length === 0 ? (
          <EmptyState
            title="Nenhuma venda encontrada"
            description="Comece registrando a primeira venda."
          />
        ) : (
          <>
            <Table>
              <thead>
                <tr>
                  <Th style={{ width: 118 }}>Nota Fiscal</Th>
                  <Th>Cliente</Th>
                  <Th>Vendedor</Th>
                  <Th>Data da Venda</Th>
                  <Th style={{ textAlign: 'right' }}>Valor Total</Th>
                  <Th style={{ width: 150, textAlign: 'right' }}>Opções</Th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => {
                  const isOpen = expanded.has(sale.id)
                  const isLoadingItem = itemsLoading.has(sale.id)
                  return (
                    <React.Fragment key={sale.id}>
                      <Tr>
                        <Td>{sale.invoice_number}</Td>
                        <Td>{sale.customer_name}</Td>
                        <Td>{sale.salesperson_name}</Td>
                        <Td>{formatDatetime(sale.sold_at)}</Td>
                        <Td style={{ textAlign: 'right' }}>
                          {formatCurrency(sale.total_value)}
                        </Td>
                        <Td style={{ textAlign: 'right' }}>
                          <div className={styles.rowActions}>
                            <button
                              className={styles.linkBtn}
                              onClick={() => toggleExpand(sale.id)}
                              disabled={isLoadingItem}
                            >
                              {isLoadingItem ? 'Carregando…' : isOpen ? 'Fechar' : 'Ver itens'}
                            </button>
                            <span
                              role="button"
                              tabIndex={0}
                              title="Editar"
                              className={styles.iconAction}
                              onClick={() => navigate(`/vendas/editar/${sale.id}`)}
                              onKeyDown={(e) => e.key === 'Enter' && navigate(`/vendas/editar/${sale.id}`)}
                            >
                              <img src="/icons/edit.svg" alt="Editar" style={{ width: 18, height: 18 }} />
                            </span>
                            <span
                              role="button"
                              tabIndex={0}
                              title="Remover"
                              className={styles.iconAction}
                              onClick={() => setDeleteTarget(sale)}
                              onKeyDown={(e) => e.key === 'Enter' && setDeleteTarget(sale)}
                            >
                              <img src="/icons/trash.svg" alt="Remover" style={{ width: 17, height: 17 }} />
                            </span>
                          </div>
                        </Td>
                      </Tr>

                      {isOpen && (
                        <tr>
                          <td colSpan={6} style={{ padding: 0 }}>
                            {isLoadingItem ? (
                              <div className={styles.expandedLoading}>Carregando itens…</div>
                            ) : itemsCache[sale.id] ? (
                              <SaleItemsRow saleData={itemsCache[sale.id]} />
                            ) : null}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )
                })}
              </tbody>
            </Table>
            <Pagination count={count} page={page} onPageChange={setPage} />
          </>
        )}
      </div>

      {/* Modal remover venda */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Remover Venda"
        size="sm"
      >
        <div className={styles.deleteBody}>
          Deseja remover esta venda?
        </div>
        <div className={styles.deleteFooter}>
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Não</Button>
          <Button onClick={handleDelete}>Sim</Button>
        </div>
      </Modal>
    </div>
  )
}
