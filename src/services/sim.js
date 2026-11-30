// Time-based tracking simulation.
// The status of a request is DERIVED from (now - createdAt), so nothing needs to
// be stored per tick and a page refresh just continues where it was.
// With a real backend, replace computeTrack() with the status the server
// (or a realtime channel) sends, and keep the rest of the UI unchanged.
import { bezier, curveControl, clamp } from '../utils'

export const STATUS_KEYS = ['sent', 'searching', 'accepted', 'on_way', 'arrived', 'completed']

// Seconds since creation at which each phase ends.
export const PHASE = { sent: 2, searching: 5, accepted: 8, travel: 40 }
const ACTIVE_WINDOW_MS = 3 * 60 * 60 * 1000

export function estimateEta(distKm, domain) {
  return Math.max(2, Math.round(distKm * (domain === 'sos' ? 2 : 2.6)))
}

export function isFinished(req) {
  return Boolean(req.completedAt || req.cancelledAt)
}
export function isActive(req, now = Date.now()) {
  return !isFinished(req) && now - req.createdAt < ACTIVE_WINDOW_MS
}

export function computeTrack(req, now = Date.now()) {
  if (req.cancelledAt) {
    return { idx: -1, key: 'cancelled', progress: 0, searchProgress: 1, etaMin: 0, providerPos: null, hasProvider: false }
  }
  const el = (now - req.createdAt) / 1000
  const travelEnd = PHASE.accepted + PHASE.travel
  let idx
  if (req.completedAt) idx = 5
  else if (el < PHASE.sent) idx = 0
  else if (el < PHASE.searching) idx = 1
  else if (el < PHASE.accepted) idx = 2
  else if (el < travelEnd) idx = 3
  else idx = 4

  const progress = idx >= 4 ? 1 : idx === 3 ? clamp((el - PHASE.accepted) / PHASE.travel, 0, 1) : 0
  const searchProgress = idx >= 2 ? 1 : clamp((el - PHASE.sent) / (PHASE.searching - PHASE.sent), 0, 1)
  const etaMin = idx >= 4 ? 0 : Math.max(1, Math.ceil(req.eta * (1 - progress)))

  const a = req.providerStart
  const b = req.userPos
  const providerPos = idx >= 2 && a && b ? bezier(a, curveControl(a, b), b, progress) : null
  return { idx, key: STATUS_KEYS[idx], progress, searchProgress, etaMin, providerPos, hasProvider: idx >= 2 }
}
