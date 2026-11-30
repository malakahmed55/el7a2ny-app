// Cairo Metro (lines 1–3) route planner. Demo data: coordinates are approximate
// and fares/timings are estimates. Replace `stations`/`lines` with a real GTFS
// feed or routing API later; `planRoute()` keeps the same output shape.
import { haversine } from './utils'

// id: [ar, en, lat, lng]
const S = {
  newmarg: ['المرج الجديدة', 'New El-Marg', 30.1637, 31.3386], marg: ['المرج', 'El-Marg', 30.1521, 31.3353],
  ezbet: ['عزبة النخل', 'Ezbet El-Nakhl', 30.1394, 31.3244], ainshams: ['عين شمس', 'Ain Shams', 30.1311, 31.319],
  matareya: ['المطرية', 'El-Matareyya', 30.1214, 31.3141], zaitoun: ['حدائق الزيتون', 'Hadayek El-Zaitoun', 30.1067, 31.3109],
  saray: ['سراي القبة', 'Saray El-Qobba', 30.0985, 31.3045], qobba: ['كوبري القبة', 'Kobri El-Qobba', 30.0872, 31.2868],
  demerdash: ['الدمرداش', 'El-Demerdash', 30.0775, 31.2778], ghamra: ['غمرة', 'Ghamra', 30.0693, 31.2645],
  shohadaa: ['الشهداء', 'Al-Shohadaa', 30.0612, 31.2461], orabi: ['عرابي', 'Orabi', 30.0565, 31.242],
  nasser: ['جمال عبد الناصر', 'Gamal Abdel Nasser', 30.0535, 31.2386], sadat: ['السادات', 'Sadat', 30.0444, 31.2343],
  saad: ['سعد زغلول', 'Saad Zaghloul', 30.0366, 31.2382], zeinab: ['السيدة زينب', 'Sayeda Zeinab', 30.0293, 31.2352],
  malek: ['الملك الصالح', 'El-Malek El-Saleh', 30.017, 31.2308], margirgis: ['مار جرجس', 'Mar Girgis', 30.006, 31.2297],
  zahraa: ['الزهراء', 'El-Zahraa', 29.9954, 31.2315], maadi: ['المعادي', 'Maadi', 29.96, 31.2576],

  shubra: ['شبرا الخيمة', 'Shubra El-Kheima', 30.1222, 31.2447], khalafawy: ['الخلفاوي', 'El-Khalafawy', 30.097, 31.2455],
  teresa: ['سانت تريزا', 'St. Teresa', 30.0885, 31.2458], rodelfarag: ['روض الفرج', 'Rod El-Farag', 30.0803, 31.2455],
  masarra: ['مسرة', 'Masarra', 30.071, 31.245], attaba: ['العتبة', 'Attaba', 30.0527, 31.2468],
  naguib: ['محمد نجيب', 'Mohamed Naguib', 30.0455, 31.2457], opera: ['الأوبرا', 'Opera', 30.042, 31.225],
  dokki: ['الدقي', 'Dokki', 30.0384, 31.2125], bohoth: ['البحوث', 'El-Bohoth', 30.036, 31.2005],
  cairouni: ['جامعة القاهرة', 'Cairo University', 30.026, 31.201], faisal: ['فيصل', 'Faisal', 30.0171, 31.1964],
  giza: ['الجيزة', 'Giza', 30.0107, 31.2072], ommasryeen: ['أم المصريين', 'Omm El-Masryeen', 30.0054, 31.2085],
  mounib: ['المنيب', 'El-Mounib', 29.9818, 31.2122],

  adlymansour: ['عدلي منصور', 'Adly Mansour', 30.1478, 31.421], haykestep: ['الهايكستب', 'El-Haykestep', 30.1405, 31.4012],
  qobaa3: ['قباء', 'Qobaa', 30.1305, 31.383], nozha: ['النزهة', 'El-Nozha', 30.1196, 31.3694],
  nadi: ['نادي الشمس', 'Nadi El-Shams', 30.114, 31.362], alfmaskan: ['ألف مسكن', 'Alf Maskan', 30.105, 31.3556],
  heliopolis: ['ميدان الجامعة (هليوبوليس)', 'Heliopolis Sq.', 30.092, 31.3427], haroun: ['هارون', 'Haroun', 30.0869, 31.338],
  ahram: ['الأهرام', 'Al-Ahram', 30.0834, 31.3326], kolbanat: ['كلية البنات', 'Koleyet El-Banat', 30.0761, 31.3299],
  stadium: ['الاستاد', 'Stadium', 30.072, 31.319], fairzone: ['أرض المعارض', 'Fair Zone', 30.0735, 31.304],
  abbassia: ['العباسية', 'Abbassia', 30.0731, 31.2824], abdou: ['عبده باشا', 'Abdou Pasha', 30.0658, 31.2745],
  geish: ['الجيش', 'El-Geish', 30.062, 31.264], babshaaria: ['باب الشعرية', 'Bab El-Shaaria', 30.054, 31.256],
  maspero: ['ماسبيرو', 'Maspero', 30.056, 31.231], safaa: ['صفاء حجازي', 'Safaa Hegazy', 30.06, 31.222],
  kitkat: ['الكيت كات', 'Kit Kat', 30.066, 31.213],
}

export const stations = Object.fromEntries(
  Object.entries(S).map(([id, [ar, en, lat, lng]]) => [id, { id, name: { ar, en }, pos: [lat, lng] }])
)

export const lines = {
  1: { color: '#2563eb', name: { ar: 'الخط الأول', en: 'Line 1' }, stops: ['newmarg','marg','ezbet','ainshams','matareya','zaitoun','saray','qobba','demerdash','ghamra','shohadaa','orabi','nasser','sadat','saad','zeinab','malek','margirgis','zahraa','maadi'] },
  2: { color: '#dc2626', name: { ar: 'الخط الثاني', en: 'Line 2' }, stops: ['shubra','khalafawy','teresa','rodelfarag','masarra','shohadaa','attaba','naguib','sadat','opera','dokki','bohoth','cairouni','faisal','giza','ommasryeen','mounib'] },
  3: { color: '#16a34a', name: { ar: 'الخط الثالث', en: 'Line 3' }, stops: ['adlymansour','haykestep','qobaa3','nozha','nadi','alfmaskan','heliopolis','haroun','ahram','kolbanat','stadium','fairzone','abbassia','abdou','geish','babshaaria','attaba','nasser','maspero','safaa','kitkat'] },
}
// Interchanges: Al-Shohadaa (1/2), Sadat (1/2), Attaba (2/3), Gamal Abdel Nasser (1/3).

// Places a user can type: all stations + a few landmarks/neighbourhoods.
const L = (ar, en, lat, lng) => ({ id: 'lm-' + en.toLowerCase().replace(/\W+/g, '-'), name: { ar, en }, pos: [lat, lng], landmark: true })
export const places = [
  ...Object.values(stations).map(s => ({ ...s, station: true })),
  L('مدينة نصر', 'Nasr City', 30.068, 31.329),
  L('سيتي ستارز', 'City Stars', 30.0731, 31.3461),
  L('مصر الجديدة', 'Heliopolis', 30.0875, 31.3225),
  L('وسط البلد', 'Downtown', 30.0505, 31.2395),
  L('ميدان التحرير', 'Tahrir Square', 30.0444, 31.2357),
  L('محطة رمسيس', 'Ramses Station', 30.0626, 31.2467),
  L('الزمالك', 'Zamalek', 30.0609, 31.2193),
  L('المهندسين', 'Mohandessin', 30.0561, 31.2),
  L('مطار القاهرة', 'Cairo Airport', 30.1219, 31.4056),
  L('القاهرة الجديدة', 'New Cairo', 30.0074, 31.4913),
  L('الأهرامات', 'Giza Pyramids', 29.9792, 31.1342),
  L('شبرا', 'Shubra', 30.0833, 31.2456),
]

export function searchPlaces(q, lang = 'ar', limit = 6) {
  const s = q.trim().toLowerCase()
  if (!s) return places.filter(p => p.landmark).slice(0, limit)
  return places
    .filter(p => p.name.ar.includes(q.trim()) || p.name.en.toLowerCase().includes(s))
    .sort((a, b) => Number(!!a.station) - Number(!!b.station))
    .slice(0, limit)
}
export const findPlace = (q, lang) => {
  const s = q.trim().toLowerCase()
  return places.find(p => p.name.ar === q.trim() || p.name.en.toLowerCase() === s) || null
}

// ── graph ─────────────────────────────────────────────────────────────────
const WALK_M_PER_MIN = 80
const MIN_PER_STOP = 2.3
const BOARD_MIN = 3 // wait + enter when starting or after a transfer
const nodeKey = (id, line) => `${id}|${line}`

function buildGraph(transferPenalty) {
  const adj = new Map()
  const add = (a, b, cost, meta) => {
    if (!adj.has(a)) adj.set(a, [])
    adj.get(a).push({ to: b, cost, ...meta })
  }
  const byStation = {}
  for (const [ln, line] of Object.entries(lines)) {
    line.stops.forEach((id, i) => {
      ;(byStation[id] ||= []).push(Number(ln))
      if (i > 0) {
        const prev = line.stops[i - 1]
        add(nodeKey(prev, ln), nodeKey(id, ln), MIN_PER_STOP, { ride: true, line: Number(ln) })
        add(nodeKey(id, ln), nodeKey(prev, ln), MIN_PER_STOP, { ride: true, line: Number(ln) })
      }
    })
  }
  for (const [id, lns] of Object.entries(byStation)) {
    for (const a of lns) for (const b of lns) if (a !== b) add(nodeKey(id, a), nodeKey(id, b), transferPenalty, { transfer: true })
  }
  return { adj, byStation }
}

function nearestStations(pos, n = 3) {
  return Object.values(stations)
    .map(s => ({ s, km: haversine(pos, s.pos) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n)
}

function dijkstra(graph, starts) {
  const dist = new Map()
  const prev = new Map()
  const queue = starts.map(([k, c]) => [c, k])
  starts.forEach(([k, c]) => dist.set(k, c))
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0])
    const [d, u] = queue.shift()
    if (d > (dist.get(u) ?? Infinity)) continue
    for (const e of graph.adj.get(u) || []) {
      const nd = d + e.cost
      if (nd < (dist.get(e.to) ?? Infinity)) {
        dist.set(e.to, nd)
        prev.set(e.to, { from: u, edge: e })
        queue.push([nd, e.to])
      }
    }
  }
  return { dist, prev }
}

/**
 * from/to: { pos:[lat,lng], name:{ar,en} }
 * mode: 'fastest' | 'fewest' (fewest transfers)
 * Returns { minutes, transfers, km, stops, fare, steps[], path[[lat,lng]], walkOnly }
 */
export function planRoute(from, to, mode = 'fastest') {
  const direct = haversine(from.pos, to.pos)
  const walkMin = (direct * 1000 * 1.25) / WALK_M_PER_MIN // 1.25 = street winding factor
  const graph = buildGraph(mode === 'fewest' ? 25 : 6)

  const starts = []
  const startWalk = {}
  for (const { s, km } of nearestStations(from.pos)) {
    const w = (km * 1000 * 1.25) / WALK_M_PER_MIN
    startWalk[s.id] = { km, w }
    for (const ln of graph.byStation[s.id] || []) starts.push([nodeKey(s.id, ln), w + BOARD_MIN])
  }
  const { dist, prev } = dijkstra(graph, starts)

  let best = null
  for (const { s, km } of nearestStations(to.pos)) {
    const w = (km * 1000 * 1.25) / WALK_M_PER_MIN
    for (const ln of graph.byStation[s.id] || []) {
      const k = nodeKey(s.id, ln)
      const total = (dist.get(k) ?? Infinity) + w
      if (!best || total < best.total) best = { total, k, endWalk: { km, w }, station: s }
    }
  }

  // Walking beats the metro for short hops.
  if (!best || walkMin <= best.total || direct < 0.8) {
    return {
      walkOnly: true,
      minutes: Math.max(1, Math.round(walkMin)),
      transfers: 0,
      km: direct * 1.25,
      stops: 0,
      fare: 0,
      steps: [{ kind: 'walk', minutes: Math.max(1, Math.round(walkMin)), km: direct * 1.25, toName: to.name }],
      path: [from.pos, to.pos],
      legs: [],
    }
  }

  // Reconstruct node chain.
  const chain = [best.k]
  while (prev.has(chain[0])) chain.unshift(prev.get(chain[0]).from)
  const first = chain[0].split('|')
  const startStation = stations[first[0]]

  // Group consecutive ride edges into legs.
  const steps = []
  const path = [from.pos, startStation.pos]
  steps.push({ kind: 'walk', minutes: Math.max(1, Math.round(startWalk[startStation.id].w)), km: startWalk[startStation.id].km * 1.25, toName: startStation.name })
  let leg = null
  let transfers = 0
  let stops = 0
  for (let i = 1; i < chain.length; i++) {
    const [id, ln] = chain[i].split('|')
    const [pid, pln] = chain[i - 1].split('|')
    if (pln !== ln) {
      if (leg) steps.push(leg)
      leg = null
      transfers++
      steps.push({ kind: 'transfer', station: stations[id], line: Number(ln) })
      continue
    }
    if (!leg) leg = { kind: 'ride', line: Number(ln), from: stations[pid], to: stations[id], stops: 0, path: [stations[pid].pos] }
    leg.to = stations[id]
    leg.path.push(stations[id].pos)
    leg.stops++
    stops++
    path.push(stations[id].pos)
  }
  if (leg) steps.push(leg)
  steps.forEach(s => {
    if (s.kind === 'ride') s.minutes = Math.round(s.stops * MIN_PER_STOP)
  })
  const endStation = best.station
  path.push(to.pos)
  if (best.endWalk.km > 0.05) steps.push({ kind: 'walk', minutes: Math.max(1, Math.round(best.endWalk.w)), km: best.endWalk.km * 1.25, toName: to.name })

  let km = startWalk[startStation.id].km * 1.25 + best.endWalk.km * 1.25
  for (let i = 1; i < path.length - 1; i++) km += haversine(path[i - 1], path[i])
  // fare tiers by stations travelled (estimate)
  const fare = stops <= 9 ? 8 : stops <= 16 ? 10 : stops <= 23 ? 15 : 20
  const farWalk = Math.max(startWalk[startStation.id].km, best.endWalk.km) > 2
  return { walkOnly: false, farWalk, minutes: Math.round(best.total), transfers, km, stops, fare, steps, path, startStation, endStation, legs: steps.filter(x => x.kind === 'ride') }
}
