import { useState } from 'react'
import {
  Compass,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react'

const STORAGE_USERS_KEY = 'schoolscout_parents'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || []
  } catch {
    return []
  }
}

export default function AuthPage({ mode, onSwitchMode, onSuccess, onBack }) {
  const isLogin = mode === 'login'

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [childGrade, setChildGrade] = useState('Grade 1 – 5')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    const users = loadUsers()

    if (isLogin) {
      const matched = users.find(
        (u) => u.email === cleanEmail && u.password === password
      )
      if (!matched) {
        setError('Invalid email or password. Please register if you are new.')
        return
      }
      onSuccess({
        name: matched.name,
        email: matched.email,
        phone: matched.phone,
        childGrade: matched.childGrade,
      })
      return
    }

    // Register flow
    if (!fullName.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (users.some((u) => u.email === cleanEmail)) {
      setError('An account with this email already exists. Please log in.')
      return
    }

    const newUser = {
      name: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      childGrade,
      password,
    }
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify([...users, newUser]))
    onSuccess({
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      childGrade: newUser.childGrade,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Top bar */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50"
          >
            <ArrowLeft className="h-4 w-4 text-blue-600" />
            Back to SchoolScout
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              School<span className="text-blue-600">Scout</span>
            </span>
          </div>
        </div>

        {/* Auth Card */}
        <div className="grid overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100/60 lg:grid-cols-12">
          {/* Left Info Panel */}
          <div className="hidden flex-col justify-between bg-gradient-to-br from-blue-600 via-blue-700 to-sky-600 p-10 text-white lg:col-span-5 lg:flex">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" />
                Parent Portal
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight">
                {isLogin
                  ? 'Welcome back, parent!'
                  : 'Create your free parent account'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                Save your shortlisted schools, compare fees side by side, and stay
                updated on admissions openings.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-blue-50">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-200" />
                Shortlist and organize favorite schools
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-200" />
                Compare boards, ratings, and annual fees
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-200" />
                Quick access to school admissions contacts
              </li>
            </ul>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <div className="mb-6">
              <h1 className="text-2xl font-extrabold text-slate-900">
                {isLogin ? 'Parent Login' : 'Parent Registration'}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {isLogin
                  ? 'Sign in with your email and password to continue.'
                  : 'Fill in your details below to get started with SchoolScout.'}
              </p>
            </div>

            {error && (
              <div className="mb-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        required
                        className="w-full rounded-xl border border-blue-100 bg-sky-50/30 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-blue-100 bg-sky-50/30 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com"
                    required
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Child&apos;s Target Grade
                  </label>
                  <select
                    value={childGrade}
                    onChange={(e) => setChildGrade(e.target.value)}
                    className="w-full rounded-xl border border-blue-100 bg-sky-50/30 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option>Pre-K / Kindergarten</option>
                    <option>Grade 1 – 5</option>
                    <option>Grade 6 – 8</option>
                    <option>Grade 9 – 10</option>
                    <option>Grade 11 – 12</option>
                  </select>
                </div>
              )}

              <div className={`grid gap-4 ${!isLogin ? 'sm:grid-cols-2' : ''}`}>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      required
                      className="w-full rounded-xl border border-blue-100 bg-sky-50/30 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        required
                        className="w-full rounded-xl border border-blue-100 bg-sky-50/30 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 border-t border-blue-50 pt-5 text-center text-sm text-slate-600">
              {isLogin ? (
                <>
                  New to SchoolScout?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setError('')
                      onSwitchMode('register')
                    }}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Register as a parent
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setError('')
                      onSwitchMode('login')
                    }}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Log in here
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
