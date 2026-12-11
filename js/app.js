:root {
  --bg: #eef7ff;
  --surface: #ffffff;
  --surface-2: #f4f9ff;
  --text: #0f172a;
  --muted: #5b6b82;
  --primary: #0284c7;
  --primary-dark: #0369a1;
  --primary-soft: #e0f2fe;
  --border: #dbeafe;
  --implant: #16a34a;
  --implant-soft: #dcfce7;
  --crown: #eab308;
  --crown-soft: #fef9c3;
  --danger: #dc2626;
  --danger-dark: #b91c1c;
  --success: #059669;
  --shadow: 0 10px 25px -5px rgba(2, 132, 199, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.05);
  --radius: 16px;
}

body.dark {
  --bg: #070c15;
  --surface: #111827;
  --surface-2: #1a2436;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --primary: #38bdf8;
  --primary-dark: #0284c7;
  --primary-soft: rgba(56, 189, 248, 0.14);
  --border: #253349;
  --implant-soft: rgba(22, 163, 74, 0.18);
  --crown-soft: rgba(234, 179, 8, 0.18);
  --shadow: 0 12px 28px rgba(0, 0, 0, 0.48);
}

* {
  box-sizing: border-box;
  font-family: 'Vazirmatn', sans-serif;
  -webkit-tap-highlight-color: transparent;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  transition: background 0.25s ease, color 0.25s ease;
}

.app-shell {
  max-width: 940px;
  margin: 0 auto;
  padding: 14px 14px 48px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 14px;
  box-shadow: var(--shadow);
  position: sticky;
  top: 10px;
  z-index: 30;
}

.brand-mini {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 0.94rem;
}

.logo-badge {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--primary), #0ea5e9);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 1.15rem;
  flex-shrink: 0;
  box-shadow: 0 6px 14px rgba(2, 132, 199, 0.24);
}

.icon-btn {
  background: var(--surface-2);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 12px;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  cursor: pointer;
  font-size: 1.15rem;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  border-color: var(--primary);
  background: var(--primary-soft);
  color: var(--primary);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow);
  margin-top: 14px;
}

.hero {
  text-align: center;
  padding: 28px 16px;
}

.hero-logo {
  width: 84px;
  height: 84px;
  margin: 0 auto 14px;
  border-radius: 24px;
  background: linear-gradient(135deg, var(--primary), #0ea5e9, #38bdf8);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 2.3rem;
  box-shadow: 0 14px 30px rgba(2, 132, 199, 0.28);
  border: 2px solid rgba(255, 255, 255, 0.45);
}

.hero h1 {
  margin: 0 0 6px;
  font-size: 1.4rem;
  font-weight: 800;
}

.hero p {
  margin: 0 0 22px;
  color: var(--muted);
  font-size: 0.9rem;
}

.btn {
  border: none;
  border-radius: 12px;
  padding: 11px 16px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transition: all 0.2s ease;
}

.btn:active {
  transform: scale(0.98);
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #ffffff;
  box-shadow: 0 6px 16px rgba(2, 132, 199, 0.24);
}

.btn-primary:hover {
  filter: brightness(1.06);
}

.btn-outline {
  background: var(--surface-2);
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-outline:hover {
  border-color: var(--primary);
  background: var(--primary-soft);
  color: var(--primary);
}

.btn-success {
  background: linear-gradient(135deg, #16a34a, #059669);
  color: #ffffff;
  box-shadow: 0 6px 14px rgba(22, 163, 74, 0.22);
}

.btn-warning {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #ffffff;
  box-shadow: 0 6px 14px rgba(217, 119, 6, 0.22);
}

.btn-danger {
  background: linear-gradient(135deg, var(--danger), var(--danger-dark));
  color: #ffffff;
  box-shadow: 0 6px 14px rgba(220, 38, 38, 0.22);
}

.btn-sm {
  padding: 6px 10px;
  font-size: 0.78rem;
  border-radius: 9px;
}

.main-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  max-width: 560px;
  margin: 0 auto;
}

@media (max-width: 520px) {
  .main-actions {
    grid-template-columns: 1fr;
  }
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 640px) {
  .grid-2 {
    grid-template-columns: 1fr;
  }
}

.field {
  margin-bottom: 12px;
}

.field label {
  display: block;
  font-size: 0.83rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.field input,
.field textarea,
.field select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.num-en {
  direction: ltr;
  text-align: left;
  font-variant-numeric: tabular-nums;
}

.repayment-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 13px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  margin-bottom: 14px;
}

.teeth-panel {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 15px;
  padding: 14px;
  margin-bottom: 14px;
}

.teeth-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 12px;
  align-items: center;
}

.legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}

.jaw-label {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--muted);
  text-align: center;
  margin: 4px 0 2px;
}

.jaw-row {
  display: flex;
  justify-content: center;
  gap: 5px;
  overflow-x: auto;
  padding: 5px 2px;
}

.quadrant-divider {
  width: 2.5px;
  min-height: 44px;
  background: linear-gradient(to bottom, transparent, var(--primary), transparent);
  margin: 0 3px;
  border-radius: 999px;
}

.tooth-btn {
  width: 38px;
  height: 48px;
  border-radius: 10px;
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  transition: all 0.16s ease;
  padding: 2px;
}

.tooth-btn:hover {
  border-color: var(--primary);
  transform: translateY(-1px);
}

.tooth-icon {
  font-size: 0.92rem;
  line-height: 1;
}

.tooth-num {
  font-size: 0.72rem;
  font-weight: 800;
  line-height: 1;
}

.tooth-btn.implant {
  background: var(--implant);
  border-color: var(--implant);
  color: #ffffff;
  box-shadow: 0 4px 10px rgba(22, 163, 74, 0.28);
}

.tooth-btn.crown {
  background: var(--crown);
  border-color: #ca8a04;
  color: #0f172a;
  box-shadow: 0 4px 10px rgba(234, 179, 8, 0.28);
}

.teeth-summary-box {
  margin-top: 10px;
  padding: 9px 12px;
  border-radius: 11px;
  background: var(--surface);
  border: 1px dashed var(--border);
  font-size: 0.78rem;
  color: var(--muted);
  line-height: 1.6;
}

.patient-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  margin-bottom: 10px;
}

.patient-name {
  font-weight: 800;
  font-size: 0.94rem;
  word-break: break-word;
}

.patient-meta {
  font-size: 0.77rem;
  color: var(--muted);
  margin-top: 4px;
}

.patient-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.mini-tag {
  font-size: 0.71rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
}

.mini-tag.implant-tag {
  background: var(--implant-soft);
  color: var(--implant);
  border-color: rgba(22, 163, 74, 0.28);
}

.mini-tag.crown-tag {
  background: var(--crown-soft);
  color: #a16207;
  border-color: rgba(234, 179, 8, 0.35);
}

.mini-tag.debt-tag {
  background: rgba(220, 38, 38, 0.1);
  color: var(--danger);
  border-color: rgba(220, 38, 38, 0.25);
}

.mini-tag.paid-tag {
  background: rgba(5, 150, 105, 0.12);
  color: var(--success);
  border-color: rgba(5, 150, 105, 0.25);
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.56);
  z-index: 60;
  display: none;
  justify-content: flex-end;
}

.drawer-backdrop.open {
  display: flex;
}

.drawer {
  width: min(340px, 88vw);
  height: 100%;
  background: var(--surface);
  border-inline-start: 1px solid var(--border);
  padding: 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.drawer-item {
  width: 100%;
  text-align: start;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.2s ease;
}

.drawer-item:hover {
  border-color: var(--primary);
  background: var(--primary-soft);
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.62);
  z-index: 80;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-backdrop.open {
  display: flex;
}

.modal-box {
  width: min(480px, 100%);
  max-height: 88vh;
  overflow-y: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 18px;
  box-shadow: var(--shadow);
}

.lock-screen {
  position: fixed;
  inset: 0;
  background: var(--bg);
  z-index: 100;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.lock-screen.open {
  display: flex;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
}

th,
td {
  border: 1px solid var(--border);
  padding: 7px 8px;
  text-align: center;
}

th {
  background: var(--surface-2);
  font-weight: 700;
}

.folder-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
  gap: 10px;
}

.folder-card {
  padding: 14px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  text-align: center;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.2s ease;
}

.folder-card:hover {
  border-color: var(--primary);
  background: var(--primary-soft);
}

.tiny-note {
  font-size: 0.72rem;
  color: var(--muted);
  margin-top: 8px;
  line-height: 1.5;
}

.app-footer {
  text-align: center;
  color: var(--muted);
  font-size: 0.76rem;
  margin-top: 22px;
  padding: 8px 0;
}

.toast {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  background: #0f172a;
  color: #fff;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  z-index: 120;
  display: none;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28);
                              }
  
