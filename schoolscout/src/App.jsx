import { useMemo, useState } from 'react'
import {
  Compass,
  Search,
  Heart,
  Scale,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Star,
  ArrowDown,
  LogIn,
  UserPlus,
  LogOut,
  User,
  LayoutDashboard,
  Calendar,
  Clock,
  Bell,
} from 'lucide-react'
import { schools as initialSchools, BOARDS, LOCATIONS, SORT_OPTIONS } from './data/schools'
import SchoolCard from './components/SchoolCard'
import SchoolModal from './components/SchoolModal'
import CompareModal from './components/CompareModal'
import AuthPage from './components/AuthPage'
import ParentDashboard from './components/ParentDashboard'
import SchoolProfile from './components/SchoolProfile'
import ShortlistPage from './components/ShortlistPage'
import AdminDashboard from './components/AdminDashboard'

const SCHOOLS_KEY = 'schoolscout_schools_data'

const SESSION_KEY = 'schoolscout_current_parent'
const SAVED_KEY = 'schoolscout_saved_schools'
const READ_NOTIFS_KEY = 'schoolscout_read_notifications'

const ADMISSION_NOTIFICATIONS = [
  {
    id: 'n1',
    schoolId: 2,
    title: 'Deadline approaching',
    message: "St. Xavier's Public School admission forms close on Jan 25, 2027.",
    time: '2h ago',
    type: 'deadline',
  },
  {
    id: 'n2',
    schoolId: 1,
    title: 'Open House reminder',
    message: 'Greenwood International Academy campus tour is on Jan 18, 2027.',
    time: '1d ago',
    type: 'tour',
  },
  {
    id: 'n3',
    schoolId: 5,
    title: 'Admissions Open',
    message: 'Horizon Global School opened limited seats for 2026–27.',
    time: '2d ago',
    type: 'update',
  },
]

export default function App() {
  const [schoolsList, setSchoolsList] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SCHOOLS_KEY))
      return Array.isArray(stored) && stored.length > 0 ? stored : initialSchools
    } catch {
      return initialSchools
    }
  })

  const saveSchoolsList = (next) => {
    setSchoolsList(next)
    localStorage.setItem(SCHOOLS_KEY, JSON.stringify(next))
  }

  const handleAddSchool = (school) => {
    saveSchoolsList([school, ...schoolsList])
  }

  const handleUpdateSchool = (updated) => {
    saveSchoolsList(schoolsList.map((s) => (s.id === updated.id ? updated : s)))
  }

  const handleDeleteSchool = (id) => {
    saveSchoolsList(schoolsList.filter((s) => s.id !== id))
    setSavedIds((prev) => {
      const next = prev.filter((item) => item !== id)
      localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      return next
    })
    setCompareIds((prev) => prev.filter((item) => item !== id))
  }

  const [query, setQuery] = useState('')
  const [selectedBoard, setSelectedBoard] = useState('All')
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [maxFee, setMaxFee] = useState(250000)
  const [maxDistance, setMaxDistance] = useState(10)
  const [admissionsOnly, setAdmissionsOnly] = useState(false)
  const [sortBy, setSortBy] = useState('rating')
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY))
      return Array.isArray(stored) ? stored : []
    } catch {
      return []
    }
  })
  const [compareIds, setCompareIds] = useState([])
  const [activeSchool, setActiveSchool] = useState(null)
  const [showCompareModal, setShowCompareModal] = useState(false)
  const [authView, setAuthView] = useState(null) // null | 'login' | 'register'
  const [showDashboard, setShowDashboard] = useState(false)
  const [showShortlistPage, setShowShortlistPage] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)
  const [readNotifIds, setReadNotifIds] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(READ_NOTIFS_KEY))
      return Array.isArray(stored) ? stored : []
    } catch {
      return []
    }
  })

  const unreadCount = ADMISSION_NOTIFICATIONS.filter(
    (n) => !readNotifIds.includes(n.id)
  ).length

  const markNotifRead = (id) => {
    setReadNotifIds((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      localStorage.setItem(READ_NOTIFS_KEY, JSON.stringify(next))
      return next
    })
  }

  const markAllNotifsRead = () => {
    const allIds = ADMISSION_NOTIFICATIONS.map((n) => n.id)
    setReadNotifIds(allIds)
    localStorage.setItem(READ_NOTIFS_KEY, JSON.stringify(allIds))
  }
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY)) || null
    } catch {
      return null
    }
  })

  const handleAuthSuccess = (user) => {
    setCurrentUser(user)
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    setAuthView(null)
    setShowDashboard(true)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setShowDashboard(false)
    localStorage.removeItem(SESSION_KEY)
  }

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      return next
    })
  }

  const clearShortlist = () => {
    setSavedIds([])
    localStorage.removeItem(SAVED_KEY)
  }

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      if (prev.length >= 3) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedBoard('All')
    setSelectedLocation('All')
    setMaxFee(250000)
    setMaxDistance(10)
    setAdmissionsOnly(false)
    setSortBy('rating')
    setShowSavedOnly(false)
  }

  const filteredSchools = useMemo(() => {
    const q = query.trim().toLowerCase()
    return schoolsList
      .filter((school) => {
        if (showSavedOnly && !savedIds.includes(school.id)) return false
        if (selectedBoard !== 'All' && school.board !== selectedBoard) return false
        if (selectedLocation !== 'All' && school.location !== selectedLocation) return false
        if (school.annualFee > maxFee) return false
        if (school.distanceKm > maxDistance) return false
        if (admissionsOnly && !school.admissionsOpen) return false
        if (
          q &&
          !(
            school.name.toLowerCase().includes(q) ||
            school.location.toLowerCase().includes(q) ||
            school.area.toLowerCase().includes(q) ||
            school.board.toLowerCase().includes(q) ||
            school.highlights.some((h) => h.toLowerCase().includes(q))
          )
        ) {
          return false
        }
        return true
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating
        if (sortBy === 'fee-low') return a.annualFee - b.annualFee
        if (sortBy === 'fee-high') return b.annualFee - a.annualFee
        if (sortBy === 'distance') return a.distanceKm - b.distanceKm
        return 0
      })
  }, [schoolsList, query, selectedBoard, selectedLocation, maxFee, maxDistance, admissionsOnly, sortBy, showSavedOnly, savedIds])

  const comparedSchools = useMemo(
    () => schoolsList.filter((s) => compareIds.includes(s.id)),
    [schoolsList, compareIds]
  )

  const nearbySchools = useMemo(
    () => [...schoolsList].sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 3),
    [schoolsList]
  )

  const upcomingAdmissions = [
    {
      schoolId: 1,
      schoolName: 'Greenwood International Academy',
      event: 'Open House & Campus Tour',
      date: 'Jan 18, 2027',
      tag: 'Campus Tour',
    },
    {
      schoolId: 2,
      schoolName: "St. Xavier's Public School",
      event: 'Admission Form Submission Closes',
      date: 'Jan 25, 2027',
      tag: 'Deadline',
    },
    {
      schoolId: 5,
      schoolName: 'Horizon Global School',
      event: 'Parent Interaction Session',
      date: 'Feb 04, 2027',
      tag: 'Interview',
    },
  ]

  const handleQuickSearch = (term) => {
    setQuery(term)
    const el = document.getElementById('schools-directory')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const el = document.getElementById('schools-directory')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  if (authView) {
    return (
      <AuthPage
        mode={authView}
        onSwitchMode={setAuthView}
        onSuccess={handleAuthSuccess}
        onBack={() => setAuthView(null)}
      />
    )
  }

  if (showAdmin) {
    return (
      <AdminDashboard
        schools={schoolsList}
        onAddSchool={handleAddSchool}
        onUpdateSchool={handleUpdateSchool}
        onDeleteSchool={handleDeleteSchool}
        onBack={() => setShowAdmin(false)}
      />
    )
  }

  if (activeSchool) {
    return (
      <SchoolProfile
        school={activeSchool}
        allSchools={schoolsList}
        isSaved={savedIds.includes(activeSchool.id)}
        isCompared={compareIds.includes(activeSchool.id)}
        onToggleSave={toggleSave}
        onToggleCompare={toggleCompare}
        onSelectSchool={setActiveSchool}
        onBack={() => setActiveSchool(null)}
      />
    )
  }

  if (showShortlistPage) {
    return (
      <>
        <ShortlistPage
          allSchools={schoolsList}
          savedIds={savedIds}
          compareIds={compareIds}
          onToggleSave={toggleSave}
          onToggleCompare={toggleCompare}
          onViewDetails={setActiveSchool}
          onOpenCompare={() => setShowCompareModal(true)}
          onClearShortlist={clearShortlist}
          onBack={() => setShowShortlistPage(false)}
        />
        {showCompareModal && (
          <CompareModal
            schools={comparedSchools}
            onRemove={toggleCompare}
            onClose={() => setShowCompareModal(false)}
          />
        )}
      </>
    )
  }

  if (showDashboard) {
    return (
      <>
        <ParentDashboard
          user={currentUser}
          allSchools={schoolsList}
          savedIds={savedIds}
          compareIds={compareIds}
          onToggleSave={toggleSave}
          onToggleCompare={toggleCompare}
          onViewDetails={setActiveSchool}
          onOpenCompare={() => setShowCompareModal(true)}
          onBackToBrowse={() => setShowDashboard(false)}
        />
        <SchoolModal
          school={activeSchool}
          isSaved={activeSchool ? savedIds.includes(activeSchool.id) : false}
          onToggleSave={toggleSave}
          onClose={() => setActiveSchool(null)}
        />
        {showCompareModal && (
          <CompareModal
            schools={comparedSchools}
            onRemove={toggleCompare}
            onClose={() => setShowCompareModal(false)}
          />
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-sky-50/40">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-sm shadow-blue-200">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                School<span className="text-blue-600">Scout</span>
              </h1>
              <p className="text-[11px] font-medium text-slate-500">
                Discover &amp; compare schools
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotifs((prev) => !prev)}
                aria-label="Admission notifications"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white shadow-sm">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute right-0 top-12 z-40 w-80 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl shadow-blue-100/70">
                  <div className="flex items-center justify-between border-b border-blue-50 bg-sky-50/50 px-4 py-3">
                    <span className="text-sm font-bold text-slate-900">
                      Admission Updates
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotifsRead}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 divide-y divide-blue-50 overflow-y-auto">
                    {ADMISSION_NOTIFICATIONS.map((notif) => {
                      const isRead = readNotifIds.includes(notif.id)
                      const target = initialSchools.find(
                        (s) => s.id === notif.schoolId
                      )
                      return (
                        <button
                          key={notif.id}
                          type="button"
                          onClick={() => {
                            markNotifRead(notif.id)
                            setShowNotifs(false)
                            if (target) setActiveSchool(target)
                          }}
                          className={`flex w-full items-start gap-2.5 px-4 py-3 text-left transition hover:bg-blue-50/40 ${
                            isRead ? 'bg-white' : 'bg-blue-50/30'
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              isRead ? 'bg-slate-200' : 'bg-blue-600'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-900">
                                {notif.title}
                              </p>
                              <span className="text-[10px] text-slate-400">
                                {notif.time}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs leading-snug text-slate-600">
                              {notif.message}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowShortlistPage(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              <Heart className={`h-4 w-4 ${savedIds.length > 0 ? 'fill-blue-600 text-blue-600' : ''}`} />
              <span className="hidden sm:inline">Shortlist</span>
              <span className="rounded-full bg-blue-100/70 px-1.5 py-0.5 text-xs font-bold text-blue-700">
                {savedIds.length}
              </span>
            </button>

            <button
              type="button"
              disabled={compareIds.length === 0}
              onClick={() => setShowCompareModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              <Scale className="h-4 w-4" />
              <span className="hidden sm:inline">Compare</span>
              <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-xs font-bold">
                {compareIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowAdmin(true)}
              className="hidden items-center gap-1.5 rounded-xl border border-blue-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 lg:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </button>

            <div className="hidden h-6 w-px bg-blue-100 sm:block" />

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowDashboard(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Dashboard</span>
                </button>
                <span className="hidden items-center gap-1.5 rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700 md:inline-flex">
                  <User className="h-3.5 w-3.5 text-blue-600" />
                  {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAuthView('login')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthView('register')}
                  className="hidden items-center gap-1.5 rounded-xl bg-sky-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-sky-100 md:inline-flex"
                >
                  <UserPlus className="h-4 w-4" />
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Modern Home Hero Section */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-sky-50 via-white to-blue-50">
        {/* Subtle decorative blobs */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Content + Search */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                Trusted by 12,000+ parents
              </div>

              <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Discover the right school for your{' '}
                <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                  child&apos;s bright future
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Explore verified CBSE, ICSE, IB, Cambridge, and State Board schools.
                Filter by location, annual fees, ratings, and facilities—then compare
                your shortlist side by side.
              </p>

              {/* Unified Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-7 flex flex-col gap-2.5 rounded-2xl border border-blue-100 bg-white p-2.5 shadow-xl shadow-blue-100/60 sm:flex-row sm:items-center"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-500" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search school name, area, board, or facility..."
                    className="w-full rounded-xl py-3 pl-11 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="hidden h-7 w-px bg-blue-100 sm:block" />

                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    aria-label="Filter by location"
                    className="w-full appearance-none rounded-xl bg-blue-50/50 py-3 pl-9 pr-8 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-44"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc === 'All' ? 'All Locations' : loc}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>
              </form>

              {/* Popular Searches */}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-slate-500">Popular:</span>
                {['CBSE', 'IB', 'Robotics', 'Coimbatore', 'Cambridge'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleQuickSearch(term)}
                    className="rounded-full border border-blue-100 bg-white px-3 py-1 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Visual Highlight Card */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-100/60">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      Featured Match
                    </p>
                    <h3 className="text-base font-bold text-slate-900">
                      Greenwood International Academy
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    4.9
                  </span>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80"
                  alt="Featured campus"
                  className="mb-4 h-44 w-full rounded-2xl object-cover"
                />

                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-blue-50/70 p-2.5">
                    <GraduationCap className="mx-auto mb-1 h-4 w-4 text-blue-600" />
                    <p className="text-xs font-bold text-slate-900">IB Board</p>
                    <p className="text-[11px] text-slate-500">Pre-K – 12</p>
                  </div>
                  <div className="rounded-xl bg-sky-50/80 p-2.5">
                    <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-sky-600" />
                    <p className="text-xs font-bold text-slate-900">Verified</p>
                    <p className="text-[11px] text-slate-500">2026–27</p>
                  </div>
                  <div className="rounded-xl bg-blue-50/70 p-2.5">
                    <CheckCircle2 className="mx-auto mb-1 h-4 w-4 text-blue-600" />
                    <p className="text-xs font-bold text-slate-900">Open</p>
                    <p className="text-[11px] text-slate-500">Admissions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-blue-100 bg-white/80 p-5 backdrop-blur sm:grid-cols-4">
            <div className="text-center sm:border-r sm:border-blue-100">
              <p className="text-2xl font-extrabold text-blue-600">{initialSchools.length}+</p>
              <p className="text-xs font-medium text-slate-500">Verified Schools</p>
            </div>
            <div className="text-center sm:border-r sm:border-blue-100">
              <p className="text-2xl font-extrabold text-blue-600">5</p>
              <p className="text-xs font-medium text-slate-500">Education Boards</p>
            </div>
            <div className="text-center sm:border-r sm:border-blue-100">
              <p className="text-2xl font-extrabold text-blue-600">3</p>
              <p className="text-xs font-medium text-slate-500">Major Cities</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <button
                type="button"
                onClick={() => handleQuickSearch('')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                Explore Directory
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="schools-directory" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Nearby Schools Section */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Nearby Schools
              </h2>
              <p className="text-xs text-slate-500">
                Closest schools to your location with basic details
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSortBy('distance')}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Sort all by distance
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {nearbySchools.map((school) => (
              <div
                key={school.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm shadow-blue-100/40 transition hover:border-blue-200 hover:shadow-md"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                      <MapPin className="h-3 w-3" />
                      {school.distanceKm} km
                    </span>
                    <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                      {school.board}
                    </span>
                  </div>
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {school.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {school.area}, {school.location}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {school.rating}
                    </span>
                    <span>{school.grades}</span>
                    <span className="font-semibold text-blue-700">
                      ₹{school.annualFee.toLocaleString('en-IN')}/yr
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSchool(school)}
                  className="shrink-0 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Admission Dates & Deadlines */}
        <section className="mb-8 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/40">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Upcoming Admission Dates &amp; Deadlines
                </h2>
                <p className="text-xs text-slate-500">
                  Important tours, application deadlines, and interaction dates
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAdmissionsOnly(true)}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Show open admissions only
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {upcomingAdmissions.map((item) => {
              const targetSchool = initialSchools.find((s) => s.id === item.schoolId)
              return (
                <button
                  key={item.event}
                  type="button"
                  onClick={() => targetSchool && setActiveSchool(targetSchool)}
                  className="flex flex-col rounded-xl border border-blue-100/80 bg-sky-50/40 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50/60"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.tag === 'Deadline'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-blue-500" />
                      {item.date}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{item.event}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.schoolName}</p>
                </button>
              )
            })}
          </div>
        </section>

        {/* Filters Bar */}
        <div className="mb-6 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm shadow-blue-100/40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <SlidersHorizontal className="h-3.5 w-3.5 text-blue-500" />
                Board:
              </span>
              {BOARDS.map((board) => (
                <button
                  key={board}
                  type="button"
                  onClick={() => setSelectedBoard(board)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    selectedBoard === board
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  }`}
                >
                  {board}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-blue-50 pt-4">
            <div className="flex flex-wrap items-center gap-5">
              <label className="flex items-center gap-3 text-sm text-slate-700">
                <span className="font-medium">Max Fee:</span>
                <input
                  type="range"
                  min={20000}
                  max={250000}
                  step={5000}
                  value={maxFee}
                  onChange={(e) => setMaxFee(Number(e.target.value))}
                  className="accent-blue-600"
                />
                <span className="w-24 font-bold text-blue-700">
                  ₹{maxFee.toLocaleString('en-IN')}
                </span>
              </label>

              <label className="flex items-center gap-3 text-sm text-slate-700">
                <span className="font-medium">Max Distance:</span>
                <input
                  type="range"
                  min={2}
                  max={10}
                  step={0.5}
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="accent-blue-600"
                />
                <span className="w-16 font-bold text-blue-700">
                  {maxDistance} km
                </span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={admissionsOnly}
                  onChange={(e) => setAdmissionsOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-blue-200 text-blue-600 focus:ring-blue-500"
                />
                <CheckCircle2 className="h-4 w-4 text-sky-600" />
                Admissions open only
              </label>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-blue-100 bg-blue-50/40 px-3 py-1.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Showing{' '}
            <span className="font-bold text-slate-900">{filteredSchools.length}</span>{' '}
            {filteredSchools.length === 1 ? 'school' : 'schools'}
            {showSavedOnly && ' in your shortlist'}
          </p>
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Clear compare ({compareIds.length}/3)
            </button>
          )}
        </div>

        {/* Grid */}
        {filteredSchools.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchools.map((school) => (
              <SchoolCard
                key={school.id}
                school={school}
                isSaved={savedIds.includes(school.id)}
                isCompared={compareIds.includes(school.id)}
                onToggleSave={toggleSave}
                onToggleCompare={toggleCompare}
                onViewDetails={setActiveSchool}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-12 text-center">
            <p className="text-lg font-bold text-slate-900">No schools match your filters</p>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search query, fee range, or board selection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Reset all filters
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <SchoolModal
        school={activeSchool}
        isSaved={activeSchool ? savedIds.includes(activeSchool.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setActiveSchool(null)}
      />

      {showCompareModal && (
        <CompareModal
          schools={comparedSchools}
          onRemove={toggleCompare}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </div>
  )
}
