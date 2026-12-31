import { useState } from 'react'
import {
  ArrowLeft,
  Compass,
  Heart,
  Scale,
  Trash2,
  MapPin,
  Star,
  Phone,
  ArrowUpRight,
  StickyNote,
  CheckCircle2,
} from 'lucide-react'

const STATUS_OPTIONS = [
  'Interested',
  'Tour Scheduled',
  'Applied',
  'Waitlisted',
]

const STATUS_STYLES = {
  Interested: 'bg-blue-50 text-blue-700 border-blue-200',
  'Tour Scheduled': 'bg-sky-50 text-sky-700 border-sky-200',
  Applied: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Waitlisted: 'bg-amber-50 text-amber-700 border-amber-200',
}

const META_STORAGE_KEY = 'schoolscout_shortlist_meta'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function ShortlistPage({
  allSchools,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onViewDetails,
  onOpenCompare,
  onClearShortlist,
  onBack,
}) {
  const [meta, setMeta] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(META_STORAGE_KEY)) || {}
    } catch {
      return {}
    }
  })

  const updateMeta = (schoolId, patch) => {
    setMeta((prev) => {
      const next = {
        ...prev,
        [schoolId]: {
          status: 'Interested',
          note: '',
          ...(prev[schoolId] || {}),
          ...patch,
        },
      }
      localStorage.setItem(META_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const savedSchools = allSchools.filter((s) => savedIds.includes(s.id))
  const appliedCount = savedSchools.filter(
    (s) => (meta[s.id]?.status || 'Interested') === 'Applied'
  ).length
  const tourCount = savedSchools.filter(
    (s) => (meta[s.id]?.status || 'Interested') === 'Tour Scheduled'
  ).length
  const overallProgress =
    savedSchools.length === 0
      ? 0
      : Math.round(
          savedSchools.reduce((sum, s) => {
            const st = meta[s.id]?.status || 'Interested'
            const idx = STATUS_OPTIONS.indexOf(st)
            return sum + ((idx >= 0 ? idx + 1 : 1) / STATUS_OPTIONS.length) * 100
          }, 0) / savedSchools.length
        )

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
              Browse Schools
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold text-slate-900">
                School<span className="text-blue-600">Scout</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedSchools.length > 0 && (
              <button
                type="button"
                onClick={onClearShortlist}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              disabled={compareIds.length === 0}
              onClick={onOpenCompare}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              <Scale className="h-4 w-4" />
              Compare ({compareIds.length})
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading + Summary */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <Heart className="h-3.5 w-3.5 fill-current" />
              Shortlist Manager
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Your Shortlisted Schools
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track application statuses, add personal notes, and compare your top choices.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="rounded-xl border border-blue-100 bg-white px-4 py-2 text-center shadow-sm">
              <p className="text-lg font-extrabold text-blue-700">{savedSchools.length}</p>
              <p className="text-[11px] font-medium text-slate-500">Total Saved</p>
            </div>
            <div className="rounded-xl border border-blue-100 bg-white px-4 py-2 text-center shadow-sm">
              <p className="text-lg font-extrabold text-sky-700">{tourCount}</p>
              <p className="text-[11px] font-medium text-slate-500">Tours Planned</p>
            </div>
            <div className="rounded-xl border border-blue-100 bg-white px-4 py-2 text-center shadow-sm">
              <p className="text-lg font-extrabold text-emerald-700">{appliedCount}</p>
              <p className="text-[11px] font-medium text-slate-500">Applied</p>
            </div>
          </div>
        </div>

        {savedSchools.length > 0 ? (
          <div className="space-y-4">
            {/* Overall Admission Progress Tracker */}
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-bold text-slate-900">
                  Overall Admission Progress
                </span>
                <span className="font-extrabold text-blue-700">
                  {overallProgress}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Click any stage below on a school card to update its admission progress.
              </p>
            </div>

            {savedSchools.map((school) => {
              const entry = meta[school.id] || { status: 'Interested', note: '' }
              const isCompared = compareIds.includes(school.id)
              return (
                <article
                  key={school.id}
                  className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    {/* School Info */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      <img
                        src={school.image}
                        alt={school.name}
                        className="h-28 w-full shrink-0 rounded-xl object-cover sm:w-40"
                      />
                      <div>
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                            {school.board}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                              STATUS_STYLES[entry.status] || STATUS_STYLES.Interested
                            }`}
                          >
                            {entry.status}
                          </span>
                          {school.admissionsOpen && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Admissions Open
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg font-extrabold text-slate-900">
                          {school.name}
                        </h2>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-blue-500" />
                          {school.area}, {school.location} • {school.distanceKm} km away
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {school.rating} ({school.reviews})
                          </span>
                          <span className="font-bold text-blue-700">
                            {formatFee(school.annualFee)}/yr
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-blue-500" />
                            {school.phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                      <select
                        value={entry.status}
                        onChange={(e) =>
                          updateMeta(school.id, { status: e.target.value })
                        }
                        aria-label={`Status for ${school.name}`}
                        className="rounded-xl border border-blue-100 bg-sky-50/40 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => onToggleCompare(school.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          isCompared
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200'
                        }`}
                      >
                        <Scale className="h-3.5 w-3.5" />
                        {isCompared ? 'Added' : 'Compare'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onViewDetails(school)}
                        className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        Profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSave(school.id)}
                        aria-label={`Remove ${school.name}`}
                        className="rounded-xl border border-slate-200 p-2 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Admission Progress Stepper */}
                  <div className="mt-4 border-t border-blue-50 pt-4">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Admission Progress
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {STATUS_OPTIONS.map((step, index) => {
                        const currentIndex = STATUS_OPTIONS.indexOf(entry.status)
                        const isCompleted = index <= currentIndex
                        const isCurrent = index === currentIndex
                        return (
                          <button
                            key={step}
                            type="button"
                            onClick={() => updateMeta(school.id, { status: step })}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                              isCurrent
                                ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                                : isCompleted
                                  ? 'border-blue-200 bg-blue-50 text-blue-700'
                                  : 'border-slate-200 bg-white text-slate-500 hover:border-blue-200'
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                isCurrent
                                  ? 'bg-white text-blue-600'
                                  : isCompleted
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {index + 1}
                            </span>
                            <span className="truncate">{step}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Personal Notes */}
                  <div className="mt-4 border-t border-blue-50 pt-4">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <StickyNote className="h-3.5 w-3.5 text-blue-500" />
                      Personal Notes
                    </label>
                    <input
                      type="text"
                      value={entry.note}
                      onChange={(e) =>
                        updateMeta(school.id, { note: e.target.value })
                      }
                      placeholder="Add notes (e.g., bus route available, tour on Saturday, scholarship inquiry)..."
                      className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-blue-200 bg-white p-14 text-center">
            <Heart className="mx-auto mb-3 h-10 w-10 text-blue-300" />
            <h2 className="text-xl font-bold text-slate-900">
              Your shortlist is empty
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse schools and tap the heart icon to add your favourites here.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 hover:bg-blue-700"
            >
              Explore Schools
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
