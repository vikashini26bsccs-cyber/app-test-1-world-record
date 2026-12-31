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
  Building2,
  BookOpen,
  FlaskConical,
  Bus,
  Dumbbell,
  Monitor,
  Camera,
  X,
  TrendingUp,
  Award,
  MessageSquare,
  ExternalLink,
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
  const [lightboxPhoto, setLightboxPhoto] = useState(null)

  const defaultReviews = [
    {
      id: 1,
      author: 'Ananya Krishnan',
      role: 'Parent • Grade 6',
      rating: 5,
      date: 'Dec 2026',
      comment:
        'Supportive teachers and excellent lab facilities. My child looks forward to school every single day.',
    },
    {
      id: 2,
      author: 'Karthik Subramanian',
      role: 'Parent • Grade 3',
      rating: 4,
      date: 'Nov 2026',
      comment:
        'Strong balance between academics and sports. Communication from the administration is always timely.',
    },
  ]

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(`schoolscout_reviews_${school?.id}`))
      return Array.isArray(saved) && saved.length > 0 ? saved : defaultReviews
    } catch {
      return defaultReviews
    }
  })
  const [reviewAuthor, setReviewAuthor] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  if (!school) return null

  const ratingBreakdown = [
    { stars: 5, pct: 74 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ]

  const handleAddReview = (e) => {
    e.preventDefault()
    if (!reviewAuthor.trim() || !reviewComment.trim()) return
    const next = [
      {
        id: Date.now(),
        author: reviewAuthor.trim(),
        role: 'Verified Parent',
        rating: reviewRating,
        date: 'Just now',
        comment: reviewComment.trim(),
      },
      ...reviews,
    ]
    setReviews(next)
    localStorage.setItem(`schoolscout_reviews_${school.id}`, JSON.stringify(next))
    setReviewAuthor('')
    setReviewRating(5)
    setReviewComment('')
  }

  const galleryPhotos = [
    {
      url: school.image,
      caption: 'Main Campus Building',
    },
    {
      url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
      caption: 'Smart Classroom',
    },
    {
      url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
      caption: 'Central Library',
    },
    {
      url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
      caption: 'Science & Innovation Lab',
    },
  ]

  const infrastructureItems = [
    {
      icon: Monitor,
      title: 'Smart Classrooms',
      detail: 'Interactive digital boards, projector setup, and airy seating.',
    },
    {
      icon: FlaskConical,
      title: 'Science & STEM Labs',
      detail: 'Equipped Physics, Chemistry, Biology, and Robotics labs.',
    },
    {
      icon: BookOpen,
      title: 'Digital Library',
      detail: '15,000+ books, reading zones, and e-learning resources.',
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      detail: 'Outdoor playground, indoor games arena, and trained coaches.',
    },
    {
      icon: Bus,
      title: 'GPS Transport',
      detail: 'Safe AC/non-AC bus fleet covering major city routes.',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Security',
      detail: '24/7 CCTV surveillance, visitor passes, and infirmary room.',
    },
  ]

  const baseScore = Math.min(96, Math.round(school.rating * 19.2))
  const passRate = school.rating >= 4.7 ? '100%' : '98.5%'
  const distinctionRate = school.rating >= 4.8 ? '84%' : school.rating >= 4.6 ? '76%' : '68%'
  const yearlyTrend = [
    { year: '2024', score: baseScore - 3 },
    { year: '2025', score: baseScore - 1 },
    { year: '2026', score: baseScore },
  ]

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

            {/* Campus Photos Gallery */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <Camera className="h-4 w-4" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Campus Photos</h2>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {galleryPhotos.length} photos
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {galleryPhotos.map((photo) => (
                  <button
                    key={photo.caption}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="group overflow-hidden rounded-xl border border-blue-100 bg-sky-50/40 text-left transition hover:border-blue-300 hover:shadow-sm"
                  >
                    <div className="h-24 overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="truncate px-2.5 py-2 text-[11px] font-semibold text-slate-700">
                      {photo.caption}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* Infrastructure Details */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-sky-50 p-2 text-sky-600">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Infrastructure Details
                  </h2>
                  <p className="text-xs text-slate-500">
                    {school.campusSize} campus designed for safe, modern learning
                  </p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {infrastructureItems.map(({ icon: Icon, title, detail }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-xl border border-blue-50 bg-sky-50/40 p-3.5"
                  >
                    <div className="rounded-lg bg-white p-2 text-blue-600 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Academic Results & Performance */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Academic Results &amp; Performance
                    </h2>
                    <p className="text-xs text-slate-500">
                      {school.board} board outcomes and 3-year trend
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                  <Award className="h-3.5 w-3.5" />
                  2026 Results
                </span>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl bg-blue-50/60 p-3.5 text-center">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    Pass Rate
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-700">
                    {passRate}
                  </p>
                </div>
                <div className="rounded-xl bg-sky-50/70 p-3.5 text-center">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    Distinction
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-sky-700">
                    {distinctionRate}
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50/60 p-3.5 text-center">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    Avg. Score
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900">
                    {baseScore}%
                  </p>
                </div>
                <div className="rounded-xl bg-sky-50/70 p-3.5 text-center">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    Rank Trend
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-600">
                    +3% ↑
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-blue-50 bg-sky-50/30 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  3-Year Average Score Trend
                </p>
                {yearlyTrend.map((item) => (
                  <div key={item.year} className="flex items-center gap-3">
                    <span className="w-10 text-xs font-bold text-slate-700">
                      {item.year}
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-blue-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-500"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-xs font-bold text-blue-700">
                      {item.score}%
                    </span>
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

            {/* Parent Reviews & Ratings */}
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-100/40">
              <div className="mb-5 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Parent Reviews &amp; Ratings
                  </h2>
                  <p className="text-xs text-slate-500">
                    Verified feedback from {school.reviews} parents
                  </p>
                </div>
              </div>

              {/* Summary + Breakdown */}
              <div className="mb-6 grid gap-5 rounded-xl border border-blue-50 bg-sky-50/40 p-4 sm:grid-cols-12">
                <div className="flex flex-col items-center justify-center sm:col-span-4 sm:border-r sm:border-blue-100">
                  <p className="text-4xl font-extrabold text-slate-900">{school.rating}</p>
                  <div className="my-1.5 flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= Math.round(school.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">{school.reviews} ratings</p>
                </div>
                <div className="space-y-1.5 sm:col-span-8">
                  {ratingBreakdown.map((row) => (
                    <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                      <span className="w-6 font-semibold text-slate-700">{row.stars}★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-blue-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-slate-500">{row.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review List */}
              <div className="mb-6 space-y-3">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-blue-100/80 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{rev.author}</p>
                        <p className="text-[11px] text-slate-500">
                          {rev.role} • {rev.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-3.5 w-3.5 ${
                              n <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>

              {/* Add Review Form */}
              <form
                onSubmit={handleAddReview}
                className="space-y-3 rounded-xl border border-blue-100 bg-blue-50/30 p-4"
              >
                <p className="text-sm font-bold text-slate-900">Write a Review</p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name"
                    className="flex-1 rounded-xl border border-blue-100 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <div className="flex items-center gap-1 rounded-xl border border-blue-100 bg-white px-3 py-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setReviewRating(n)}
                        aria-label={`Rate ${n} stars`}
                        className="p-0.5"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            n <= reviewRating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with this school..."
                  className="w-full rounded-xl border border-blue-100 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
                >
                  Submit Review
                </button>
              </form>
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
                  <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                  {school.phone}
                </a>
                <a
                  href={`mailto:${school.email}`}
                  className="flex items-center gap-2.5 rounded-xl bg-sky-50/50 px-3.5 py-2.5 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                  <span className="truncate">{school.email}</span>
                </a>
                <div className="flex items-start gap-2.5 rounded-xl bg-sky-50/50 px-3.5 py-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <span className="leading-snug text-slate-600">
                    {school.address || `${school.area}, ${school.location}`}
                  </span>
                </div>
              </div>

              {/* Google Maps Integration */}
              <div className="mt-4 overflow-hidden rounded-xl border border-blue-100">
                <iframe
                  title={`Map location of ${school.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    `${school.name}, ${school.address || `${school.area}, ${school.location}`}`
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${school.name}, ${school.address || `${school.area}, ${school.location}`}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/60 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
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

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.caption}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="px-5 py-3">
              <p className="text-sm font-bold text-slate-900">
                {lightboxPhoto.caption}
              </p>
              <p className="text-xs text-slate-500">{school.name}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
