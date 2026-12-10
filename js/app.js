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
    for (const item of expired) await deleteFromStore(STORE_TRASH, item.id);
  }

  function renderTrash() {
    const container = document.getElementById('trashContainer');
    container.innerHTML = '';
    if (!state.trash.length) {
      container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:18px;">${state.lang === 'ar' ? 'السلة فارغة' : 'تەنەکەی خۆڵ بەتاڵە'}</p>`;
      return;
    }
    const now = Date.now();
    state.trash.forEach(item => {
      const remMs = Math.max(0, TRASH_TTL_MS - (now - (item.deletedAt || now)));
      const remHours = Math.ceil(remMs / (60 * 60 * 1000));
      const div = document.createElement('div');
      div.className = 'patient-item';
      div.innerHTML = `<div><div class="patient-name">${escapeHtml(item.name)}</div><div class="patient-meta num-en">${remHours}h</div></div><div style="display:flex;gap:6px;"><button type="button" class="btn btn-primary btn-sm" data-restore="${item.id}">♻️</button><button type="button" class="btn btn-danger btn-sm" data-perm-del="${item.id}">✕</button></div>`;
      div.querySelector('[data-restore]').onclick = async () => {
        const idx = state.trash.findIndex(x => x.id === item.id);
        if (idx === -1) return;
        const [restored] = state.trash.splice(idx, 1);
        delete restored.deletedAt;
        state.patients.unshift(restored);
        await deleteFromStore(STORE_TRASH, item.id);
        await putEncrypted(STORE_PATIENTS, restored);
        document.getElementById('trashBadge').textContent = state.trash.length;
        renderTrash();
        showToast(state.lang === 'ar' ? 'تم الاسترجاع' : 'گەڕێندرایەوە');
      };
      div.querySelector('[data-perm-del]').onclick = () => {
        confirmDialog(I18N[state.lang].confirmDelete, async () => {
          state.trash = state.trash.filter(x => x.id !== item.id);
          await deleteFromStore(STORE_TRASH, item.id);
          document.getElementById('trashBadge').textContent = state.trash.length;
          renderTrash();
        });
      };
      container.appendChild(div);
    });
  }

  function renderArchiveYearPatients(year) {
    const map = getArchivedYearsMap();
    const q = normalizeSearchText(document.getElementById('archiveSearchInput').value);
    const list = (map[year] || []).filter(p => !q || normalizeSearchText(p.name).includes(q) || toEnglishDigits(p.phone).includes(toEnglishDigits(q)));
    const box = document.getElementById('archivePatientsList');
    box.innerHTML = '';
    list.forEach(p => {
      const div = document.createElement('div');
      div.className = 'patient-item';
      div.innerHTML = `<div><div class="patient-name">${escapeHtml(p.name)}</div><div class="patient-meta num-en">${escapeHtml(p.phone)} • ${escapeHtml(p.date)} • ${formatMoney(p.debt)} IQD</div></div><div style="display:flex;gap:6px;"><button type="button" class="btn btn-outline btn-sm" data-arc-edit="${p.id}">✏️</button><button type="button" class="btn btn-danger btn-sm" data-arc-del="${p.id}">🗑️</button></div>`;
      div.querySelector('[data-arc-edit]').onclick = () => {
        const found = state.patients.find(x => x.id === p.id);
        if (found) openAddForm(found);
      };
      div.querySelector('[data-arc-del]').onclick = () => {
        confirmDialog(I18N[state.lang].confirmDelete, async () => {
          const idx = state.patients.findIndex(x => x.id === p.id);
          if (idx > -1) {
            const [item] = state.patients.splice(idx, 1);
            item.deletedAt = Date.now();
            state.trash.unshift(item);
            await deleteFromStore(STORE_PATIENTS, p.id);
            await putEncrypted(STORE_TRASH, item);
            document.getElementById('trashBadge').textContent = state.trash.length;
            renderArchiveYearPatients(year);
          }
        });
      };
      box.appendChild(div);
    });
  }

  function renderArchiveFolders() {
    document.getElementById('archiveYearView').style.display = 'none';
    const grid = document.getElementById('archiveFolders');
    grid.style.display = 'grid';
    grid.innerHTML = '';
    const map = getArchivedYearsMap();
    const years = Object.keys(map).sort((a, b) => b - a);
    if (!years.length) {
      grid.innerHTML = `<p style="color:var(--muted);">${state.lang === 'ar' ? 'لا توجد سنوات مؤرشفة بعد' : 'هیچ ساڵێکی ئەرشیفکراو نییە'}</p>`;
      return;
    }
    years.forEach(y => {
      const card = document.createElement('div');
      card.className = 'folder-card';
      card.innerHTML = `<div style="font-size:1.5rem;">📁</div><div class="num-en">${y}</div><div style="font-size:0.75rem;color:var(--muted);">${map[y].length}</div>`;
      card.onclick = () => {
        state.selectedArchiveYear = y;
        grid.style.display = 'none';
        document.getElementById('archiveYearView').style.display = 'block';
        document.getElementById('archiveYearHeading').textContent = `📁 ${y}`;
        document.getElementById('archiveSearchInput').value = '';
        renderArchiveYearPatients(y);
      };
      grid.appendChild(card);
    });
  }

  function exportExcel(rows, filename) {
    if (!window.XLSX) return showToast('Excel');
    const data = rows.map((p, i) => ({
      '#': i + 1,
      'Name': p.name,
      'Age': p.age,
      'Phone': p.phone,
      'Date': p.date,
      'Total': p.total,
      'Paid': p.paid,
      'Debt': p.debt,
      'Teeth': Object.entries(p.teethMap || {}).map(([k, v]) => `${k}:${v}`).join(', '),
      'Notes': p.notes || ''
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Patients');
    XLSX.writeFile(wb, filename);
  }

  async function exportPdf(rows, filename) {
    if (!window.html2canvas || !window.jspdf) return showToast('PDF');
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;background:#fff;color:#000;padding:24px;direction:rtl;font-family:Vazirmatn,sans-serif;';
    wrapper.innerHTML = `<h2 style="margin:0 0 12px;font-size:18px;">${escapeHtml(I18N[state.lang].clinicName)}</h2><table><thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Date</th><th>Total</th><th>Paid</th><th>Debt</th></tr></thead><tbody>${rows.map((p, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.phone)}</td><td>${escapeHtml(p.date)}</td><td>${formatMoney(p.total)}</td><td>${formatMoney(p.paid)}</td><td>${formatMoney(p.debt)}</td></tr>`).join('')}</tbody></table>`;
    document.body.appendChild(wrapper);
    const canvas = await html2canvas(wrapper, { scale: 2 });
    document.body.removeChild(wrapper);
    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, w, h);
    pdf.save(filename);
  }

  function openPinModal() {
    const t = I18N[state.lang];
    const box = document.getElementById('pinFormFields');
    document.getElementById('savePinBtn').textContent = t.savePin;
    document.getElementById('pinModalNote').textContent = t.lockHint;
    box.innerHTML = !state.pinHash
      ? `<div class="field"><label>${t.setPin1}</label><input type="password" id="pinNew1" class="num-en" inputmode="numeric" maxlength="6" /></div><div class="field"><label>${t.setPin2}</label><input type="password" id="pinNew2" class="num-en" inputmode="numeric" maxlength="6" /></div>`
      : `<div class="field"><label>${t.oldPin}</label><input type="password" id="pinOld" class="num-en" inputmode="numeric" maxlength="10" /></div><div class="field"><label>${t.newPin1}</label><input type="password" id="pinNew1" class="num-en" inputmode="numeric" maxlength="6" /></div><div class="field"><label>${t.newPin2}</label><input type="password" id="pinNew2" class="num-en" inputmode="numeric" maxlength="6" /></div>`;
    document.getElementById('pinModal').classList.add('open');
  }

  document.getElementById('savePinBtn').onclick = async () => {
    const t = I18N[state.lang];
    const p1 = toEnglishDigits(document.getElementById('pinNew1').value || '');
    const p2 = toEnglishDigits(document.getElementById('pinNew2').value || '');
    if (!/^\d{6}$/.test(p1)) return showToast(t.pin6Err);
    if (p1 !== p2) return showToast(t.pinMismatch);
    if (state.pinHash) {
      const oldVal = toEnglishDigits(document.getElementById('pinOld').value || '');
      const oldHash = await sha256Hex(oldVal);
      if (oldHash !== state.pinHash && !(state.emergencyUsed && oldVal === EMERGENCY_PIN)) return showToast(t.oldPinErr);
    }
    const newHash = await sha256Hex(p1);
    state.pinHash = newHash;
    state.emergencyUsed = false;
    await metaSet('pin_hash', newHash);
    document.getElementById('pinModal').classList.remove('open');
    showToast('✓');
  };

  document.getElementById('unlockBtn').onclick = async () => {
    const val = toEnglishDigits(document.getElementById('unlockPinInput').value || '');
    if (val === EMERGENCY_PIN) {
      state.unlocked = true;
      state.emergencyUsed = true;
      document.getElementById('lockScreen').classList.remove('open');
      openPinModal();
      return;
    }
    if (await sha256Hex(val) === state.pinHash) {
      state.unlocked = true;
      document.getElementById('lockScreen').classList.remove('open');
    } else showToast(I18N[state.lang].oldPinErr);
  };

  document.getElementById('pTotal').addEventListener('input', e => {
    const n = parseNum(e.target.value);
    e.target.value = e.target.value ? formatMoney(n) : '';
    recalcDebt();
  });

  document.getElementById('pPaid').addEventListener('input', e => {
    const n = parseNum(e.target.value);
    e.target.value = e.target.value ? formatMoney(n) : '';
    recalcDebt();
  });

  document.getElementById('btnOpenRepayments').onclick = () => {
    const tbody = document.getElementById('repTableBody');
    tbody.innerHTML = '';
    state.repayments.forEach((r, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="num-en">${i + 1}</td><td class="num-en">${escapeHtml(r.date)}</td><td class="num-en">${escapeHtml(r.time)}</td><td class="num-en">+ ${formatMoney(r.amount)}</td>`;
      tbody.appendChild(tr);
    });
    document.getElementById('repaymentModal').classList.add('open');
  };

  document.getElementById('closeRepModal').onclick = () => document.getElementById('repaymentModal').classList.remove('open');
  document.getElementById('closePinModal').onclick = () => document.getElementById('pinModal').classList.remove('open');

  document.getElementById('patientForm').onsubmit = async e => {
    e.preventDefault();
    const editId = document.getElementById('editPatientId').value;
    const existing = editId ? state.patients.find(x => x.id === editId) : null;
    const total = parseNum(document.getElementById('pTotal').value);
    const paid = parseNum(document.getElementById('pPaid').value);
    const debt = Math.max(0, total - paid);
    const repayments = [...state.repayments];
    const now = new Date();
    const stampDate = now.toISOString().slice(0, 10);
    const stampTime = now.toTimeString().slice(0, 5);
    if (existing) {
      const diff = paid - Number(existing.paid || 0);
      if (diff > 0) repayments.push({ date: stampDate, time: stampTime, amount: diff });
    } else if (paid > 0) {
      repayments.push({ date: stampDate, time: stampTime, amount: paid });
    }

    const record = {
      id: editId || ('pt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
      name: document.getElementById('pName').value.trim(),
      age: parseNum(document.getElementById('pAge').value),
      phone: toEnglishDigits(document.getElementById('pPhone').value.trim()),
      date: document.getElementById('pDate').value,
      total,
      paid,
      debt,
      teethMap: { ...state.teethMap },
      repayments,
      notes: document.getElementById('pNotes').value.trim()
    };
    await putEncrypted(STORE_PATIENTS, record);
    state.patients = existing ? state.patients.map(x => x.id === record.id ? record : x) : [record, ...state.patients];
    showToast('✓');
    showView('viewList');
    renderPatientsList();
  };

  const drawerBackdrop = document.getElementById('drawerBackdrop');
  document.getElementById('menuBtn').onclick = () => drawerBackdrop.classList.add('open');
  document.getElementById('closeDrawerBtn').onclick = () => drawerBackdrop.classList.remove('open');
  drawerBackdrop.onclick = e => {
    if (e.target === drawerBackdrop) drawerBackdrop.classList.remove('open');
  };
  document.getElementById('drawerLangBtn').onclick = async () => {
    state.lang = state.lang === 'ckb' ? 'ar' : 'ckb';
    await metaSet('lang', state.lang);
    applyLanguageAndTheme();
  };
  document.getElementById('drawerThemeBtn').onclick = async () => {
    state.dark = !state.dark;
    await metaSet('dark', state.dark);
    applyLanguageAndTheme();
  };
  document.getElementById('drawerPinBtn').onclick = () => {
    drawerBackdrop.classList.remove('open');
    openPinModal();
  };
  document.getElementById('drawerArchiveBtn').onclick = () => {
    drawerBackdrop.classList.remove('open');
    showView('viewArchive');
    renderArchiveFolders();
  };
  document.getElementById('drawerTrashBtn').onclick = async () => {
    drawerBackdrop.classList.remove('open');
    await cleanupExpiredTrash();
    showView('viewTrash');
    renderTrash();
  };

  document.getElementById('btnGoAdd').onclick = () => openAddForm();
  document.getElementById('btnGoList').onclick = () => {
    showView('viewList');
    renderPatientsList();
  };
  ['btnBackFromForm', 'btnBackFromList', 'btnBackFromArchive', 'btnBackFromTrash'].forEach(id => {
    document.getElementById(id).onclick = () => showView('viewHome');
  });
  document.getElementById('btnBackToFolders').onclick = () => renderArchiveFolders();
  document.getElementById('searchInput').oninput = () => {
    state.currentPage = 1;
    renderPatientsList();
  };
  document.getElementById('archiveSearchInput').oninput = () => renderArchiveYearPatients(state.selectedArchiveYear);
  document.getElementById('btnExportExcel').onclick = () => exportExcel(getCurrentYearPatients(), 'patients.xlsx');
  document.getElementById('btnExportPdf').onclick = () => exportPdf(getCurrentYearPatients(), 'patients.pdf');
  document.getElementById('btnArchiveExcel').onclick = () => exportExcel(getArchivedYearsMap()[state.selectedArchiveYear] || [], `archive_${state.selectedArchiveYear}.xlsx`);
  document.getElementById('btnArchivePdf').onclick = () => exportPdf(getArchivedYearsMap()[state.selectedArchiveYear] || [], `archive_${state.selectedArchiveYear}.pdf`);

  (async function init() {
    applyLanguageAndTheme();
    try {
      db = await openDB();
      await ensureCryptoKey();
      state.lang = (await metaGet('lang')) || 'ckb';
      state.dark = Boolean(await metaGet('dark'));
      state.pinHash = await metaGet('pin_hash');
      state.patients = await loadAllStore(STORE_PATIENTS);
      state.trash = await loadAllStore(STORE_TRASH);
      await cleanupExpiredTrash();
      applyLanguageAndTheme();
      if (state.pinHash && !state.unlocked) document.getElementById('lockScreen').classList.add('open');
    } catch (err) {
      console.error(err);
    }
  })();
});
