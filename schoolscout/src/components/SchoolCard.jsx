import {
  MapPin,
  Star,
  Heart,
  Scale,
  Users,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function SchoolCard({
  school,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onViewDetails,
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-100/40 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100">
      <div className="relative h-48 overflow-hidden bg-blue-50">
        <img
          src={school.image}
          alt={school.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-blue-700 shadow-sm">
            {school.board}
          </span>
          {school.admissionsOpen ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-600/95 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
              <CheckCircle2 className="h-3 w-3" />
              Admissions Open
            </span>
          ) : (
            <span className="rounded-full bg-slate-800/85 px-2.5 py-1 text-xs font-medium text-white">
              Waitlist
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(school.id)}
          aria-label={isSaved ? 'Remove from shortlist' : 'Save to shortlist'}
          className={`absolute right-3 top-3 rounded-full p-2 shadow-sm backdrop-blur transition ${
            isSaved
              ? 'bg-blue-600 text-white'
              : 'bg-white/95 text-slate-600 hover:bg-white hover:text-blue-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{school.rating}</span>
          <span className="text-slate-300">({school.reviews})</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-snug text-slate-900">
            {school.name}
          </h3>
        </div>

        <div className="mb-3 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
          <span>
            {school.area}, {school.location} • {school.distanceKm} km
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-slate-600">
          {school.description}
        </p>

        <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-blue-50/60 p-3 text-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Grades
            </p>
            <p className="text-xs font-semibold text-slate-800">{school.grades}</p>
          </div>
          <div className="border-x border-blue-100">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Ratio
            </p>
            <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
              <Users className="h-3 w-3 text-blue-500" />
              {school.studentTeacherRatio}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Est.
            </p>
            <p className="text-xs font-semibold text-slate-800">
              {school.established}
            </p>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {school.highlights.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-blue-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-blue-50 pt-4">
          <div>
            <p className="text-xs text-slate-500">Annual Fee</p>
            <p className="text-lg font-extrabold text-slate-900">
              {formatFee(school.annualFee)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompare(school.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                isCompared
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50/50'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              {isCompared ? 'Added' : 'Compare'}
            </button>
            <button
              type="button"
              onClick={() => onViewDetails(school)}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
