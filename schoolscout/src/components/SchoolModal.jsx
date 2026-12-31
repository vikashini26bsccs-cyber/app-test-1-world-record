import {
  X,
  MapPin,
  Star,
  Phone,
  Mail,
  Users,
  Trees,
  Calendar,
  GraduationCap,
  Heart,
  CheckCircle2,
} from 'lucide-react'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function SchoolModal({ school, isSaved, onToggleSave, onClose }) {
  if (!school) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={school.name}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full overflow-hidden bg-slate-100">
          <img
            src={school.image}
            alt={school.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="mb-1.5 inline-block rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                {school.board} • {school.type}
              </span>
              <h2 className="text-2xl font-extrabold text-white">{school.name}</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-200">
                <MapPin className="h-4 w-4" />
                {school.area}, {school.location} ({school.distanceKm} km away)
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-sm font-bold text-slate-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {school.rating}
              <span className="font-normal text-slate-500">({school.reviews})</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-blue-50/60 p-3">
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <GraduationCap className="h-3.5 w-3.5 text-blue-500" />
                Grades
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{school.grades}</p>
            </div>
            <div className="rounded-xl bg-blue-50/60 p-3">
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <Users className="h-3.5 w-3.5 text-blue-500" />
                Ratio
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {school.studentTeacherRatio}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50/60 p-3">
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <Trees className="h-3.5 w-3.5 text-blue-500" />
                Campus
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{school.campusSize}</p>
            </div>
            <div className="rounded-xl bg-blue-50/60 p-3">
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-blue-500" />
                Founded
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{school.established}</p>
            </div>
          </div>

          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">
            About the School
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-slate-600">
            {school.description}
          </p>

          <h3 className="mb-2.5 text-sm font-bold uppercase tracking-wide text-slate-500">
            Key Highlights
          </h3>
          <div className="mb-6 flex flex-wrap gap-2">
            {school.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {item}
              </span>
            ))}
          </div>

          <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Estimated Annual Fee</p>
                <p className="text-2xl font-extrabold text-slate-900">
                  {formatFee(school.annualFee)}
                </p>
              </div>
              <div className="flex flex-col gap-1.5 text-sm text-slate-600">
                <a
                  href={`tel:${school.phone}`}
                  className="inline-flex items-center gap-2 hover:text-blue-600"
                >
                  <Phone className="h-4 w-4 text-blue-500" />
                  {school.phone}
                </a>
                <a
                  href={`mailto:${school.email}`}
                  className="inline-flex items-center gap-2 hover:text-blue-600"
                >
                  <Mail className="h-4 w-4 text-blue-500" />
                  {school.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(school.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                isSaved
                  ? 'border-blue-200 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-700 hover:bg-blue-50/50'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-current text-blue-600' : ''}`} />
              {isSaved ? 'Shortlisted' : 'Save to Shortlist'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
