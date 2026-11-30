/**
 * Shared configuration, Duotone Glass icons, leave metadata, and i18n helpers
 * for Alpha D.I. LINE LIFF Leave System.
 */
const ALPHA_CONFIG = {
  LIFF_ID: '2012053598-ClINT0ab',
  WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbwo4qrNh69G-Pz1fvTcpBIkQesKSXyEqDiGwVYpVubWYTNEvgWrECBTE1qy5LerjgzvEg/exec',
  LOGO_URL: 'https://lh3.googleusercontent.com/d/1eFDDgxw2mcPwQNnxg88EwHm1PgV6SJkP',
  FALLBACK_USER_ID: 'U5ac1f3e292b3bc29539113ef0fe92c52'
};

function getSavedLang() {
  try {
    const saved = localStorage.getItem('alpha_lang');
    if (saved === 'th' || saved === 'en' || saved === 'jp') return saved;
  } catch (e) {}
  return 'th';
}

function setSavedLang(lang) {
  try {
    localStorage.setItem('alpha_lang', lang);
  } catch (e) {}
}

const UI_ICONS = {
  back: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>`,
  chevron: `<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>`,
  calendar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  calendarSm: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  chart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/></svg>`,
  history: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  info: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M12 16v-4m0-4h.01"/></svg>`,
  upload: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>`,
  check: `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`,
  home: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
  note: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`,
  clip: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>`,
  award: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path stroke-linecap="round" stroke-linejoin="round" d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  doc: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
  chat: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>`,
  bell: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
  users: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  search: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path stroke-linecap="round" d="M21 21l-4.35-4.35"/></svg>`,
  shield: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"/></svg>`,
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`
};

const LEAVE_TYPES = [
  {
    key: 'Annual Leave', code: 'AL', quotaKey: 'quotaAL', totalDefault: 6, maxDefault: 12,
    th: 'ลาพักร้อน', en: 'Annual Leave', jp: '有給休暇',
    thSub: 'พักผ่อนประจำปี / ฉุกเฉิน', enSub: 'Annual vacation / Emergency', jpSub: '年次休暇または緊急休暇',
    bar: 'bg-gradient-to-r from-cyan-400 to-blue-600',
    badgeBg: 'bg-sky-50 text-sky-600 border-sky-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`
  },
  {
    key: 'Personal Leave', code: 'PL', quotaKey: 'quotaPL', totalDefault: 5,
    th: 'ลากิจ', en: 'Personal Leave', jp: '私用休暇',
    thSub: 'ประกอบกิจธุระส่วนตัว', enSub: 'Personal business', jpSub: '個人的な用事',
    bar: 'bg-gradient-to-r from-amber-400 to-orange-500',
    badgeBg: 'bg-amber-50 text-amber-600 border-amber-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>`
  },
  {
    key: 'Unpaid Leave', code: 'UP', quotaKey: 'quotaUP', totalDefault: 10,
    th: 'ลากิจ ไม่รับค่าจ้าง', en: 'Unpaid Leave', jp: '無給私用休暇',
    thSub: 'กิจธุระส่วนตัวเพิ่มเติม', enSub: 'Additional personal business', jpSub: '追加の私用休暇',
    bar: 'bg-gradient-to-r from-slate-400 to-slate-600',
    badgeBg: 'bg-slate-100 text-slate-600 border-slate-200',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M12 7v5l3 2"/></svg>`
  },
  {
    key: 'Sick Leave', code: 'SL', quotaKey: 'quotaSL', totalDefault: 30,
    th: 'ลาป่วย', en: 'Sick Leave', jp: '病気休暇',
    thSub: 'กรณีเจ็บป่วยจริง', enSub: 'Medical leave', jpSub: '病気療養',
    bar: 'bg-gradient-to-r from-emerald-400 to-teal-600',
    badgeBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`
  },
  {
    key: 'Maternity/Paternity Leave', code: 'MP', quotaKey: 'quotaMP', totalDefault: 120,
    th: 'ลาคลอดบุตร', en: 'Maternity/Paternity Leave', jp: '産前産後・育児休暇',
    thSub: 'สำหรับลูกจ้างหญิงและชาย', enSub: 'For female & male employees', jpSub: '男女社員向け',
    bar: 'bg-gradient-to-r from-pink-400 to-rose-500',
    badgeBg: 'bg-pink-50 text-pink-600 border-pink-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path stroke-linecap="round" d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>`
  },
  {
    key: 'Ordination Leave', code: 'OL', quotaKey: 'quotaOL', totalDefault: 15,
    th: 'ลาอุปสมบท', en: 'Ordination Leave', jp: '出家休暇',
    thSub: 'กรณีอุปสมบทตามประเพณี', enSub: 'Traditional monk ordination', jpSub: '伝統的出家',
    bar: 'bg-gradient-to-r from-orange-400 to-amber-600',
    badgeBg: 'bg-orange-50 text-orange-600 border-orange-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.5 3 4 5.5 4 8a4 4 0 11-8 0c0-2.5 1.5-5 4-8z"/><path stroke-linecap="round" d="M5 19h14"/></svg>`
  },
  {
    key: 'Funeral Leave', code: 'FL', quotaKey: 'quotaFL', totalDefault: 2,
    th: 'ลาร่วมงานพิธีศพ', en: 'Funeral Leave', jp: '忌引休暇',
    thSub: 'งานศพญาติสายตรงตามกฎหมาย', enSub: 'Immediate family funeral', jpSub: '親族の葬儀',
    bar: 'bg-gradient-to-r from-purple-400 to-indigo-600',
    badgeBg: 'bg-purple-50 text-purple-600 border-purple-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2v4m0 4v12m-4-8h8"/></svg>`
  },
  {
    key: 'Wedding Leave', code: 'WL', quotaKey: 'quotaWL', totalDefault: 3,
    th: 'ลาพิธีมงคลสมรส', en: 'Wedding Leave', jp: '結婚休暇',
    thSub: 'เป็นการลาเพื่อแต่งงาน', enSub: 'Leave for marriage', jpSub: '結婚式の休暇',
    bar: 'bg-gradient-to-r from-teal-400 to-cyan-600',
    badgeBg: 'bg-teal-50 text-teal-600 border-teal-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/></svg>`
  },
  {
    key: 'Military Service Leave', code: 'MS', quotaKey: 'quotaMS', totalDefault: 60,
    th: 'ลาเพื่อรับราชการทหาร', en: 'Military Service Leave', jp: '兵役・召集休暇',
    thSub: 'สำหรับการเรียกทหารกองเกิน', enSub: 'Military reserve call-up', jpSub: '予備役召集',
    bar: 'bg-gradient-to-r from-cyan-500 to-blue-700',
    badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"/></svg>`
  },
  {
    key: 'Sterilization Leave', code: 'MF', quotaKey: 'quotaMF', totalDefault: 10,
    th: 'ลาเพื่อทำหมัน', en: 'Sterilization Leave', jp: '不妊手術休暇',
    thSub: 'พนักงานชายและหญิง', enSub: 'Male & female employees', jpSub: '男女社員向け',
    bar: 'bg-gradient-to-r from-indigo-400 to-violet-600',
    badgeBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/70',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`
  },
  {
    key: 'Special Leave (5/10 Years)', code: 'SP', quotaKey: 'quotaSP', totalDefault: 3,
    th: 'ลาพักร้อนพิเศษ', en: 'Special Leave (5/10 Years)', jp: 'リフレッシュ休暇(5年・10年)',
    thSub: 'อายุงานครบ 5 และ 10 ปี', enSub: 'Service milestone 5 & 10 yrs', jpSub: '勤続5年・10年達成時',
    bar: 'bg-gradient-to-r from-yellow-400 to-amber-500',
    badgeBg: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    svg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  }
];

function renderDuotoneIcon(lt, sizeClass = 'w-11 h-11', roundedClass = 'rounded-xl') {
  return `
    <div class="${sizeClass} ${roundedClass} border flex items-center justify-center shrink-0 relative overflow-hidden ${lt.badgeBg}">
      <span class="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-current opacity-15"></span>
      ${lt.svg}
    </div>
  `;
}

function renderCompanyLogoBadge(sizeClass = 'w-11 h-11', roundedClass = 'rounded-2xl') {
  return `
    <div class="${sizeClass} ${roundedClass} bg-white p-1 shadow-md border border-white/40 flex items-center justify-center overflow-hidden shrink-0">
      <img src="${ALPHA_CONFIG.LOGO_URL}" alt="ALPHA D.I." class="w-full h-full object-contain" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
      <div style="display:none" class="w-full h-full rounded-lg bg-gradient-to-br from-[#0056D2] to-[#0A2A66] text-white font-extrabold text-[10px] items-center justify-center tracking-tighter">
        ADI
      </div>
    </div>
  `;
}

function findLeaveType(typeOrCode) {
  return LEAVE_TYPES.find(
    lt => lt.key === typeOrCode || lt.code === typeOrCode || lt.th === typeOrCode || lt.en === typeOrCode || lt.jp === typeOrCode
  ) || LEAVE_TYPES[0];
}

const AUTHORIZED_SUPERVISORS = [
  'KANYANUT SURAT',
  'PRICHAYA KAEWKLAM',
  'APINYA RAKKHAMMEE',
  'SIRIVUCHR JUANGPRAPAPUT'
];

function normalizePersonName(name) {
  return String(name || '').trim().toUpperCase().replace(/\s+/g, ' ');
}

function isAuthorizedSupervisor(userData) {
  if (!userData) return false;
  if (userData.isSupervisor === true || userData.canViewAllLeave === true) return true;
  const role = String(userData.role || '').trim().toLowerCase();
  if (role === 'supervisor' || role === 'manager' || role === 'admin') return true;
  return AUTHORIZED_SUPERVISORS.includes(normalizePersonName(userData.name));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLeaveQuotaMetrics(lt, userData) {
  const remain = userData ? parseFloat(userData[lt.quotaKey] || 0) : 0;
  const safeRemain = Number.isFinite(remain) ? remain : 0;
  const baseTotal = lt.code === 'AL' ? Math.max(lt.totalDefault, safeRemain) : lt.totalDefault;
  const used = Math.max(0, Math.round((baseTotal - safeRemain) * 10) / 10);
  const pct = baseTotal > 0 ? Math.min(100, Math.max(0, Math.round((safeRemain / baseTotal) * 100))) : 0;
  return { remain: safeRemain, baseTotal, used, pct };
}
