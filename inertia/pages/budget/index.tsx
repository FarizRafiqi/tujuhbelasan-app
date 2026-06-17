import { useState } from 'react'
import { Form } from '@adonisjs/inertia/react'
import { Wallet, Plus, Trash2, HelpCircle, ArrowUpRight, ArrowDownRight, CheckCircle2, AlertCircle } from 'lucide-react'

type Budget = {
  id: number
  type: string // 'income' | 'expense'
  category: string
  itemName: string
  qty: number
  unit: string
  price: any
  totalPrice: any
  realizedPrice: any
  status: string // 'planned' | 'realized'
}

type BudgetSummary = {
  totalPlannedIncome: number
  totalRealizedIncome: number
  totalPlannedExpense: number
  totalRealizedExpense: number
  balance: number
}

type BudgetIndexProps = {
  budgets: Budget[]
  summary: BudgetSummary
  user?: any
}

export default function BudgetIndex({
  budgets,
  summary,
  user,
}: BudgetIndexProps) {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [filterType, setFilterType] = useState<string>('all')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const incomeRealizationPct = summary.totalPlannedIncome > 0
    ? Math.min(Math.round((summary.totalRealizedIncome / summary.totalPlannedIncome) * 100), 100)
    : 0

  const expenseRealizationPct = summary.totalPlannedExpense > 0
    ? Math.min(Math.round((summary.totalRealizedExpense / summary.totalPlannedExpense) * 100), 100)
    : 0

  const filteredBudgets = budgets.filter((b) => {
    if (filterType === 'all') return true
    return b.type === filterType
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <header className="pb-4 border-b border-[#e2e2e2]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.15em] mb-2 block">
              Laporan Keuangan
            </span>
            <h1 className="font-serif font-bold text-4xl text-on-surface">RAB Keuangan</h1>
            <p className="text-secondary text-sm font-medium mt-1">
              Pantau estimasi anggaran belanja serta realisasi dana perayaan kemerdekaan secara transparan.
            </p>
          </div>
          {user && (
            <button
              onClick={() => setIsAddOpen(!isAddOpen)}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-sm shadow-md transition-all shrink-0"
            >
              <Plus className="w-4 h-4" /> Tambah Transaksi
            </button>
          )}
        </div>
      </header>

      {/* Metrics Summary Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Pemasukan */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-5">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] block mb-1">
                Pemasukan (Donasi / Sponsor)
              </span>
              <span className="font-serif text-2xl font-bold text-emerald-600 block">
                {formatCurrency(summary.totalRealizedIncome)}
              </span>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-2 pt-1 border-t border-surface-container">
            <div className="flex justify-between text-[10px] text-secondary font-bold uppercase">
              <span>Target: {formatCurrency(summary.totalPlannedIncome)}</span>
              <span>{incomeRealizationPct}%</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${incomeRealizationPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Card 2: Pengeluaran */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-5">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] block mb-1">
                Pengeluaran (Belanja)
              </span>
              <span className="font-serif text-2xl font-bold text-primary block">
                {formatCurrency(summary.totalRealizedExpense)}
              </span>
            </div>
            <div className="p-3 bg-red-50 text-primary rounded-lg border border-red-100">
              <ArrowDownRight className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-2 pt-1 border-t border-surface-container">
            <div className="flex justify-between text-[10px] text-secondary font-bold uppercase">
              <span>Target: {formatCurrency(summary.totalPlannedExpense)}</span>
              <span>{expenseRealizationPct}%</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${expenseRealizationPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Card 3: Saldo Kas */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[160px]">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] block mb-1">
                Sisa Saldo Kas Aktual
              </span>
              <span className={`font-serif text-2xl font-bold leading-none ${summary.balance >= 0 ? 'text-amber-600' : 'text-primary'}`}>
                {formatCurrency(summary.balance)}
              </span>
            </div>
            <div className={`p-3 rounded-lg border ${summary.balance >= 0 ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-red-50 text-primary border-red-100'}`}>
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="text-[9px] text-secondary font-bold uppercase tracking-wider mt-4 pt-2 border-t border-surface-container flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Realisasi Masuk &bull; Realisasi Belanja</span>
          </div>
        </div>
      </section>

      {/* Add Transaction Form (Admin/Panitia only) */}
      {user && isAddOpen && (
        <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
          <h2 className="text-base font-serif font-bold text-on-surface mb-6 flex items-center gap-2">
            💸 Form Tambah Anggaran & Transaksi Baru
          </h2>

          <Form route="budget.store" onSuccess={() => setIsAddOpen(false)}>
            {({ errors, processing }) => (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Type */}
                <div>
                  <label htmlFor="type" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Jenis Anggaran
                  </label>
                  <select
                    name="type"
                    id="type"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="income">Pemasukan (Uang Masuk)</option>
                    <option value="expense">Pengeluaran (Uang Belanja)</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="category" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Kategori
                  </label>
                  <select
                    name="category"
                    id="category"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <optgroup label="Kategori Pemasukan">
                      <option value="Donasi Warga">Donasi Warga (Kas)</option>
                      <option value="Sponsor">Sponsorship</option>
                      <option value="Kas RT/RW">Kas RT/RW</option>
                      <option value="Donatur">Donatur Luar</option>
                    </optgroup>
                    <optgroup label="Kategori Pengeluaran">
                      <option value="Kesekretariatan">Kesekretariatan (Kertas, Proposal, dll)</option>
                      <option value="Perlengkapan">Perlengkapan Lomba & Panggung</option>
                      <option value="Hadiah">Hadiah & Doorprize</option>
                      <option value="Konsumsi">Konsumsi Panitia & Warga</option>
                      <option value="Panggung & Sound">Panggung & Sound System</option>
                      <option value="Dokumentasi & Dekor">Dokumentasi & Dekorasi</option>
                      <option value="Lain-lain">Lain-lain</option>
                    </optgroup>
                  </select>
                </div>

                {/* Item Name */}
                <div>
                  <label htmlFor="itemName" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Nama Transaksi / Item
                  </label>
                  <input
                    type="text"
                    name="itemName"
                    id="itemName"
                    required
                    placeholder="misal: Sewa Tenda Utama"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                  {errors.itemName && <p className="text-[10px] text-red-600 mt-1">⚠️ {errors.itemName}</p>}
                </div>

                {/* Qty */}
                <div>
                  <label htmlFor="qty" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Jumlah (Qty)
                  </label>
                  <input
                    type="number"
                    name="qty"
                    id="qty"
                    required
                    defaultValue={1}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Unit */}
                <div>
                  <label htmlFor="unit" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Satuan
                  </label>
                  <input
                    type="text"
                    name="unit"
                    id="unit"
                    required
                    defaultValue="pcs"
                    placeholder="pcs, box, paket"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Price */}
                <div>
                  <label htmlFor="price" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Harga Satuan (Rp)
                  </label>
                  <input
                    type="number"
                    name="price"
                    id="price"
                    required
                    placeholder="Harga satuan"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Realized Price */}
                <div>
                  <label htmlFor="realizedPrice" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Harga Realisasi (Opsional)
                  </label>
                  <input
                    type="number"
                    name="realizedPrice"
                    id="realizedPrice"
                    placeholder="Harga yang sudah terbayar"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                {/* Status */}
                <div>
                  <label htmlFor="status" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Status Realisasi
                  </label>
                  <select
                    name="status"
                    id="status"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="planned">Rencana (Planned)</option>
                    <option value="realized">Terealisasi (Realized)</option>
                  </select>
                </div>

                <div className="sm:col-span-3 flex justify-end gap-2 pt-4 border-t border-[#e2e2e2]">
                  <button
                    type="button"
                    onClick={() => setIsAddOpen(false)}
                    className="px-5 py-2.5 rounded-lg border border-[#e2e2e2] text-secondary hover:bg-surface-container font-bold text-xs transition-all"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={processing}
                    className="px-6 py-2.5 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs transition-all disabled:opacity-55"
                  >
                    {processing ? 'Menyimpan...' : 'Simpan Transaksi'}
                  </button>
                </div>
              </div>
            )}
          </Form>
        </div>
      )}

      {/* Transaction List and Table */}
      <div className="bg-white rounded-xl border border-[#e2e2e2] p-6 shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container pb-4">
          <h2 className="font-serif font-bold text-xl text-on-surface">
            📋 Rincian Transaksi Anggaran
          </h2>

          {/* Tab Filters */}
          <div className="flex bg-surface-container rounded-lg p-1 text-xs font-bold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-1.5 rounded-md transition-all ${
                filterType === 'all' 
                  ? 'bg-white shadow-sm text-on-surface' 
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setFilterType('income')}
              className={`px-4 py-1.5 rounded-md transition-all ${
                filterType === 'income' 
                  ? 'bg-white shadow-sm text-emerald-600' 
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              Pemasukan
            </button>
            <button
              onClick={() => setFilterType('expense')}
              className={`px-4 py-1.5 rounded-md transition-all ${
                filterType === 'expense' 
                  ? 'bg-white shadow-sm text-primary' 
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              Pengeluaran
            </button>
          </div>
        </div>

        {filteredBudgets.length === 0 ? (
          <div className="text-center py-16 text-secondary">
            <HelpCircle className="w-12 h-12 mx-auto mb-3 text-secondary opacity-50" />
            <p className="font-bold text-sm">Tidak ada catatan transaksi anggaran.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary uppercase tracking-wider">
                  <th className="py-3.5 px-4">Jenis</th>
                  <th className="py-3.5 px-4">Kategori</th>
                  <th className="py-3.5 px-4">Nama Item</th>
                  <th className="py-3.5 px-2 text-center">Jumlah</th>
                  <th className="py-3.5 px-4 text-right">Harga Satuan</th>
                  <th className="py-3.5 px-4 text-right">Total Rencana</th>
                  <th className="py-3.5 px-4 text-center">Realisasi</th>
                  {user && <th className="py-3.5 px-4 text-center w-16">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e2e2] font-semibold text-on-surface">
                {filteredBudgets.map((b) => (
                  <tr key={b.id} className="hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider border ${
                        b.type === 'income'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                          : 'bg-red-50 text-primary border-red-100'
                      }`}>
                        {b.type === 'income' ? 'Masuk' : 'Belanja'}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-on-surface">{b.category}</td>
                    <td className="py-4 px-4 text-secondary font-medium">{b.itemName}</td>
                    <td className="py-4 px-2 text-center text-secondary font-medium">
                      {b.qty} {b.unit}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-secondary">
                      {formatCurrency(Number(b.price))}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-on-surface font-bold">
                      {formatCurrency(Number(b.totalPrice))}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        b.status === 'realized'
                          ? 'bg-emerald-100/60 text-emerald-800'
                          : 'bg-amber-100/60 text-amber-800'
                      }`}>
                        {b.status === 'realized' ? (
                          <><CheckCircle2 className="w-3 h-3 text-emerald-600" /> Terealisasi</>
                        ) : (
                          'Rencana'
                        )}
                      </span>
                    </td>
                    {user && (
                      <td className="py-4 px-4 text-center">
                        <Form route="budget.destroy" routeParams={{ id: b.id }}>
                          {({ processing }) => (
                            <button
                              type="submit"
                              disabled={processing}
                              className="p-1 rounded bg-white hover:bg-red-50 text-secondary hover:text-primary border border-transparent hover:border-red-100 transition-colors disabled:opacity-50"
                              onClick={(e) => {
                                if (!confirm(`Apakah Anda yakin ingin menghapus "${b.itemName}"?`)) {
                                  e.preventDefault()
                                }
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </Form>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
