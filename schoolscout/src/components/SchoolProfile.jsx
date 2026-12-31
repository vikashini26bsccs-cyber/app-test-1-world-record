import { useState } from 'react'
import {
  ArrowLeft,
  MapPin,
  Star,
  Heart,
  Scale,
  Users,
  Trees,
  Calendar,
  GraduationCap,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  Compass,
  ShieldCheck,
  IndianRupee,
} from 'lucide-react'

const formatFee = (fee) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fee)

export default function SchoolProfile({
  school,
  allSchools,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onSelectSchool,
  onBack,
}) {
  const [inquiryName, setInquiryName] = useState('')
  const [inquiryPhone, setInquiryPhone] = useState('')
  const [inquiryMessage, setInquiryMessage] = useState('')
  const [inquirySent, setInquirySent] = useState(false)

  if (!school) return null

  const tuitionEstimate = Math.round(school.annualFee * 0.75)
  const activityEstimate = Math.round(school.annualFee * 0.15)
  const resourceEstimate = school.annualFee - tuitionEstimate - activityEstimate

  const similarSchools = allSchools
    .filter((s) => s.id !== school.id)
    .sort((a, b) => (a.board === school.board ? -1 : b.board === school.board ? 1 : b.rating - a.rating))
    .slice(0, 3)

  const handleInquiry = (e) => {
    e.preventDefault()
    if (!inquiryName.trim() || !inquiryPhone.trim()) return
    setInquirySent(true)
  }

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
              Back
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
            <button
              type="button"
              onClick={() => onToggleCompare(school.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                isCompared
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200'
              }`}
            >
              <Scale className="h-4 w-4" />
              <span className="hidden sm:inline">
                {isCompared ? 'In Compare' : 'Compare'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(school.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                isSaved
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-200 hover:bg-blue-700'
                  : 'border border-blue-200 bg-white text-blue-700 hover:bg-blue-50'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {isSaved ? 'Shortlisted' : 'Shortlist'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <section className="mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg shadow-blue-100/50">
          <div className="relative h-64 sm:h-80">
            <img
              src={school.image}
              alt={school.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 sm:bottom-7 sm:left-8 sm:right-8">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                    {school.board}
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
                    {school.type}
                  </span>
                  {school.admissionsOpen ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Admissions Open
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-800/85 px-3 py-1 text-xs font-semibold text-white">
                      Waitlist Only
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
                  {school.name}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-blue-100">
                  <MapPin className="h-4 w-4 text-sky-300" />
                  {school.area}, {school.location} • {school.distanceKm} km away
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2.5 shadow-md">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <div>
                  <p className="text-lg font-extrabold leading-none text-slate-900">
                    {school.rating}
                  </p>
                  <p className="text-[11px] text-slate-500">{school.reviews} reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Strip */}
          <div className="grid grid-cols-2 divide-y divide-blue-50 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-4 text-center">
              <GraduationCap className="mx-auto mb-1 h-5 w-5 text-blue-500" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Grades Offered
              </p>
              <p className="text-sm font-bold text-slate-900">{school.grades}</p>
            </div>
            <div className="p-4 text-center">
              <Users className="mx-auto mb-1 h-5 w-5 text-blue-500" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Student–Teacher Ratio
              </p>
              <p className="text-sm font-bold text-slate-900">
                {school.studentTeacherRatio}
              </p>
            </div>
            <div className="p-4 text-center">
              <Trees className="mx-auto mb-1 h-5 w-5 text-blue-500" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Campus Size
              </p>
              <p className="text-sm font-bold text-slate-900">{school.campusSize}</p>
            </div>
            <div className="p-4 text-center">
              <Calendar className="mx-auto mb-1 h-5 w-5 text-blue-500" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Established
              </p>
              <p className="text-sm font-bold text-slate-900">{school.established}</p>
            </div>
          </div>
        </section>

        {/* Body Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                About {school.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {school.description}
              </p>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-sky-50/60 px-3.5 py-2.5 text-xs font-medium text-blue-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-blue-600" />
                Verified profile for the 2026–27 academic session.
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                Facilities &amp; Highlights
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {school.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/40 px-4 py-3 text-sm font-semibold text-blue-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  Estimated Fee Structure
                </h2>
                <IndianRupee className="h-5 w-5 text-blue-500" />
              </div>
              <div className="divide-y divide-blue-50 text-sm">
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600">Annual Tuition Fee</span>
                  <span className="font-semibold text-slate-900">
                    {formatFee(tuitionEstimate)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600">Lab &amp; Co-Curricular Activities</span>
                  <span className="font-semibold text-slate-900">
                    {formatFee(activityEstimate)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600">Books, Digital &amp; Resources</span>
                  <span className="font-semibold text-slate-900">
                    {formatFee(resourceEstimate)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 text-base">
                  <span className="font-bold text-slate-900">Total Estimated Annual Fee</span>
                  <span className="font-extrabold text-blue-700">
                    {formatFee(school.annualFee)}
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <h2 className="mb-3 text-base font-bold text-slate-900">
                Admissions Contact
              </h2>
              <div className="space-y-2.5 text-sm text-slate-700">
                <a
                  href={`tel:${school.phone}`}
                  className="flex items-center gap-2.5 rounded-xl bg-sky-50/50 px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <Phone className="h-4 w-4 text-blue-600" />
                  {school.phone}
                </a>
                <a
                  href={`mailto:${school.email}`}
                  className="flex items-center gap-2.5 rounded-xl bg-sky-50/50 px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span className="truncate">{school.email}</span>
                </a>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <h2 className="mb-1 text-base font-bold text-slate-900">
                Request Admission Info
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                Send a quick inquiry to schedule a campus visit.
              </p>

              {inquirySent ? (
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
                  <CheckCircle2 className="mx-auto mb-2 h-7 w-7 text-blue-600" />
                  <p className="text-sm font-bold text-slate-900">Inquiry Sent!</p>
                  <p className="mt-1 text-xs text-slate-600">
                    {school.name}&apos;s admissions team will contact you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setInquirySent(false)
                      setInquiryName('')
                      setInquiryPhone('')
                      setInquiryMessage('')
                    }}
                    className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Parent full name"
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <input
                    type="tel"
                    required
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    placeholder="Phone number"
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <textarea
                    rows={3}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Grade interested in or questions..."
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
                  >
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>

        {/* Similar Schools */}
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Similar Schools</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {similarSchools.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSelectSchool(s)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="flex flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <img src={s.image} alt={s.name} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                    {s.board}
                  </span>
                  <h3 className="mt-1.5 font-bold text-slate-900">{s.name}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {s.area}, {s.location} • {formatFee(s.annualFee)}/yr
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
