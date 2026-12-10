document.addEventListener('DOMContentLoaded', () => {
  const DB_NAME = 'DaloDentalClinicDB_v1';
  const STORE_PATIENTS = 'patients';
  const STORE_TRASH = 'trash';
  const STORE_META = 'meta';
  const EMERGENCY_PIN = '0000000000';
  const PAGE_SIZE = 50;
  const TRASH_TTL_MS = 24 * 60 * 60 * 1000;

  const I18N = {
    ckb: {
      clinicName: 'نۆرینگەی دکتۆر عەبدالرحمن دەلۆ',
      subtitle: 'سیستەمی تۆمارکردنی نەخۆش، حسابات و نەخشەی ددان',
      addPatient: '➕ ناوی نەخۆشی نوێ',
      listPatients: '📋 ناوی نەخۆشی تۆمارکراو',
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
      implant: 'چاندنی ددان',
      crown: 'کیفی ددان',
      toothTip: 'کلیک: چاندن → کیف → بەتاڵ',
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
      thAmount: 'بڕی پارە'
    },
    ar: {
      clinicName: 'عيادة الدكتور عبدالرحمن الدلوي',
      subtitle: 'نظام إدارة المرضى والحسابات ومخطط الأسنان',
      addPatient: '➕ اسم مريض جديد',
      listPatients: '📋 المرضى المسجلون',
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
      implant: 'زراعة أسنان',
      crown: 'تلبيس / تاج أسنان',
      toothTip: 'نقر: زراعة ← تاج ← فارغ',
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
      thAmount: 'المبلغ'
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
      const tx = db.transaction(STORE_META, 'readonly');
      const req = tx.objectStore(STORE_META).get(key);
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => resolve(null);
    });
  }

  function metaSet(key, value) {
    return new Promise(resolve => {
      if (!db) return resolve();
      const tx = db.transaction(STORE_META, 'readwrite');
      tx.objectStore(STORE_META).put({ key, value });
      tx.oncomplete = () => resolve();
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
    const key = await ensureCryptoKey();
    if (!key) return { plainFallback: obj };
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(obj));
    const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
    return { iv: Array.from(iv), data: Array.from(new Uint8Array(cipher)) };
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
    });
  }

  async function putEncrypted(storeName, item) {
    const payload = await encryptObj(item);
    return new Promise(resolve => {
      if (!db) return resolve();
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put({ id: item.id, payload });
      tx.oncomplete = () => resolve();
    });
  }

  async function deleteFromStore(storeName, id) {
    return new Promise(resolve => {
      if (!db) return resolve();
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
    });
  }

  function updateRepaymentCountLabel() {
    document.getElementById('repaymentCountText').textContent = `${state.repayments.length}`;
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
        btn.textContent = code.slice(-1);
        btn.onclick = () => {
          const cur = state.teethMap[code] || 'none';
          const next = cur === 'none' ? 'implant' : cur === 'implant' ? 'crown' : 'none';
          if (next === 'none') delete state.teethMap[code];
          else state.teethMap[code] = next;
          renderTeethMap();
        };
        el.appendChild(btn);
      });
    }
    buildJaw('upperJaw', upperOrder);
    buildJaw('lowerJaw', lowerOrder);
  }

  function recalcDebt() {
    const total = parseNum(document.getElementById('pTotal').value);
    const paid = parseNum(document.getElementById('pPaid').value);
    document.getElementById('pDebt').value = formatMoney(Math.max(0, total - paid));
  }

  function openAddForm(patient = null) {
    document.getElementById('editPatientId').value = patient ? patient.id : '';
    document.getElementById('formTitle').textContent = patient
      ? (state.lang === 'ar' ? 'تعديل بيانات المريض' : 'دەستکاری نەخۆش')
      : I18N[state.lang].addPatient;
    document.getElementById('pName').value = patient ? patient.name : '';
    document.getElementById('pAge').value = patient ? patient.age : '';
    document.getElementById('pPhone').value = patient ? patient.phone : '';
    document.getElementById('pDate').value = patient ? patient.date : new Date().toISOString().slice(0, 10);
    document.getElementById('pTotal').value = patient ? formatMoney(patient.total) : '';
    document.getElementById('pPaid').value = patient ? formatMoney(patient.paid) : '';
    state.teethMap = patient ? { ...(patient.teethMap || {}) } : {};
    state.repayments = patient ? [...(patient.repayments || [])] : [];
    document.getElementById('pNotes').value = patient ? (patient.notes || '') : '';
    recalcDebt();
    renderTeethMap();
    updateRepaymentCountLabel();
    showView('viewForm');
  }

  function getCurrentYearPatients() {
    const currentYear = String(new Date().getFullYear());
    return state.patients.filter(p => String((p.date || '').slice(0, 4)) === currentYear);
  }

  function getArchivedYearsMap() {
    const currentYear = new Date().getFullYear();
    const map = {};
    for (const p of state.patients) {
      const y = parseInt((p.date || '').slice(0, 4), 10);
      if (!isNaN(y) && y < currentYear) {
        if (!map[y]) map[y] = [];
        map[y].push(p);
      }
    }
    return map;
  }

  function confirmDialog(text, onYes) {
    document.getElementById('confirmText').textContent = text;
    const modal = document.getElementById('confirmModal');
    modal.classList.add('open');
    const yesBtn = document.getElementById('confirmYesBtn');
    const noBtn = document.getElementById('confirmNoBtn');
    const cleanup = () => {
      modal.classList.remove('open');
      yesBtn.onclick = null;
      noBtn.onclick = null;
    };
    yesBtn.onclick = async () => {
      cleanup();
      await onYes();
    };
    noBtn.onclick = () => cleanup();
  }

  function renderPatientsList() {
    const q = normalizeSearchText(document.getElementById('searchInput').value);
    const list = getCurrentYearPatients().filter(p => !q || normalizeSearchText(p.name).includes(q) || toEnglishDigits(p.phone).includes(toEnglishDigits(q)));
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    const start = (state.currentPage - 1) * PAGE_SIZE;
    const slice = list.slice(start, start + PAGE_SIZE);
    const container = document.getElementById('patientsContainer');
    container.innerHTML = '';
    if (!slice.length) {
      container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:18px;">${state.lang === 'ar' ? 'لا توجد سجلات' : 'هیچ تۆمارێک نییە'}</p>`;
    } else {
      slice.forEach(p => {
        const div = document.createElement('div');
        div.className = 'patient-item';
        div.innerHTML = `<div><div class="patient-name">${escapeHtml(p.name)}</div><div class="patient-meta num-en">${escapeHtml(p.phone)} • ${escapeHtml(p.date)} • ${formatMoney(p.debt)} IQD</div></div><div style="display:flex;gap:6px;"><button type="button" class="btn btn-outline btn-sm" data-edit="${p.id}">✏️</button><button type="button" class="btn btn-danger btn-sm" data-del-active="${p.id}">🗑️</button></div>`;
        div.querySelector('[data-edit]').onclick = () => {
          const found = state.patients.find(x => x.id === p.id);
          if (found) openAddForm(found);
        };
        div.querySelector('[data-del-active]').onclick = () => {
          confirmDialog(I18N[state.lang].confirmDelete, async () => {
            const idx = state.patients.findIndex(x => x.id === p.id);
            if (idx > -1) {
              const [item] = state.patients.splice(idx, 1);
              item.deletedAt = Date.now();
              state.trash.unshift(item);
              await deleteFromStore(STORE_PATIENTS, p.id);
              await putEncrypted(STORE_TRASH, item);
              document.getElementById('trashBadge').textContent = state.trash.length;
              renderPatientsList();
            }
          });
        };
        container.appendChild(div);
      });
    }
    const pag = document.getElementById('paginationBar');
    pag.innerHTML = '';
    if (totalPages > 1) {
      for (let i = 1; i <= totalPages; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `btn btn-sm ${i === state.currentPage ? 'btn-primary' : 'btn-outline'}`;
        b.textContent = i;
        b.onclick = () => {
          state.currentPage = i;
          renderPatientsList();
        };
        pag.appendChild(b);
      }
    }
  }

  async function cleanupExpiredTrash() {
    const now = Date.now();
    const expired = state.trash.filter(item => now - (item.deletedAt || 0) >= TRASH_TTL_MS);
    if (!expired.length) return;
    state.trash = state.trash.filter(item => now - (item.deletedAt || 0) < TRASH_TTL_MS);
    for (const item
