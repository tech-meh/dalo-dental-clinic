document.addEventListener('DOMContentLoaded', () => {
  const DB_NAME = 'DaloDentalClinicDB_v1';
  const STORE_PATIENTS = 'patients';
  const STORE_TRASH = 'trash';
  const STORE_META = 'meta';
  const EMERGENCY_PIN = '0000000000';
  const PAGE_SIZE = 50;
  const TRASH_TTL_MS = 24 * 60 * 60 * 1000;

  const TOOTH_LABELS = {
    UR8: { ckb: 'سەرەوە ڕاست - ددانی ٨', ar: 'علوي يمين - سن ٨' },
    UR7: { ckb: 'سەرەوە ڕاست - ددانی ٧', ar: 'علوي يمين - سن ٧' },
    UR6: { ckb: 'سەرەوە ڕاست - ددانی ٦', ar: 'علوي يمين - سن ٦' },
    UR5: { ckb: 'سەرەوە ڕاست - ددانی ٥', ar: 'علوي يمين - سن ٥' },
    UR4: { ckb: 'سەرەوە ڕاست - ددانی ٤', ar: 'علوي يمين - سن ٤' },
    UR3: { ckb: 'سەرەوە ڕاست - ددانی ٣', ar: 'علوي يمين - سن ٣' },
    UR2: { ckb: 'سەرەوە ڕاست - ددانی ٢', ar: 'علوي يمين - سن ٢' },
    UR1: { ckb: 'سەرەوە ڕاست - ددانی ١', ar: 'علوي يمين - سن ١' },
    UL1: { ckb: 'سەرەوە چەپ - ددانی ١', ar: 'علوي يسار - سن ١' },
    UL2: { ckb: 'سەرەوە چەپ - ددانی ٢', ar: 'علوي يسار - سن ٢' },
    UL3: { ckb: 'سەرەوە چەپ - ددانی ٣', ar: 'علوي يسار - سن ٣' },
    UL4: { ckb: 'سەرەوە چەپ - ددانی ٤', ar: 'علوي يسار - سن ٤' },
    UL5: { ckb: 'سەرەوە چەپ - ددانی ٥', ar: 'علوي يسار - سن ٥' },
    UL6: { ckb: 'سەرەوە چەپ - ددانی ٦', ar: 'علوي يسار - سن ٦' },
    UL7: { ckb: 'سەرەوە چەپ - ددانی ٧', ar: 'علوي يسار - سن ٧' },
    UL8: { ckb: 'سەرەوە چەپ - ددانی ٨', ar: 'علوي يسار - سن ٨' },
    LR8: { ckb: 'خوارەوە ڕاست - ددانی ٨', ar: 'سفلي يمين - سن ٨' },
    LR7: { ckb: 'خوارەوە ڕاست - ددانی ٧', ar: 'سفلي يمين - سن ٧' },
    LR6: { ckb: 'خوارەوە ڕاست - ددانی ٦', ar: 'سفلي يمين - سن ٦' },
    LR5: { ckb: 'خوارەوە ڕاست - ددانی ٥', ar: 'سفلي يمين - سن ٥' },
    LR4: { ckb: 'خوارەوە ڕاست - ددانی ٤', ar: 'سفلي يمين - سن ٤' },
    LR3: { ckb: 'خوارەوە ڕاست - ددانی ٣', ar: 'سفلي يمين - سن ٣' },
    LR2: { ckb: 'خوارەوە ڕاست - ددانی ٢', ar: 'سفلي يمين - سن ٢' },
    LR1: { ckb: 'خوارەوە ڕاست - ددانی ١', ar: 'سفلي يمين - سن ١' },
    LL1: { ckb: 'خوارەوە چەپ - ددانی ١', ar: 'سفلي يسار - سن ١' },
    LL2: { ckb: 'خوارەوە چەپ - ددانی ٢', ar: 'سفلي يسار - سن ٢' },
    LL3: { ckb: 'خوارەوە چەپ - ددانی ٣', ar: 'سفلي يسار - سن ٣' },
    LL4: { ckb: 'خوارەوە چەپ - ددانی ٤', ar: 'سفلي يسار - سن ٤' },
    LL5: { ckb: 'خوارەوە چەپ - ددانی ٥', ar: 'سفلي يسار - سن ٥' },
    LL6: { ckb: 'خوارەوە چەپ - ددانی ٦', ar: 'سفلي يسار - سن ٦' },
    LL7: { ckb: 'خوارەوە چەپ - ددانی ٧', ar: 'سفلي يسار - سن ٧' },
    LL8: { ckb: 'خوارەوە چەپ - ددانی ٨', ar: 'سفلي يسار - سن ٨' }
  };

  const I18N = {
    ckb: {
      clinicName: 'نۆرینگەی دکتۆر عەبدالرحمن دەلۆ',
      subtitle: 'سیستەمی تۆمارکردنی نەخۆش، حسابات و نەخشەی ددان',
      addPatient: '➕ ناوی نەخۆشی نوێ',
      listPatients: '📋 ناوی نەخۆشی تۆمارکراو',
      editPatient: '✏️ دەستکاری زانیاری نەخۆش',
      name: 'ناوی سیانی / چواری نەخۆش *',
      age: 'تەمەن *',
      phone: 'ژمارەی مۆبایل *',
      date: 'بەرواری سەردان *',
      total: 'کۆی گشتی (IQD) *',
      paid: 'بڕی دراو (IQD) *',
      debt: 'قەرزی ماوە (IQD)',
      repaymentTitle: 'تۆماری دانەوەی قەرزەکان',
      viewRepayments: '🕒 بینینی تۆمارەکان',
      teeth: 'نەخشەی ٣٢ ددان (١ - ٨)',
      upperJaw: 'شەویلگەی سەرەوە (١ - ٨)',
      lowerJaw: 'شەویلگەی خوارەوە (١ - ٨)',
      implant: 'چاندنی ددان',
      crown: 'کیفی ددان',
      toothTip: 'کلیک: چاندن → کیف → بەتاڵ',
      noTeethSelected: 'هیچ ددانێک وەک چاندن یان کیف دیاری نەکراوە.',
      notes: 'تێبینی (ئیختیاری)',
      save: '💾 پاشەکەوتکردن',
      search: 'گەڕان بەپێی ناو یان ژمارەی مۆبایل...',
      archive: '📁 ئەرشیف',
      trash: '🗑️ تەنەکەی خۆڵ (٢٤ کاتژمێر)',
      pinMenu: '🔐 وشەی نهێنی (٦ ژمارە)',
      langLabel: '🌐 زمان / اللغة',
      langVal: 'کوردی',
      themeLabel: '🌓 ڕووناکی / تاریکی',
      lightVal: 'ڕووناک',
      darkVal: 'تاریک',
      confirmDelete: 'دڵنیای لە سڕینەوەی؟',
      yes: 'بەڵێ',
      no: 'نەخێر',
      pin6Err: 'وشەی نهێنی دەبێت تەنها ٦ ژمارە بێت.',
      pinMismatch: 'وشەی نهێنی و دووبارەکردنەوەکەی یەک نین.',
      oldPinErr: 'وشەی نهێنی پێشتر هەڵەیە.',
      lockHint: 'لەکاتی لەبیرچوونی وشەی نهێنی ١٠ جار 0 بنووسە (0000000000)',
      setPin1: 'وشەی نهێنی بنووسە (٦ ژمارە)',
      setPin2: 'وشەی نهێنی دووبارە بکەوە',
      oldPin: 'وشەی نهێنی پێشتر بنووسە',
      newPin1: 'وشەی نهێنی نوێ (٦ ژمارە)',
      newPin2: 'وشەی نهێنی نوێ (دووبارە)',
      savePin: 'پاشەکەوتکردنی وشەی نهێنی',
      unlock: 'چوونە ناوەوە',
      enterPin: 'وشەی نهێنی ٦ ژمارەیی بنووسە',
      thDate: 'بەروار',
      thTime: 'کاتژمێر',
      thAmount: 'بڕی پارە',
      emptyList: 'هیچ تۆمارێک نییە',
      emptyTrash: 'تەنەکەی خۆڵ بەتاڵە',
      emptyArchive: 'هیچ ساڵێکی ئەرشیفکراو نییە',
      restored: 'گەڕێندرایەوە',
      savedOk: 'بە سەرکەوتوویی پاشەکەوت کرا',
      debtLabel: 'قەرز',
      paidFull: 'تەواو دراوە'
    },
    ar: {
      clinicName: 'عيادة الدكتور عبدالرحمن الدلوي',
      subtitle: 'نظام إدارة المرضى والحسابات ومخطط الأسنان',
      addPatient: '➕ اسم مريض جديد',
      listPatients: '📋 المرضى المسجلون',
      editPatient: '✏️ تعديل بيانات المريض',
      name: 'الاسم الثلاثي / الرباعي للمريض *',
      age: 'العمر *',
      phone: 'رقم الهاتف *',
      date: 'تاريخ المراجعة *',
      total: 'المبلغ الكلي (IQD) *',
      paid: 'المبلغ المدفوع (IQD) *',
      debt: 'المبلغ المتبقي (IQD)',
      repaymentTitle: 'سجل تسديد الديون',
      viewRepayments: '🕒 عرض السجلات',
      teeth: 'مخطط ٣٢ سناً (١ - ٨)',
      upperJaw: 'الفك العلوي (١ - ٨)',
      lowerJaw: 'الفك السفلي (١ - ٨)',
      implant: 'زراعة أسنان',
      crown: 'تلبيس / تاج أسنان',
      toothTip: 'نقر: زراعة ← تاج ← فارغ',
      noTeethSelected: 'لم يتم تحديد أي سن كزراعة أو تلبيس.',
      notes: 'ملاحظات (اختياري)',
      save: '💾 حفظ',
      search: 'بحث بالاسم أو رقم الهاتف...',
      archive: '📁 الأرشيف',
      trash: '🗑️ سلة المهملات (٢٤ ساعة)',
      pinMenu: '🔐 رمز المرور (٦ أرقام)',
      langLabel: '🌐 زمان / اللغة',
      langVal: 'العربية',
      themeLabel: '🌓 الوضع النهاري / الليلي',
      lightVal: 'نهاري',
      darkVal: 'ليلي',
      confirmDelete: 'هل أنت متأكد من الحذف؟',
      yes: 'نعم',
      no: 'لا',
      pin6Err: 'يجب أن يتكون رمز المرور من ٦ أرقام فقط.',
      pinMismatch: 'رمزا المرور غير متطابقين.',
      oldPinErr: 'رمز المرور السابق غير صحيح.',
      lockHint: 'في حال نسيان رمز المرور اكتب 0 عشر مرات (0000000000)',
      setPin1: 'اكتب رمز المرور (٦ أرقام)',
      setPin2: 'أعد كتابة رمز المرور',
      oldPin: 'اكتب رمز المرور السابق',
      newPin1: 'رمز المرور الجديد (٦ أرقام)',
      newPin2: 'رمز المرور الجديد (إعادة)',
      savePin: 'حفظ رمز المرور',
      unlock: 'دخول',
      enterPin: 'أدخل رمز المرور المكون من ٦ أرقام',
      thDate: 'التاريخ',
      thTime: 'الساعة',
      thAmount: 'المبلغ',
      emptyList: 'لا توجد سجلات',
      emptyTrash: 'السلة فارغة',
      emptyArchive: 'لا توجد سنوات مؤرشفة بعد',
      restored: 'تم الاسترجاع',
      savedOk: 'تم الحفظ بنجاح',
      debtLabel: 'متبقي',
      paidFull: 'خالص'
    }
  };

  const state = {
    lang: 'ckb',
    dark: false,
    patients: [],
    trash: [],
    pinHash: null,
    unlocked: false,
    emergencyUsed: false,
    currentPage: 1,
    selectedArchiveYear: null,
    teethMap: {},
    repayments: []
  };

  let db = null;
  let cryptoKey = null;

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      t.style.display = 'none';
    }, 2400);
  }

  function normalizeSearchText(str = '') {
    return String(str)
      .toLowerCase()
      .replace(/[إأآا]/g, 'ا')
      .replace(/[ىيی]/g, 'ی')
      .replace(/[ةهـه]/g, 'ە')
      .replace(/[كک]/g, 'ک')
      .replace(/[ؤوۆ]/g, 'و')
      .replace(/[ڕر]/g, 'ر')
      .replace(/[ڵل]/g, 'ل')
      .replace(/[ڤف]/g, 'ف')
      .replace(/[چج]/g, 'ج')
      .replace(/[پب]/g, 'ب')
      .replace(/[ژز]/g, 'ز')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function toEnglishDigits(str = '') {
    return String(str)
      .replace(/[٠-٩]/g, d => String.fromCharCode(d.charCodeAt(0) - 1632 + 48))
      .replace(/[۰-۹]/g, d => String.fromCharCode(d.charCodeAt(0) - 1776 + 48));
  }

  function parseNum(val) {
    const clean = toEnglishDigits(String(val || '')).replace(/[^0-9]/g, '');
    return clean ? parseInt(clean, 10) : 0;
  }

  function formatMoney(num) {
    return Number(num || 0).toLocaleString('en-US');
  }

  function escapeHtml(s = '') {
    return String(s).replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  async function sha256Hex(text) {
    const buf = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(STORE_PATIENTS)) d.createObjectStore(STORE_PATIENTS, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(STORE_TRASH)) d.createObjectStore(STORE_TRASH, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(STORE_META)) d.createObjectStore(STORE_META, { keyPath: 'key' });
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror = e => reject(e.target.error);
    });
  }

  function metaGet(key) {
    return new Promise(resolve => {
      if (!db) return resolve(null);
      try {
        const tx = db.transaction(STORE_META, 'readonly');
        const req = tx.objectStore(STORE_META).get(key);
        req.onsuccess = () => resolve(req.result ? req.result.value : null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function metaSet(key, value) {
    return new Promise(resolve => {
      if (!db) return resolve();
      try {
        const tx = db.transaction(STORE_META, 'readwrite');
        tx.objectStore(STORE_META).put({ key, value });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function ensureCryptoKey() {
    if (!window.crypto || !window.crypto.subtle) return null;
    if (cryptoKey) return cryptoKey;
    let raw = await metaGet('aes_raw_key');
    if (!raw) {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      raw = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
      await metaSet('aes_raw_key', raw);
    }
    const keyBytes = new Uint8Array(raw.match(/.{1,2}/g).map(h => parseInt(h, 16)));
    cryptoKey = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    return cryptoKey;
  }

  async function encryptObj(obj) {
    try {
      const key = await ensureCryptoKey();
      if (!key) return { plainFallback: obj };
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const encoded = new TextEncoder().encode(JSON.stringify(obj));
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
      return { iv: Array.from(iv), data: Array.from(new Uint8Array(cipher)) };
    } catch (_) {
      return { plainFallback: obj };
    }
  }

  async function decryptObj(payload) {
    if (payload && payload.plainFallback) return payload.plainFallback;
    const key = await ensureCryptoKey();
    if (!key || !payload) return null;
    const iv = new Uint8Array(payload.iv);
    const data = new Uint8Array(payload.data);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function loadAllStore(storeName) {
    return new Promise(resolve => {
      if (!db) return resolve([]);
      try {
        const tx = db.transaction(storeName, 'readonly');
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = async () => {
          const rows = req.result || [];
          const out = [];
          for (const row of rows) {
            try {
              const item = await decryptObj(row.payload);
              if (item) out.push(item);
            } catch (_) {}
          }
          resolve(out);
        };
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
  }

  async function putEncrypted(storeName, item) {
    const payload = await encryptObj(item);
    return new Promise(resolve => {
      if (!db) return resolve();
      try {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).put({ id: item.id, payload });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function deleteFromStore(storeName, id) {
    return new Promise(resolve => {
      if (!db) return resolve();
      try {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  function updateRepaymentCountLabel() {
    document.getElementById('repaymentCountText').textContent = `${state.repayments.length}`;
  }

  function renderTeethSummary() {
    const box = document.getElementById('teethSummaryBox');
    if (!box) return;
    const entries = Object.entries(state.teethMap || {});
    if (!entries.length) {
      box.textContent = I18N[state.lang].noTeethSelected;
      return;
    }
    const parts = entries.map(([code, status]) => {
      const labelObj = TOOTH_LABELS[code] || { ckb: code, ar: code };
      const toothName = state.lang === 'ar' ? labelObj.ar : labelObj.ckb;
      const kind = status === 'implant' ? I18N[state.lang].implant : I18N[state.lang].crown;
      const badge = status === 'implant' ? '🟢 🔩' : '🟡 👑';
      return `${badge} ${toothName} (${kind})`;
    });
    box.textContent = parts.join(' • ');
  }

  function buildPatientBadges(p) {
    const t = I18N[state.lang];
    const teethEntries = Object.entries(p.teethMap || {});
    const implants = teethEntries.filter(([, v]) => v === 'implant').map(([k]) => k.slice(-1));
    const crowns = teethEntries.filter(([, v]) => v === 'crown').map(([k]) => k.slice(-1));
    const tags = [];
    if (Number(p.debt || 0) > 0) {
      tags.push(`<span class="mini-tag debt-tag num-en">${t.debtLabel}: ${formatMoney(p.debt)} IQD</span>`);
    } else {
      tags.push(`<span class="mini-tag paid-tag">${t.paidFull}</span>`);
    }
    if (implants.length) {
      tags.push(`<span class="mini-tag implant-tag num-en">🔩 ${t.implant}: ${implants.join(', ')}</span>`);
    }
    if (crowns.length) {
      tags.push(`<span class="mini-tag crown-tag num-en">👑 ${t.crown}: ${crowns.join(', ')}</span>`);
    }
    return `<div class="patient-badges">${tags.join('')}</div>`;
  }

  function applyLanguageAndTheme() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = 'rtl';
    document.body.classList.toggle('dark', state.dark);
    document.title = t.clinicName;
    ['topClinicName', 'heroClinicName', 'lockTitle'].forEach(id => {
      document.getElementById(id).textContent = t.clinicName;
    });
    document.getElementById('heroSubtitle').textContent = t.subtitle;
    document.getElementById('btnGoAdd').textContent = t.addPatient;
    document.getElementById('btnGoList').textContent = t.listPatients;
    document.getElementById('lblName').textContent = t.name;
    document.getElementById('lblAge').textContent = t.age;
    document.getElementById('lblPhone').textContent = t.phone;
    document.getElementById('lblDate').textContent = t.date;
    document.getElementById('lblTotal').textContent = t.total;
    document.getElementById('lblPaid').textContent = t.paid;
    document.getElementById('lblDebt').textContent = t.debt;
    document.getElementById('lblRepaymentTitle').textContent = t.repaymentTitle;
    document.getElementById('btnOpenRepayments').textContent = t.viewRepayments;
    document.getElementById('lblTeeth').textContent = t.teeth;
    document.getElementById('lblUpperJaw').textContent = t.upperJaw;
    document.getElementById('lblLowerJaw').textContent = t.lowerJaw;
    document.getElementById('lblImplant').textContent = t.implant;
    document.getElementById('lblCrown').textContent = t.crown;
    document.getElementById('lblToothTip').textContent = t.toothTip;
    document.getElementById('lblNotes').textContent = t.notes;
    document.getElementById('btnSavePatient').textContent = t.save;
    document.getElementById('listTitle').textContent = t.listPatients;
    document.getElementById('searchInput').placeholder = t.search;
    document.getElementById('drawerLangLabel').textContent = t.langLabel;
    document.getElementById('drawerLangValue').textContent = t.langVal;
    document.getElementById('drawerThemeLabel').textContent = t.themeLabel;
    document.getElementById('drawerThemeValue').textContent = state.dark ? t.darkVal : t.lightVal;
    document.getElementById('drawerPinLabel').textContent = t.pinMenu;
    document.getElementById('drawerArchiveLabel').textContent = t.archive;
    document.getElementById('drawerTrashLabel').textContent = t.trash;
    document.getElementById('archiveTitle').textContent = t.archive;
    document.getElementById('trashTitle').textContent = t.trash;
    document.getElementById('confirmYesBtn').textContent = t.yes;
    document.getElementById('confirmNoBtn').textContent = t.no;
    document.getElementById('lockSub').textContent = t.enterPin;
    document.getElementById('unlockBtn').textContent = t.unlock;
    document.getElementById('lockHint').textContent = t.lockHint;
    document.getElementById('thDate').textContent = t.thDate;
    document.getElementById('thTime').textContent = t.thTime;
    document.getElementById('thAmount').textContent = t.thAmount;
    document.getElementById('trashBadge').textContent = state.trash.length;
    updateRepaymentCountLabel();
    renderTeethSummary();
  }

  function showView(viewId) {
    ['viewHome', 'viewForm', 'viewList', 'viewArchive', 'viewTrash'].forEach(id => {
      document.getElementById(id).style.display = id === viewId ? 'block' : 'none';
    });
  }

  function renderTeethMap() {
    const upperOrder = ['UR8', 'UR7', 'UR6', 'UR5', 'UR4', 'UR3', 'UR2', 'UR1', 'UL1', 'UL2', 'UL3', 'UL4', 'UL5', 'UL6', 'UL7', 'UL8'];
    const lowerOrder = ['LR8', 'LR7', 'LR6', 'LR5', 'LR4', 'LR3', 'LR2', 'LR1', 'LL1', 'LL2', 'LL3', 'LL4', 'LL5', 'LL6', 'LL7', 'LL8'];
    function buildJaw(containerId, list) {
      const el = document.getElementById(containerId);
      el.innerHTML = '';
      list.forEach((code, idx) => {
        if (idx === 8) {
          const div = document.createElement('div');
          div.className = 'quadrant-divider';
          el.appendChild(div);
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tooth-btn';
        const status = state.teethMap[code] || 'none';
        if (status === 'implant') btn.classList.add('implant');
        if (status === 'crown') btn.classList.add('crown');
        const icon = status === 'implant' ? '🔩' : status === 'crown' ? '👑' : '🦷';
        const numText = code.slice(-1);
        btn.innerHTML = `<span class="tooth-icon">${icon}</span><span class="tooth-num num-en">${numText}</span>`;
        btn.title = (TOOTH_LABELS[code] && TOOTH_LABELS[code][state.lang]) || code;
        btn.onclick = () => {
          const cur = state.teethMap[code] || 'none';
          const next = cur === 'none' ? 'implant' : cur === 'implant' ? 'crown' : 'n
