import { useState } from 'react'
import {
  ArrowLeft,
  Compass,
  Plus,
  Pencil,
  Trash2,
  X,
  Building2,
  CheckCircle2,
  IndianRupee,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react'

const EMPTY_FORM = {
  name: '',
  board: 'CBSE',
  type: 'Private',
  area: '',
  location: 'Coimbatore, TN',
  address: '',
  grades: 'Pre-K – 12',
  annualFee: 85000,
  rating: 4.5,
  reviews: 100,
  studentTeacherRatio: '18:1',
  campusSize: '8 Acres',
  established: 2015,
  distanceKm: 3.0,
  phone: '+91 422 200 1100',
  email: 'admissions@school.edu.in',
  highlights: 'Smart Classrooms, Science Labs, Playground',
  description: '',
  image:
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
  admissionsOpen: true,
}

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function AdminDashboard({
  schools,
  onAddSchool,
  onUpdateSchool,
  onDeleteSchool,
  onBack,
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)

  const openAdd = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setModalOpen(true)
  }

  const openEdit = (school) => {
    setEditingId(school.id)
    setForm({
      ...school,
      highlights: Array.isArray(school.highlights)
        ? school.highlights.join(', ')
        : school.highlights || '',
    })
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return

    const payload = {
      ...form,
      name: form.name.trim(),
      area: form.area.trim() || 'Central',
      annualFee: Number(form.annualFee) || 0,
      rating: Math.min(5, Math.max(1, Number(form.rating) || 4.5)),
      reviews: Number(form.reviews) || 0,
      established: Number(form.established) || 2020,
      distanceKm: Number(form.distanceKm) || 1,
      highlights: form.highlights
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean),
    }

    if (editingId !== null) {
      onUpdateSchool({ ...payload, id: editingId })
    } else {
      onAddSchool({ ...payload, id: Date.now() })
    }
    setModalOpen(false)
  }

  const openCount = schools.filter((s) => s.admissionsOpen).length
  const avgFee =
    schools.length > 0
      ? Math.round(schools.reduce((sum, s) => sum + s.annualFee, 0) / schools.length)
      : 0
  const boardCount = new Set(schools.map((s) => s.board)).size

  return (
    <div className="min-h-screen bg-sky-50/40">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100/70"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to App
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold text-slate-900">
                School<span className="text-blue-600">Scout</span>{' '}
                <span className="text-xs font-semibold text-slate-500">Admin</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Add School
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Dashboard
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Manage Schools
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Add new schools, update details, or remove outdated listings.
          </p>
        </div>

        {/* Summary KPI Cards */}
        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total Schools
              </p>
              <Building2 className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              {schools.length}
            </p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Admissions Open
              </p>
              <CheckCircle2 className="h-4 w-4 text-sky-600" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{openCount}</p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Avg. Annual Fee
              </p>
              <IndianRupee className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              {formatFee(avgFee)}
            </p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Boards
              </p>
              <GraduationCap className="h-4 w-4 text-sky-600" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{boardCount}</p>
          </div>
        </section>

        {/* Schools Table */}
        <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-100/40">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="border-b border-blue-100 bg-sky-50/60 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">School</th>
                  <th className="px-4 py-3.5">Board</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Annual Fee</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {schools.map((school) => (
                  <tr key={school.id} className="hover:bg-blue-50/30">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={school.image}
                          alt={school.name}
                          className="h-10 w-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{school.name}</p>
                          <p className="text-xs text-slate-500">
                            {school.grades} • ★ {school.rating}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                        {school.board}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {school.area}, {school.location}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {formatFee(school.annualFee)}
                    </td>
                    <td className="px-4 py-3.5">
                      {school.admissionsOpen ? (
                        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
                          Open
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          Waitlist
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(school)}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete "${school.name}"?`)) {
                              onDeleteSchool(school.id)
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:border-rose-200 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {editingId !== null ? 'Edit School' : 'Add New School'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    School Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Board
                  </label>
                  <select
                    value={form.board}
                    onChange={(e) => setForm({ ...form, board: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  >
                    <option>CBSE</option>
                    <option>ICSE</option>
                    <option>IB</option>
                    <option>Cambridge</option>
                    <option>State Board</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    City / Location
                  </label>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Area
                  </label>
                  <input
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Annual Fee (INR)
                  </label>
                  <input
                    type="number"
                    value={form.annualFee}
                    onChange={(e) => setForm({ ...form, annualFee: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Full Address
                  </label>
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Phone
                  </label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Grades
                  </label>
                  <input
                    value={form.grades}
                    onChange={(e) => setForm({ ...form, grades: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Rating (1–5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Highlights (comma separated)
                  </label>
                  <input
                    value={form.highlights}
                    onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={form.admissionsOpen}
                    onChange={(e) =>
                      setForm({ ...form, admissionsOpen: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-blue-200 text-blue-600 focus:ring-blue-500"
                  />
                  Admissions currently open
                </label>
              </div>

              <div className="flex justify-end gap-2.5 border-t border-blue-50 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-200 hover:bg-blue-700"
                >
                  {editingId !== null ? 'Save Changes' : 'Add School'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
