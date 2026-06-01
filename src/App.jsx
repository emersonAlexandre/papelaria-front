import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import SalesPage from './pages/Sales'
import SalesCadastroPage from './pages/SalesCadastro'
import CommissionsPage from './pages/Commissions'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/vendas" replace />} />
        <Route path="vendas"              element={<SalesPage />} />
        <Route path="vendas/nova"         element={<SalesCadastroPage />} />
        <Route path="vendas/editar/:id"   element={<SalesCadastroPage />} />
        <Route path="comissoes"           element={<CommissionsPage />} />
      </Route>
    </Routes>
  )
}
