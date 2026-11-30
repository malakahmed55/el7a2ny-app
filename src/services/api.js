// ─────────────────────────────────────────────────────────────────────────────
// DATA LAYER  (mock, backed by localStorage)
//
// This is the ONLY file that knows where data lives. Every function is async and
// returns plain JSON, so swapping in a real database means re-implementing the
// functions below with fetch()/SDK calls (Supabase, Firebase, your own REST API…)
// and nothing else in the app has to change.
//
// Entities:  requests · applicants (provider sign-ups) · providers (derived)
// ─────────────────────────────────────────────────────────────────────────────
import { seedProviders, seedApplicants, seedRequests, serviceKinds, caseTypes } from '../data'
import { destination, uid, normalizePhone } from '../utils'
import { estimateEta, PHASE } from './sim'

const KEY = 'el7a2ny.db.v1'
const LATENCY = 220 // ms, so loading states are visible in the demo
const wait = (ms = LATENCY) => new Promise(r => setTimeout(r, ms))

let memory = null // fallback when localStorage is unavailable
function read() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  if (memory) return memory
  return { requests: seedRequests, applicants: seedApplicants.map(a => ({ ...a, createdAt: Date.now() })) }
}
function write(db) {
  memory = db
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    // quota exceeded (e.g. big photos): drop photos from history and retry once
    try {
      const slim = { ...db, requests: db.requests.map(r => ({ ...r, photo: undefined })) }
      localStorage.setItem(KEY, JSON.stringify(slim))
    } catch { /* keep in memory only */ }
  }
}
const mutate = fn => {
  const db = read()
  const out = fn(db)
  write(db)
  return out
}

// ── providers ───────────────────────────────────────────────────────────────
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

function applicantToProvider(a) {
  const services = [...new Set(a.kinds.flatMap(k => serviceKinds.find(s => s.id === k)?.serves || []))]
  const label = lang => a.kinds.map(k => serviceKinds.find(s => s.id === k)?.label[lang]).filter(Boolean).join(' + ')
  const roadside = services.some(s => !caseTypes.some(c => c.id === s))
  return {
    id: 'u-' + a.id,
    domain: roadside ? 'roadside' : 'sos',
    name: { ar: a.name, en: a.name },
    kind: { ar: label('ar'), en: label('en') },
    services,
    rating: 4.5,
    jobs: 0,
    car: { ar: 'مركبة مسجّلة', en: 'Registered vehicle' },
    plate: '—',
    phone: a.phone,
    dist: 1 + (hash(a.id) % 45) / 10, // demo placement; real app uses live provider GPS
    bearing: hash(a.id + 'b') % 360,
    price: roadside ? [100, 300] : undefined,
    isNew: true,
  }
}

const allProviders = applicants => [
  ...seedProviders,
  ...applicants.filter(a => a.state === 'approved').map(applicantToProvider),
]

export const api = {
  /** Everything the app needs. `fast` skips the demo latency (used for refreshes). */
  async snapshot(fast = false) {
    if (!fast) await wait()
    const { requests, applicants } = read()
    return { requests, applicants, providers: allProviders(applicants) }
  },

  // ── requests ──────────────────────────────────────────────────────────────
  /** domain: 'sos' | 'roadside'. providerId optional (roadside lets the user pick). */
  async createRequest({ domain, type, notes = '', photo = null, userPos, userAccuracy = null, providerId = null }) {
    await wait(350)
    const { applicants } = read()
    const providers = allProviders(applicants)
    const candidates = providers.filter(p => p.services.includes(type))
    if (!candidates.length) throw new Error('no_provider')
    // Auto-match score: closer is better, a higher rating nudges a provider ahead.
    const score = p => p.dist - (p.rating - 4)
    const best =
      (providerId && candidates.find(p => p.id === providerId)) ||
      [...candidates].sort((a, b) => score(a) - score(b))[0]
    const req = {
      id: uid(),
      domain,
      type,
      notes: notes.trim(),
      photo,
      userPos,
      userAccuracy,
      providerId: best.id,
      providerStart: destination(userPos, best.dist, best.bearing),
      distKm: best.dist,
      eta: estimateEta(best.dist, domain),
      searchRadiusKm: Math.max(5, Math.ceil(best.dist)),
      price: best.price || null,
      createdAt: Date.now(),
      messages: [],
    }
    return mutate(db => {
      db.requests = [req, ...db.requests]
      return req
    })
  },

  async cancelRequest(id) {
    await wait(150)
    return mutate(db => {
      const r = db.requests.find(x => x.id === id)
      if (r && !r.completedAt) r.cancelledAt = Date.now()
      return r
    })
  },
  /** Demo helper: jump the simulation to "provider arrived". */
  async skipAhead(id) {
    return mutate(db => {
      const r = db.requests.find(x => x.id === id)
      if (r && !r.completedAt && !r.cancelledAt) r.createdAt = Math.min(r.createdAt, Date.now() - (PHASE.accepted + PHASE.travel + 1) * 1000)
      return r
    })
  },
  async completeRequest(id) {
    await wait(150)
    return mutate(db => {
      const r = db.requests.find(x => x.id === id)
      if (r && !r.cancelledAt) r.completedAt = Date.now()
      return r
    })
  },
  async rateRequest(id, rating, comment = '') {
    await wait(150)
    return mutate(db => {
      const r = db.requests.find(x => x.id === id)
      if (r) Object.assign(r, { rating, comment: comment.trim() })
      return r
    })
  },
  async sendMessage(id, from, text) {
    return mutate(db => {
      const r = db.requests.find(x => x.id === id)
      if (!r) return null
      const m = { id: uid(), from, text, ts: Date.now() }
      r.messages = [...(r.messages || []), m]
      return m
    })
  },

  // ── provider sign-up + admin review ─────────────────────────────────────
  async registerApplicant({ name, phone, kinds, docs, vehicle }) {
    await wait(400)
    const phoneN = normalizePhone(phone)
    return mutate(db => {
      if (db.applicants.some(a => a.phone === phoneN && a.state !== 'rejected')) throw new Error('duplicate_phone')
      const a = { id: uid(), name: name.trim(), phone: phoneN, kinds, docs, vehicle: vehicle || '', state: 'pending', createdAt: Date.now() }
      db.applicants = [a, ...db.applicants]
      return a
    })
  },
  async reviewApplicant(id, state) {
    await wait(200)
    return mutate(db => {
      const a = db.applicants.find(x => x.id === id)
      if (a) Object.assign(a, { state, reviewedAt: Date.now() })
      return a
    })
  },

  /** Dev helper: wipe local demo data. */
  async reset() {
    memory = null
    try { localStorage.removeItem(KEY) } catch { /* ignore */ }
  },
}
