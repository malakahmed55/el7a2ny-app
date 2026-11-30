// Flat dictionaries. {name} placeholders are filled by t(key, { name }).
// Data labels (services, providers…) live in data.js as { ar, en } objects.
const ar = {
  'app.name': 'إلحقني', 'min': 'دقيقة', 'egp': 'جنيه', 'jobs': 'خدمة', 'new': 'جديد', 'sending': 'جاري الإرسال…',
  'call': 'اتصال', 'message': 'رسالة',
  'nav.home': 'الرئيسية', 'nav.sos': 'طوارئ', 'nav.roadside': 'أعطال', 'nav.transport': 'مواصلات', 'nav.provider': 'مقدم خدمة',
  'banner.title': 'عندك طلب شغّال', 'banner.eta': 'يصل خلال {n} د', 'banner.open': 'متابعة',

  'st.sent': 'تم الإرسال', 'st.searching': 'جاري البحث', 'st.accepted': 'تم القبول', 'st.on_way': 'في الطريق',
  'st.arrived': 'وصل', 'st.completed': 'اكتمل', 'st.cancelled': 'ملغي',

  'home.tagline': 'مساعدتك على بعد خطوات منك', 'home.sosHint': 'اضغط وقت الطوارئ',
  'home.notice': 'إلحقني مش بديل لرقم الإسعاف الرسمي', 'home.call123': 'اتصل بالإسعاف 123',
  'home.services': 'الخدمات', 'home.tileSos': 'مساعدة طوارئ', 'home.tileSosSub': 'أقرب دكتور أو إسعاف',
  'home.tileRoad': 'عطل سيارة', 'home.tileRoadSub': 'ميكانيكي أو ونش', 'home.tileTransport': 'مواصلات القاهرة', 'home.tileTransportSub': 'أحسن طريق',
  'home.tileAdmin': 'لوحة الأدمن', 'home.tileAdminSub': 'مراجعة المقدمين', 'home.recent': 'طلباتك الأخيرة', 'home.none': 'لسه مفيش طلبات',

  'gps.on': 'GPS شغال', 'gps.loading': 'بنحدد موقعك…', 'gps.denied': 'الموقع مرفوض', 'gps.off': 'GPS مش متاح', 'gps.manual': 'موقع يدوي',
  'gps.acc': 'دقة {n} م', 'gps.picked': 'الموقع المحدد', 'gps.fallback': 'موقع تقريبي (مدينة نصر)',
  'gps.tap': 'اضغط على الخريطة لتعديل الموقع', 'gps.refresh': 'حدّث موقعي',
  'gps.warn': 'مقدرناش نحدد موقعك بدقة. اضغط على الخريطة وحدد مكانك قبل ما تبعت الطلب.',

  'sos.title': 'إيه اللي حصل؟', 'sos.loc': 'موقعك الحالي', 'sos.details': 'تفاصيل إضافية (اختياري)',
  'sos.note': 'هنبحث في نطاق 5 كم، ولو مفيش حد هنوسّع النطاق تدريجيًا.', 'sos.nearby': 'متاح دلوقتي: {n} في النطاق.',
  'sos.send': 'ابعت طلب الطوارئ',

  'track.title': 'طلبك', 'track.empty': 'مفيش طلب شغّال دلوقتي', 'track.notfound': 'الطلب ده مش موجود',
  'track.you': 'موقعك', 'track.searching': 'بندوّر على أقرب مقدم خدمة…', 'track.radius': 'نطاق البحث: {n} كم', 'track.expanded': 'وسّعنا النطاق',
  'track.accepted': 'مقدم الخدمة قبل طلبك وبيجهّز للتحرك.', 'track.onway': 'مقدم الخدمة جاي، يصل خلال {n} دقيقة', 'track.arrived': 'مقدم الخدمة وصل لموقعك.',
  'track.markDone': 'الخدمة تمت', 'track.rate': 'قيّم الخدمة', 'track.comment': 'تعليق (اختياري)', 'track.submitRating': 'ابعت التقييم', 'track.thanks': 'شكرًا على تقييمك!',
  'track.cancel': 'إلغاء الطلب', 'track.cancelTitle': 'تلغي الطلب؟', 'track.cancelText': 'مقدم الخدمة هيتبلّغ بالإلغاء.', 'track.cancelYes': 'أيوه، إلغاء', 'track.keep': 'لأ، كمّل',
  'track.cancelled': 'تم إلغاء الطلب', 'track.again': 'اطلب تاني', 'track.skip': 'تخطّي للوصول (تجربة)',

  'chat.empty': 'ابدأ المحادثة مع مقدم الخدمة', 'chat.type': 'اكتب رسالة…', 'chat.send': 'إرسال',

  'rd.title': 'عطل في العربية؟', 'rd.describe': 'اوصف المشكلة', 'rd.addPhoto': 'ضيف صورة (اختياري)', 'rd.removePhoto': 'شيل الصورة',
  'rd.loc': 'موقع العربية', 'rd.choose': 'اختار مقدم الخدمة', 'rd.sort': 'ترتيب', 'rd.byDist': 'الأقرب', 'rd.byRating': 'الأعلى تقييمًا', 'rd.byPrice': 'الأرخص',
  'rd.none': 'مفيش مقدمين متاحين للخدمة دي حاليًا.', 'rd.request': 'اطلب {name}', 'rd.find': 'دوّر على مساعدة',
  'rd.price': 'السعر المتوقع', 'rd.demoPay': 'الدفع تجريبي فقط حاليًا',

  'tr.title': 'خطط مشوارك', 'tr.from': 'من', 'tr.to': 'إلى', 'tr.search': 'ابحث عن أحسن طريق', 'tr.mine': 'موقعي', 'tr.swap': 'اعكس',
  'tr.fastest': 'الأسرع', 'tr.fewest': 'أقل تبديل', 'tr.transfers': 'تبديل', 'tr.distance': 'مسافة', 'tr.cost': 'تكلفة (تقريبي)',
  'tr.station': 'محطة', 'tr.place': 'مكان', 'tr.notfound': 'اختار المكان من القايمة اللي بتظهر وإنت بتكتب.', 'tr.same': 'نقطة البداية والنهاية نفس المكان.',
  'tr.walkOnly': 'المسافة قصيرة، المشي أسرع من المترو.', 'tr.walkTo': 'امشي لـ {name}', 'tr.walkMeta': '{m} دقيقة · {d}',
  'tr.rideTo': 'مترو → {name}', 'tr.rideMeta': 'ركوب: {from} · {n} محطات · {m} دقيقة', 'tr.transferAt': 'غيّر الخط في {name}',
  'tr.far': 'المكان بعيد عن أقرب محطة مترو، فكّر في تاكسي أو ميكروباص لجزء من المشوار.',
  'tr.demoNote': 'البيانات تجريبية لخطوط المترو 1 و2 و3 فقط، والأوقات والأسعار تقريبية.',

  'rg.title': 'سجّل كمقدم خدمة', 'rg.name': 'الاسم', 'rg.phone': 'رقم الموبايل', 'rg.kind': 'نوع الخدمة', 'rg.vehicle': 'بيانات المركبة', 'rg.vehiclePh': 'النوع ورقم اللوحة',
  'rg.docs': 'المستندات', 'rg.upload': 'ارفع الشهادات / الرخص (PDF أو صورة)', 'rg.send': 'ابعت للمراجعة', 'rg.new': 'تسجيل جديد',
  'rg.status.pending': 'حسابك قيد المراجعة', 'rg.status.approved': 'تم اعتماد حسابك', 'rg.status.rejected': 'تم رفض الطلب',
  'rg.statusText.pending': 'الأدمن هيراجع مستنداتك. مش هتظهر لأي مستخدم قبل الموافقة.',
  'rg.statusText.approved': 'بقيت بتظهر للمستخدمين القريبين منك ومتاح توصلك طلبات.',
  'rg.statusText.rejected': 'ممكن تراجع المستندات وتقدّم من جديد.',

  'ad.title': 'مراجعة مقدمي الخدمة', 'ad.login': 'دخول الأدمن', 'ad.pin': 'الرقم السري', 'ad.enter': 'دخول', 'ad.wrong': 'الرقم السري غلط', 'ad.demoPin': 'تجريبي: 1234', 'ad.logout': 'خروج',
  'ad.pending': 'معلّق', 'ad.approved': 'تمت الموافقة', 'ad.rejected': 'مرفوض', 'ad.today': 'طلبات اليوم', 'ad.complaints': 'شكاوى',
  'ad.tab.pending': 'معلّق', 'ad.tab.approved': 'معتمد', 'ad.tab.rejected': 'مرفوض', 'ad.tab.all': 'الكل',
  'ad.approve': 'موافقة', 'ad.reject': 'رفض', 'ad.reopen': 'إعادة للمراجعة', 'ad.empty': 'مفيش طلبات هنا', 'ad.reset': 'مسح بيانات التجربة',
  'ad.done.approved': 'تمت الموافقة على {name}', 'ad.done.rejected': 'تم رفض {name}', 'ad.done.pending': 'رجّعنا {name} للمراجعة',

  'err.generic': 'حصل خطأ، حاول تاني.', 'err.image': 'اختار صورة صالحة.', 'err.size': 'الحجم الأقصى {n} ميجا.', 'err.fileType': 'الملفات المسموحة: PDF أو JPG أو PNG.',
  'err.describe': 'اكتب وصف مختصر للمشكلة (5 حروف على الأقل).', 'err.name': 'اكتب اسمك (3 حروف على الأقل).', 'err.phone': 'رقم موبايل مصري صحيح (مثال 01012345678).',
  'err.dupPhone': 'الرقم ده مسجّل قبل كده.', 'err.kinds': 'اختار نوع خدمة واحد على الأقل.', 'err.docs': 'ارفع مستند واحد على الأقل.', 'err.vehicle': 'اكتب بيانات المركبة.',
}

const en = {
  'app.name': 'El7a2ny', 'min': 'min', 'egp': 'EGP', 'jobs': 'jobs', 'new': 'New', 'sending': 'Sending…',
  'call': 'Call', 'message': 'Message',
  'nav.home': 'Home', 'nav.sos': 'SOS', 'nav.roadside': 'Roadside', 'nav.transport': 'Transit', 'nav.provider': 'Provider',
  'banner.title': 'You have an active request', 'banner.eta': 'arrives in {n} min', 'banner.open': 'Open',

  'st.sent': 'Sent', 'st.searching': 'Searching', 'st.accepted': 'Accepted', 'st.on_way': 'On the way',
  'st.arrived': 'Arrived', 'st.completed': 'Completed', 'st.cancelled': 'Cancelled',

  'home.tagline': 'Help is just a few steps away', 'home.sosHint': 'Press in an emergency',
  'home.notice': 'El7a2ny is not a replacement for the official ambulance number', 'home.call123': 'Call ambulance 123',
  'home.services': 'Services', 'home.tileSos': 'Emergency help', 'home.tileSosSub': 'Nearest doctor or ambulance',
  'home.tileRoad': 'Car breakdown', 'home.tileRoadSub': 'Mechanic or tow truck', 'home.tileTransport': 'Cairo transit', 'home.tileTransportSub': 'Best route',
  'home.tileAdmin': 'Admin panel', 'home.tileAdminSub': 'Review providers', 'home.recent': 'Recent requests', 'home.none': 'No requests yet',

  'gps.on': 'GPS on', 'gps.loading': 'Locating…', 'gps.denied': 'Location denied', 'gps.off': 'GPS unavailable', 'gps.manual': 'Manual location',
  'gps.acc': 'Accuracy {n} m', 'gps.picked': 'Selected location', 'gps.fallback': 'Approximate location (Nasr City)',
  'gps.tap': 'Tap the map to adjust your location', 'gps.refresh': 'Refresh location',
  'gps.warn': "We couldn't get an accurate location. Tap the map to set where you are before sending.",

  'sos.title': 'What happened?', 'sos.loc': 'Your location', 'sos.details': 'Extra details (optional)',
  'sos.note': "We search within 5 km and widen the range gradually if nobody is available.", 'sos.nearby': 'Available now: {n} in range.',
  'sos.send': 'Send emergency request',

  'track.title': 'Your request', 'track.empty': 'No active request right now', 'track.notfound': 'Request not found',
  'track.you': 'You', 'track.searching': 'Looking for the nearest provider…', 'track.radius': 'Search radius: {n} km', 'track.expanded': 'range widened',
  'track.accepted': 'A provider accepted your request and is getting ready.', 'track.onway': 'Provider is on the way, arriving in {n} min', 'track.arrived': 'The provider has arrived at your location.',
  'track.markDone': 'Service completed', 'track.rate': 'Rate the service', 'track.comment': 'Comment (optional)', 'track.submitRating': 'Submit rating', 'track.thanks': 'Thanks for your rating!',
  'track.cancel': 'Cancel request', 'track.cancelTitle': 'Cancel this request?', 'track.cancelText': 'The provider will be notified.', 'track.cancelYes': 'Yes, cancel', 'track.keep': 'No, keep it',
  'track.cancelled': 'Request cancelled', 'track.again': 'Request again', 'track.skip': 'Skip to arrival (demo)',

  'chat.empty': 'Start a conversation with the provider', 'chat.type': 'Type a message…', 'chat.send': 'Send',

  'rd.title': 'Car trouble?', 'rd.describe': 'Describe the problem', 'rd.addPhoto': 'Add a photo (optional)', 'rd.removePhoto': 'Remove photo',
  'rd.loc': 'Car location', 'rd.choose': 'Choose a provider', 'rd.sort': 'Sort', 'rd.byDist': 'Nearest', 'rd.byRating': 'Top rated', 'rd.byPrice': 'Cheapest',
  'rd.none': 'No providers available for this service right now.', 'rd.request': 'Request {name}', 'rd.find': 'Find help',
  'rd.price': 'Estimated price', 'rd.demoPay': 'Payment is demo-only for now',

  'tr.title': 'Plan your trip', 'tr.from': 'From', 'tr.to': 'To', 'tr.search': 'Find the best route', 'tr.mine': 'My location', 'tr.swap': 'Swap',
  'tr.fastest': 'Fastest', 'tr.fewest': 'Fewest transfers', 'tr.transfers': 'transfers', 'tr.distance': 'distance', 'tr.cost': 'fare (est.)',
  'tr.station': 'Station', 'tr.place': 'Place', 'tr.notfound': 'Pick a place from the suggestions as you type.', 'tr.same': 'Start and destination are the same place.',
  'tr.walkOnly': 'Short distance — walking is faster than the metro.', 'tr.walkTo': 'Walk to {name}', 'tr.walkMeta': '{m} min · {d}',
  'tr.rideTo': 'Metro → {name}', 'tr.rideMeta': 'Board: {from} · {n} stops · {m} min', 'tr.transferAt': 'Change lines at {name}',
  'tr.far': 'This place is far from the nearest metro station — consider a taxi or minibus for part of the trip.',
  'tr.demoNote': 'Demo data for metro lines 1, 2 and 3 only; times and fares are estimates.',

  'rg.title': 'Register as a provider', 'rg.name': 'Name', 'rg.phone': 'Mobile number', 'rg.kind': 'Service type', 'rg.vehicle': 'Vehicle details', 'rg.vehiclePh': 'Model and plate number',
  'rg.docs': 'Documents', 'rg.upload': 'Upload certificates / licences (PDF or image)', 'rg.send': 'Submit for review', 'rg.new': 'New registration',
  'rg.status.pending': 'Your account is under review', 'rg.status.approved': 'Your account is approved', 'rg.status.rejected': 'Your application was rejected',
  'rg.statusText.pending': "An admin will review your documents. You won't appear to users before approval.",
  'rg.statusText.approved': 'You now appear to nearby users and can receive requests.',
  'rg.statusText.rejected': 'You can check your documents and apply again.',

  'ad.title': 'Provider review', 'ad.login': 'Admin sign-in', 'ad.pin': 'PIN', 'ad.enter': 'Enter', 'ad.wrong': 'Wrong PIN', 'ad.demoPin': 'Demo: 1234', 'ad.logout': 'Log out',
  'ad.pending': 'Pending', 'ad.approved': 'Approved', 'ad.rejected': 'Rejected', 'ad.today': 'Requests today', 'ad.complaints': 'Complaints',
  'ad.tab.pending': 'Pending', 'ad.tab.approved': 'Approved', 'ad.tab.rejected': 'Rejected', 'ad.tab.all': 'All',
  'ad.approve': 'Approve', 'ad.reject': 'Reject', 'ad.reopen': 'Move to pending', 'ad.empty': 'Nothing here', 'ad.reset': 'Clear demo data',
  'ad.done.approved': '{name} approved', 'ad.done.rejected': '{name} rejected', 'ad.done.pending': '{name} moved back to pending',

  'err.generic': 'Something went wrong, please try again.', 'err.image': 'Choose a valid image.', 'err.size': 'Maximum size is {n} MB.', 'err.fileType': 'Allowed files: PDF, JPG or PNG.',
  'err.describe': 'Briefly describe the problem (5+ characters).', 'err.name': 'Enter your name (3+ characters).', 'err.phone': 'Enter a valid Egyptian mobile (e.g. 01012345678).',
  'err.dupPhone': 'This number is already registered.', 'err.kinds': 'Choose at least one service type.', 'err.docs': 'Upload at least one document.', 'err.vehicle': 'Enter your vehicle details.',
}

export const dict = { ar, en }
