// Small pure helpers (geo math, formatting, image resizing).

const R = 6371 // earth radius, km
const rad = d => (d * Math.PI) / 180
const deg = r => (r * 180) / Math.PI

/** Distance in km between two [lat,lng] points. */
export function haversine(a, b) {
  const dLat = rad(b[0] - a[0])
  const dLng = rad(b[1] - a[1])
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Point reached from `p` after travelling `km` on `bearingDeg`. */
export function destination(p, km, bearingDeg) {
  const d = km / R
  const br = rad(bearingDeg)
  const lat1 = rad(p[0])
  const lng1 = rad(p[1])
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(br))
  const lng2 =
    lng1 +
    Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2))
  return [deg(lat2), deg(lng2)]
}

/** Quadratic bezier between a and b, bent sideways so it looks like a road. */
export function curveControl(a, b, bend = 0.25) {
  const mx = (a[0] + b[0]) / 2
  const my = (a[1] + b[1]) / 2
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  return [mx - dy * bend, my + dx * bend]
}
export function bezier(a, c, b, t) {
  const u = 1 - t
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]
}
export function bezierPath(a, b, steps = 24) {
  const c = curveControl(a, b)
  return Array.from({ length: steps + 1 }, (_, i) => bezier(a, c, b, i / steps))
}

export const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export function fmtKm(km, lang = 'ar') {
  if (km < 1) return `${Math.round(km * 1000)} ${lang === 'ar' ? 'م' : 'm'}`
  return `${km.toFixed(1)} ${lang === 'ar' ? 'كم' : 'km'}`
}
export function fmtSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
export function fmtAgo(ts, lang = 'ar') {
  const m = Math.round((Date.now() - ts) / 60000)
  if (m < 1) return lang === 'ar' ? 'الآن' : 'just now'
  if (m < 60) return lang === 'ar' ? `من ${m} دقيقة` : `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return lang === 'ar' ? `من ${h} ساعة` : `${h} h ago`
  const d = Math.round(h / 24)
  return lang === 'ar' ? `من ${d} يوم` : `${d} d ago`
}

/** Egyptian mobile number: 01[0125] + 8 digits. Accepts Arabic-Indic digits and +20. */
export function normalizePhone(raw) {
  const ascii = String(raw || '')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\s-]/g, '')
    .replace(/^\+?20/, '0')
  return ascii
}
export const isEgyptPhone = raw => /^01[0125]\d{8}$/.test(normalizePhone(raw))

/** Downscale an image File to a small JPEG data URL so it fits in localStorage. */
export function resizeImage(file, max = 480, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('bad image'))
    }
    img.src = url
  })
}
