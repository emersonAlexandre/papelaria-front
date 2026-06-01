import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, useOutletContext } from 'react-router-dom'
import toast from 'react-hot-toast'
import { salesApi, customersApi, salespersonsApi, productsApi } from '../../api'
import { formatCurrency } from '../../utils/format'
import { LoadingSpinner } from '../../components/ui/Misc'
import Button from '../../components/ui/Button'
import styles from './SalesCadastro.module.css'

export default function SalesCadastroPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { setPageTitle } = useOutletContext() ?? {}

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Dados de referência
  const [customers, setCustomers] = useState([])
  const [salespersons, setSalespersons] = useState([])
  const [products, setProducts] = useState([])

  // Dados do formulário]
  const [soldAt, setSoldAt] = useState(new Date().toISOString().slice(0, 16))
  const [customerId, setCustomerId] = useState('')
  const [salespersonId, setSalespersonId] = useState('')
  const [items, setItems] = useState([])
  // { productId, name, unitPrice, quantity }

  // Controle de adição de produto
  const [selectedProduct, setSelectedProduct] = useState('')
  const [addQty, setAddQty] = useState('1')

  useEffect(() => {
    const refPromise = Promise.all([
      customersApi.list({ page_size: 1000 }),
      salespersonsApi.list({ page_size: 1000 }),
      productsApi.list({ page_size: 1000 }),
    ])

    if (isEdit) {
      Promise.all([refPromise, salesApi.get(id)])
        .then(([[c, s, p], sale]) => {
          const prods = p.data.results
          setCustomers(c.data.results)
          setSalespersons(s.data.results)
          setProducts(prods)

          const d = sale.data
          setPageTitle?.(`Alterar Venda - N° ${d.invoice_number}`)
          setSoldAt(d.sold_at.slice(0, 16))
          setCustomerId(String(d.customer))
          setSalespersonId(String(d.salesperson))
          setItems(
            (d.items ?? []).map((item) => {
              const prod = prods.find((p) => String(p.id) === String(item.product))
              return {
                productId: String(item.product),
                name: prod ? `${prod.code} — ${prod.description}` : `Produto #${item.product}`,
                unitPrice: prod ? Number(prod.unit_price) : 0,
                quantity: item.quantity,
              }
            })
          )
          setLoading(false)
        })
        .catch(() => { toast.error('Erro ao carregar venda.'); navigate('/vendas') })
    } else {
      refPromise
        .then(([c, s, p]) => {
          setCustomers(c.data.results)
          setSalespersons(s.data.results)
          setProducts(p.data.results)
          setLoading(false)
        })
        .catch(() => { toast.error('Erro ao carregar dados.'); navigate('/vendas') })
    }
  }, [id])

  const total = items.reduce((s, i) => s + i.unitPrice * Number(i.quantity), 0)

  const addItem = () => {
    if (!selectedProduct) return
    const prod = products.find((p) => String(p.id) === selectedProduct)
    if (!prod) return
    const qty = Math.max(1, parseInt(addQty, 10) || 1)
    setItems((prev) => [...prev, {
      productId: String(prod.id),
      name: `${prod.code} — ${prod.description}`,
      unitPrice: Number(prod.unit_price),
      quantity: qty,
    }])
    setSelectedProduct('')
    setAddQty('1')
  }

  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx))

  const handleSubmit = async () => {
    if (!salespersonId) { toast.error('Selecione um vendedor.'); return }
    if (!customerId) { toast.error('Selecione um cliente.'); return }
    if (items.length === 0) { toast.error('Adicione ao menos um produto.'); return }

    setSubmitting(true)
    try {
      const payload = {
        sold_at: soldAt,
        customer: Number(customerId),
        salesperson: Number(salespersonId),
        items: items.map((i) => ({ product: Number(i.productId), quantity: Number(i.quantity) })),
      }
      if (isEdit) {
        await salesApi.update(id, payload)
        toast.success('Venda atualizada com sucesso!')
      } else {
        await salesApi.create(payload)
        toast.success('Venda registrada com sucesso!')
      }
      navigate('/vendas')
    } catch (err) {
      const detail = err.response?.data
      toast.error(typeof detail === 'string' ? detail : 'Erro ao salvar venda.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className={styles.loadingWrap}><LoadingSpinner /></div>
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* ═══════════════════════════════
            Painel esquerdo — Produtos
        ═══════════════════════════════ */}
        <div className={styles.leftPanel}>
          <h2 className={styles.panelTitle}>Produtos</h2>

          {/* Linha de busca + adicionar */}
          <div className={styles.searchRow}>
            <div className={styles.searchField}>
              <div className={styles.fieldLabel}>
                Buscar pelo código de barras ou descrição
              </div>
              <select
                className={styles.selectInput}
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
              >
                <option value="">Selecione um produto</option>
                {products.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.code} — {p.description} ({formatCurrency(p.unit_price)})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.qtyField}>
              <div className={styles.fieldLabel}>Quantidade de itens</div>
              <input
                className={styles.textInput}
                type="number"
                min="1"
                value={addQty}
                onChange={(e) => setAddQty(e.target.value)}
                placeholder="0"
              />
            </div>

            <Button
              onClick={addItem}
              disabled={!selectedProduct}
            >
              Adicionar
            </Button>
          </div>

          {/* Cabeçalho da tabela de produtos */}
          <div className={styles.tableHeader}>
            <div className={styles.thCell}>Produtos/Serviço</div>
            <div className={styles.thCell} style={{ textAlign: 'center' }}>Quantidade</div>
            <div className={styles.thCell} style={{ textAlign: 'right' }}>Preço unitário</div>
            <div className={styles.thCell} style={{ textAlign: 'right' }}>Total</div>
            <div />
          </div>

          {items.length === 0 ? (
            <div className={styles.emptyItems}>Nenhum produto adicionado ainda.</div>
          ) : (
            items.map((item, idx) => (
              <div key={idx} className={styles.tableRow}>
                <div className={styles.tdCell}>{item.name}</div>
                <div className={styles.tdCell} style={{ textAlign: 'center' }}>{item.quantity}</div>
                <div className={styles.tdCell} style={{ textAlign: 'right' }}>{formatCurrency(item.unitPrice)}</div>
                <div className={styles.tdCell} style={{ textAlign: 'right' }}>{formatCurrency(item.unitPrice * Number(item.quantity))}</div>
                <div>
                  <Button className={styles.removeBtn} onClick={() => removeItem(idx)}>
                    <img src="/icons/trash.svg" alt="Remover" style={{ width: 17, height: 17 }} />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ── Divisor vertical ── */}
        <div className={styles.divider} />

        {/* ═══════════════════════════════
            Painel direito — Dados da venda
        ═══════════════════════════════ */}
        <div className={styles.rightPanel}>
          <h2 className={styles.panelTitle}>Dados da venda</h2>

          <div className={styles.fieldLabel}>Data e Hora da Venda</div>
          <input
            className={styles.textInput}
            type="datetime-local"
            value={soldAt}
            onChange={(e) => setSoldAt(e.target.value)}
          />

          <div className={styles.spacer} />
          <div className={styles.fieldLabel}>Escolha um vendedor</div>
          <select
            className={styles.selectInput}
            value={salespersonId}
            onChange={(e) => setSalespersonId(e.target.value)}
          >
            <option value="">Selecione o nome</option>
            {salespersons.map((s) => (
              <option key={s.id} value={String(s.id)}>{s.name}</option>
            ))}
          </select>

          <div className={styles.spacer} />
          <div className={styles.fieldLabel}>Escolha um cliente</div>
          <select
            className={styles.selectInput}
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          >
            <option value="">Selecione o nome</option>
            {customers.map((c) => (
              <option key={c.id} value={String(c.id)}>{c.name}</option>
            ))}
          </select>

          <div className={styles.totalSpacer} />

          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Valor total da venda:</span>
            <span className={styles.totalValue}>{formatCurrency(total)}</span>
          </div>

          <div className={styles.actionRow}>
            <Button onClick={() => navigate('/vendas')}>
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={submitting || items.length === 0 || !salespersonId || !customerId}
            >
              {submitting ? 'Salvando…' : isEdit ? 'Salvar' : 'Finalizar'}
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}
