import {
  ArrowLeft,
  Heart,
  Scale,
  CheckCircle2,
  Calendar,
  MapPin,
  Star,
  IndianRupee,
  GraduationCap,
  FileText,
  Sparkles,
  Trash2,
  ArrowUpRight,
  Compass,
  Clock,
  Phone,
} from 'lucide-react'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

const UPCOMING_DEADLINES = [
  {
    school: 'Greenwood International Academy',
    event: 'Open House & Campus Tour',
    date: 'Jan 18, 2027',
    tag: 'Tour',
  },
  {
    school: "St. Xavier's Public School",
    event: 'Admission Form Submission Ends',
    date: 'Jan 25, 2027',
    tag: 'Deadline',
  },
  {
    school: 'Horizon Global School',
    event: 'Parent Interaction Session',
    date: 'Feb 04, 2027',
    tag: 'Interview',
  },
]

const ADMISSION_CHECKLIST = [
  'Birth Certificate & ID Proof',
  'Previous Academic Report Cards',
  'Transfer / Migration Certificate',
  'Passport-size Photographs (4)',
  'Immunization / Medical Record',
  'Transport & Route Preference',
]

export default function ParentDashboard({
  user,
  allSchools,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onViewDetails,
  onOpenCompare,
  onBackToBrowse,
}) {
  const savedSchools = allSchools.filter((s) => savedIds.includes(s.id))
  const openAdmissionsCount = allSchools.filter((s) => s.admissionsOpen).length
  const avgFee =
    savedSchools.length > 0
      ? Math.round(
          savedSchools.reduce((sum, s) => sum + s.annualFee, 0) / savedSchools.length
        )
      : Math.round(
          allSchools.reduce((sum, s) => sum + s.annualFee, 0) / allSchools.length
        )

  const recommendedSchools = allSchools
    .filter((s) => s.admissionsOpen && !savedIds.includes(s.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-sky-50/40">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToBrowse}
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
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <section className="mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-600 via-blue-700 to-sky-600 p-6 text-white shadow-lg shadow-blue-100 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-sky-200" />
                Parent Dashboard
              </span>
              <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Welcome back, {user?.name || 'Parent'}!
              </h1>
              <p className="mt-1 text-sm text-blue-100">
                Tracking admissions for{' '}
                <span className="font-semibold text-white">
                  {user?.childGrade || 'All Grades'}
                </span>
                {user?.email ? ` • ${user.email}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onBackToBrowse}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-sky-50"
            >
              Find More Schools
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Summary KPI Cards */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Shortlisted
              </p>
              <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                <Heart className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {savedSchools.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Saved schools in your list
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Admissions Open
              </p>
              <div className="rounded-xl bg-sky-50 p-2 text-sky-600">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {openAdmissionsCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Out of {allSchools.length} listed schools
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {savedSchools.length > 0 ? 'Avg. Shortlist Fee' : 'Avg. Annual Fee'}
              </p>
              <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                <IndianRupee className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {formatFee(avgFee)}
            </p>
            <p className="mt-1 text-xs text-slate-500">Estimated per year</p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Compare List
              </p>
              <div className="rounded-xl bg-sky-50 p-2 text-sky-600">
                <Scale className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {compareIds.length}/3
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Schools selected to compare
            </p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Main Column */}
          <div className="space-y-6 lg:col-span-8">
            {/* Shortlisted Schools */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Your Shortlisted Schools
                  </h2>
                  <p className="text-xs text-slate-500">
                    Manage your saved schools, compare fees, or view admissions info.
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                  {savedSchools.length} saved
                </span>
              </div>

              {savedSchools.length > 0 ? (
                <div className="space-y-3">
                  {savedSchools.map((school) => {
                    const isCompared = compareIds.includes(school.id)
                    return (
                      <div
                        key={school.id}
                        className="flex flex-col gap-4 rounded-2xl border border-blue-100/80 bg-sky-50/30 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={school.image}
                            alt={school.name}
                            className="h-16 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-bold text-slate-900">
                                {school.name}
                              </h3>
                              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-700 shadow-sm">
                                {school.board}
                              </span>
                            </div>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                              <MapPin className="h-3.5 w-3.5 text-blue-500" />
                              {school.area}, {school.location} • {formatFee(school.annualFee)}/yr
                            </p>
                            <div className="mt-1 flex items-center gap-3 text-xs">
                              <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                {school.rating}
                              </span>
                              <span className="inline-flex items-center gap-1 text-slate-500">
                                <Phone className="h-3 w-3 text-blue-500" />
                                {school.phone}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:shrink-0">
                          <button
                            type="button"
                            onClick={() => onToggleCompare(school.id)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                              isCompared
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200'
                            }`}
                          >
                            {isCompared ? 'Compared' : 'Compare'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onViewDetails(school)}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSave(school.id)}
                            aria-label={`Remove ${school.name}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-rose-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-blue-200 bg-sky-50/40 p-8 text-center">
                  <Heart className="mx-auto mb-2 h-8 w-8 text-blue-300" />
                  <p className="font-semibold text-slate-800">
                    No schools shortlisted yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Tap the heart icon on any school card to save it here.
                  </p>
                  <button
                    type="button"
                    onClick={onBackToBrowse}
                    className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Browse Schools
                  </button>
                </div>
              )}
            </section>

            {/* Recommended Schools */}
            {recommendedSchools.length > 0 && (
              <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Top Recommended Schools
                    </h2>
                    <p className="text-xs text-slate-500">
                      Highly rated schools currently accepting admissions
                    </p>
                  </div>
                  <GraduationCap className="h-5 w-5 text-blue-500" />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {recommendedSchools.map((school) => (
                    <div
                      key={school.id}
                      className="flex flex-col rounded-2xl border border-blue-100 bg-sky-50/30 p-3.5"
                    >
                      <img
                        src={school.image}
                        alt={school.name}
                        className="mb-3 h-24 w-full rounded-xl object-cover"
                      />
                      <span className="mb-1 inline-block w-fit rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-blue-700">
                        {school.board}
                      </span>
                      <h3 className="text-sm font-bold leading-snug text-slate-900">
                        {school.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatFee(school.annualFee)}/yr • ★ {school.rating}
                      </p>
                      <div className="mt-auto flex items-center gap-2 pt-3">
                        <button
                          type="button"
                          onClick={() => onToggleSave(school.id)}
                          className="flex-1 rounded-lg border border-blue-200 bg-white py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                        >
                          Shortlist
                        </button>
                        <button
                          type="button"
                          onClick={() => onViewDetails(school)}
                          className="flex-1 rounded-lg bg-blue-600 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            {/* Upcoming Deadlines */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Calendar className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  Upcoming Dates
                </h2>
              </div>

              <div className="space-y-3">
                {UPCOMING_DEADLINES.map((item) => (
                  <div
                    key={item.event}
                    className="rounded-xl border border-blue-50 bg-sky-50/40 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                        {item.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                        <Clock className="h-3 w-3 text-blue-500" />
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      {item.event}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.school}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Admission Checklist */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-sky-50 p-2 text-sky-600">
                  <FileText className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  Admission Checklist
                </h2>
              </div>

              <ul className="space-y-2.5">
                {ADMISSION_CHECKLIST.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
