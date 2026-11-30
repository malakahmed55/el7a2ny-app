// Seed / reference data. Every label is { ar, en }.
// When a real database arrives, `providers` and `applicants` move there;
// `caseTypes`, `issues` and `serviceKinds` stay as app constants.

export const caseTypes = [
  { id: 'medical', icon: '🩺', label: { ar: 'حالة طبية', en: 'Medical' } },
  { id: 'first_aid', icon: '🩹', label: { ar: 'إسعافات أولية', en: 'First aid' } },
  { id: 'transport', icon: '🚑', label: { ar: 'نقل مريض', en: 'Patient transport' } },
]

export const issues = [
  { id: 'flat', icon: '🛞', label: { ar: 'تغيير كاوتش', en: 'Flat tyre' } },
  { id: 'battery', icon: '🔋', label: { ar: 'بطارية', en: 'Battery' } },
  { id: 'engine', icon: '⚙️', label: { ar: 'موتور', en: 'Engine' } },
  { id: 'fuel', icon: '⛽', label: { ar: 'بنزين', en: 'Fuel' } },
  { id: 'mech', icon: '🔧', label: { ar: 'ميكانيكا', en: 'Mechanic' } },
  { id: 'tow', icon: '🚛', label: { ar: 'ونش', en: 'Tow truck' } },
  { id: 'other', icon: '❓', label: { ar: 'أخرى', en: 'Other' } },
]

// What a provider can sign up as -> which request types it can serve.
export const serviceKinds = [
  { id: 'doctor', label: { ar: 'دكتور', en: 'Doctor' }, serves: ['medical'] },
  { id: 'first_aid', label: { ar: 'إسعافات أولية', en: 'First aid' }, serves: ['first_aid'] },
  { id: 'driver', label: { ar: 'سواق', en: 'Driver' }, serves: ['transport'] },
  { id: 'mechanic', label: { ar: 'ميكانيكي', en: 'Mechanic' }, serves: ['mech', 'engine', 'other'] },
  { id: 'tow', label: { ar: 'ونش', en: 'Tow truck' }, serves: ['tow'] },
  { id: 'flat', label: { ar: 'تغيير كاوتش', en: 'Tyre repair' }, serves: ['flat'] },
  { id: 'battery', label: { ar: 'بطاريات', en: 'Batteries' }, serves: ['battery'] },
  { id: 'fuel', label: { ar: 'بنزين', en: 'Fuel delivery' }, serves: ['fuel'] },
]

// domain: 'sos' | 'roadside'. dist = km from the user, bearing = compass degrees.
export const seedProviders = [
  { id: 'p1', domain: 'sos', name: { ar: 'د. أحمد سمير', en: 'Dr. Ahmed Samir' }, kind: { ar: 'دكتور + سواق', en: 'Doctor + driver' }, services: ['medical', 'transport'], rating: 4.8, jobs: 126, car: { ar: 'تويوتا كورولا بيضاء', en: 'White Toyota Corolla' }, plate: 'ق ب ج 4821', phone: '01000000000', dist: 1.8, bearing: 300 },
  { id: 'p2', domain: 'sos', name: { ar: 'د. نهى فؤاد', en: 'Dr. Noha Fouad' }, kind: { ar: 'دكتورة', en: 'Doctor' }, services: ['medical'], rating: 4.9, jobs: 203, car: { ar: 'هيونداي النترا فضي', en: 'Silver Hyundai Elantra' }, plate: 'م ن ر 7730', phone: '01000000001', dist: 3.1, bearing: 40 },
  { id: 'p3', domain: 'sos', name: { ar: 'حسام الدين', en: 'Hossam El-Din' }, kind: { ar: 'إسعافات أولية + سواق', en: 'First aid + driver' }, services: ['first_aid', 'transport'], rating: 4.5, jobs: 74, car: { ar: 'كيا سيراتو سوداء', en: 'Black Kia Cerato' }, plate: 'ع هـ د 1259', phone: '01000000002', dist: 2.4, bearing: 160 },
  { id: 'p4', domain: 'sos', name: { ar: 'هبة سالم', en: 'Heba Salem' }, kind: { ar: 'إسعافات أولية', en: 'First aid' }, services: ['first_aid'], rating: 4.7, jobs: 58, car: { ar: 'موتوسيكل إسعاف', en: 'Rapid-response motorbike' }, plate: 'ب ب ن 905', phone: '01000000003', dist: 4.2, bearing: 250 },
  { id: 'p5', domain: 'sos', name: { ar: 'عمرو خالد', en: 'Amr Khaled' }, kind: { ar: 'سواق نقل مرضى', en: 'Patient-transport driver' }, services: ['transport'], rating: 4.4, jobs: 91, car: { ar: 'ميكروباص مجهز', en: 'Equipped minibus' }, plate: 'ر ك ص 6642', phone: '01000000004', dist: 3.8, bearing: 95 },

  { id: 'm1', domain: 'roadside', name: { ar: 'ورشة الأمل', en: 'El-Amal Workshop' }, kind: { ar: 'ميكانيكي متنقل', en: 'Mobile mechanic' }, services: ['mech', 'engine', 'battery', 'other'], rating: 4.6, jobs: 89, car: { ar: 'سوزوكي كارى', en: 'Suzuki Carry van' }, plate: 'س ر ط 3305', phone: '01100000000', dist: 3.4, bearing: 210, price: [150, 250] },
  { id: 'm2', domain: 'roadside', name: { ar: 'بنشر السلام', en: 'El-Salam Tyres' }, kind: { ar: 'تغيير كاوتش متنقل', en: 'Mobile tyre repair' }, services: ['flat'], rating: 4.3, jobs: 240, car: { ar: 'توك توك مجهز', en: 'Equipped tuk-tuk' }, plate: 'ط ت 118', phone: '01100000001', dist: 1.2, bearing: 20, price: [50, 120] },
  { id: 'm3', domain: 'roadside', name: { ar: 'ونش النجدة', en: 'El-Nagda Towing' }, kind: { ar: 'ونش', en: 'Tow truck' }, services: ['tow'], rating: 4.7, jobs: 152, car: { ar: 'ونش مرسيدس', en: 'Mercedes flatbed' }, plate: 'ن ج د 2210', phone: '01100000002', dist: 5.1, bearing: 330, price: [400, 700] },
  { id: 'm4', domain: 'roadside', name: { ar: 'بطاريات النيل', en: 'Nile Batteries' }, kind: { ar: 'بطاريات وتشغيل', en: 'Batteries & jump-start' }, services: ['battery'], rating: 4.5, jobs: 66, car: { ar: 'فان أبيض', en: 'White van' }, plate: 'ب ط ر 4471', phone: '01100000003', dist: 2.2, bearing: 120, price: [120, 300] },
  { id: 'm5', domain: 'roadside', name: { ar: 'بنزين دليفري', en: 'Fuel Express' }, kind: { ar: 'توصيل وقود', en: 'Fuel delivery' }, services: ['fuel'], rating: 4.2, jobs: 47, car: { ar: 'موتوسيكل', en: 'Motorbike' }, plate: 'و ق د 331', phone: '01100000004', dist: 2.7, bearing: 280, price: [80, 150] },
  { id: 'm6', domain: 'roadside', name: { ar: 'م. سيد حسن', en: 'Eng. Sayed Hassan' }, kind: { ar: 'ميكانيكي موتور', en: 'Engine mechanic' }, services: ['engine', 'mech', 'other'], rating: 4.9, jobs: 301, car: { ar: 'نيسان صني رمادي', en: 'Grey Nissan Sunny' }, plate: 'م ك ن 8120', phone: '01100000005', dist: 4.4, bearing: 60, price: [200, 400] },
  { id: 'm7', domain: 'roadside', name: { ar: 'ونش القاهرة السريع', en: 'Cairo Fast Tow' }, kind: { ar: 'ونش', en: 'Tow truck' }, services: ['tow'], rating: 4.4, jobs: 118, car: { ar: 'ونش إيسوزو', en: 'Isuzu tow truck' }, plate: 'ق س ر 5009', phone: '01100000006', dist: 6.3, bearing: 190, price: [350, 600] },
]

// Initial admin queue. `services` is derived from `kinds` (ids from serviceKinds).
export const seedApplicants = [
  { id: 'a1', name: 'مصطفى علي', phone: '01011111111', kinds: ['doctor'], docs: [{ name: 'كارنيه النقابة.pdf', size: 184000 }, { name: 'شهادة.jpg', size: 96000 }], state: 'pending', createdAt: 0 },
  { id: 'a2', name: 'هدى محمود', phone: '01122222222', kinds: ['first_aid', 'driver'], docs: [{ name: 'شهادة إسعافات.pdf', size: 210000 }, { name: 'رخصة قيادة.jpg', size: 120000 }], state: 'pending', createdAt: 0 },
  { id: 'a3', name: 'كريم عادل', phone: '01233333333', kinds: ['tow'], docs: [{ name: 'رخصة ونش.pdf', size: 150000 }], state: 'pending', createdAt: 0 },
]

export const seedRequests = [
  { id: 'seed-1', domain: 'roadside', type: 'battery', status: 'completed', providerId: 'm1', userPos: [30.068, 31.329], providerStart: [30.045, 31.31], distKm: 3.4, eta: 9, searchRadiusKm: 5, createdAt: Date.now() - 86400000, completedAt: Date.now() - 86400000 + 1800000, price: 250, rating: 5, messages: [] },
]

// Short, demo-only auto replies for the chat sheet.
export const autoReplies = {
  ar: ['تمام، أنا في الطريق ليك.', 'ممكن تبعتلي علامة مميزة جنبك؟', 'هوصل خلال دقايق إن شاء الله.', 'متقلقش، أنا قريب.'],
  en: ["Got it, I'm on my way.", 'Can you send a nearby landmark?', 'I will be there in a few minutes.', "Don't worry, I'm close."],
}

export const typeInfo = id => [...caseTypes, ...issues].find(x => x.id === id) || { icon: '❓', label: { ar: id, en: id } }
