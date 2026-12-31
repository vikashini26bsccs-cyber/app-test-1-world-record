import { X, Scale, Star } from 'lucide-react'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function CompareModal({ schools, onRemove, onClose }) {
  if (!schools || schools.length === 0) return null

  const rows = [
    { label: 'Board', render: (s) => s.board },
    { label: 'Type', render: (s) => s.type },
    { label: 'Location', render: (s) => `${s.area}, ${s.location}` },
    { label: 'Grades', render: (s) => s.grades },
    { label: 'Annual Fee', render: (s) => formatFee(s.annualFee) },
    {
      label: 'Rating',
      render: (s) => (
        <span className="inline-flex items-center gap-1 font-semibold">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {s.rating} ({s.reviews})
        </span>
      ),
    },
    { label: 'Teacher Ratio', render: (s) => s.studentTeacherRatio },
    { label: 'Campus Size', render: (s) => s.campusSize },
    { label: 'Established', render: (s) => s.established },
    {
      label: 'Admissions',
      render: (s) =>
        s.admissionsOpen ? (
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
            Open
          </span>
        ) : (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
            Waitlist
          </span>
        ),
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Compare Schools"
    >
      <div
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Compare Schools</h2>
              <p className="text-xs text-slate-500">
                Side-by-side comparison of {schools.length} selected{' '}
                {schools.length === 1 ? 'school' : 'schools'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="w-40 py-3 pr-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Criteria
                </th>
                {schools.map((school) => (
                  <th key={school.id} className="min-w-[180px] p-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <img
                          src={school.image}
                          alt={school.name}
                          className="mb-2 h-20 w-full rounded-lg object-cover"
                        />
                        <p className="font-bold text-slate-900">{school.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(school.id)}
                        aria-label={`Remove ${school.name}`}
                        className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-blue-50/40">
                  <td className="py-3 pr-4 font-medium text-slate-500">
                    {row.label}
                  </td>
                  {schools.map((school) => (
                    <td key={school.id} className="p-3 text-slate-800">
                      {row.render(school)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
