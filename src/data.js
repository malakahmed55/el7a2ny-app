export const caseTypes = [
  { id:'medical', icon:'🩺', label:'حالة طبية' },
  { id:'first_aid', icon:'🩹', label:'إسعافات أولية' },
  { id:'transport', icon:'🚑', label:'نقل مريض' },
]
export const issues = [
  { id:'flat', icon:'🛞', label:'بنشر' }, { id:'battery', icon:'🔋', label:'بطارية' },
  { id:'engine', icon:'⚙️', label:'موتور' }, { id:'fuel', icon:'⛽', label:'بنزين' },
  { id:'mech', icon:'🔧', label:'ميكانيكا' }, { id:'tow', icon:'🚛', label:'ونش' },
  { id:'other', icon:'❓', label:'أخرى' },
]
export const provider = { name:'د. أحمد سمير', kind:'دكتور + سواق', rating:4.8, jobs:126, car:'تويوتا كورولا بيضاء', plate:'ق ب ج 4821', phone:'01000000000', eta:6, distance:'1.8 كم' }
export const mechanic = { name:'ورشة الأمل', kind:'ميكانيكي متنقل', rating:4.6, jobs:89, car:'سوزوكي كارى', plate:'س ر ط 3305', phone:'01100000000', eta:12, distance:'3.4 كم' }
export const pending = [
  { id:1, name:'مصطفى علي', kind:'دكتور', docs:['كارنيه النقابة.pdf','شهادة.jpg'] },
  { id:2, name:'هدى محمود', kind:'إسعافات أولية + سواق', docs:['شهادة إسعافات.pdf','رخصة قيادة.jpg'] },
  { id:3, name:'كريم عادل', kind:'ونش', docs:['رخصة ونش.pdf'] },
]
export const route = {
  eta:42, transfers:1, distance:'14.5 كم', cost:'12 جنيه',
  steps:[
    { mode:'🚶', title:'امشي لمحطة سيتي ستارز', meta:'4 دقايق · 300 م' },
    { mode:'🚇', title:'مترو الخط الأول → العتبة', meta:'ركوب: سيتي ستارز · نزول: العتبة · 25 دقيقة' },
    { mode:'🔁', title:'تبديل', meta:'انتقل لخط الجيزة' },
    { mode:'🚇', title:'مترو → جامعة القاهرة', meta:'ركوب: العتبة · نزول: جامعة القاهرة · 11 دقيقة' },
  ]
}
