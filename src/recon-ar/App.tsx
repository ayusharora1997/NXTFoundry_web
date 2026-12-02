import React, { useState, useMemo } from 'react';
import '../recon/app.css';

// ─── Scoped CSS overrides for AR demo (light body, grouped nav, new components) ─
const AR_CSS = `
#buyer-reconciliation-lab .rd-hero{background:var(--card);border:1px solid var(--line);color:var(--ink)}
#buyer-reconciliation-lab .rd-hero-l{border-right:1px solid var(--line)}
#buyer-reconciliation-lab .rd-hero .rd-k{color:var(--muted)}
#buyer-reconciliation-lab .rd-hero-l p{color:var(--soft)}
#buyer-reconciliation-lab .rd-hero-l p b{color:var(--ink)}
#buyer-reconciliation-lab .rx-nav-label{font-size:9px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#8ca098;padding:0 2px 0 14px;pointer-events:none;display:flex;align-items:center;white-space:nowrap}
#buyer-reconciliation-lab .rx-nav-sep{width:1px;height:20px;background:#1f2a25;margin:0 2px;flex-shrink:0}
#buyer-reconciliation-lab .ar-cues{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:16px}
#buyer-reconciliation-lab .ar-cue{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:14px 16px;cursor:pointer;transition:border-color .15s,box-shadow .15s}
#buyer-reconciliation-lab .ar-cue:hover{border-color:var(--lime-d);box-shadow:0 1px 4px rgba(0,0,0,.06)}
#buyer-reconciliation-lab .ar-cue-label{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;display:block}
#buyer-reconciliation-lab .ar-cue-count{font-size:22px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;display:block}
#buyer-reconciliation-lab .ar-cue-value{font-size:12px;color:var(--muted);margin-top:2px;display:block}
#buyer-reconciliation-lab .ar-cue.red{border-left:3px solid var(--red)}
#buyer-reconciliation-lab .ar-cue.amber{border-left:3px solid var(--amber)}
#buyer-reconciliation-lab .ar-cue.green{border-left:3px solid var(--green)}
#buyer-reconciliation-lab .ar-cue.blue{border-left:3px solid var(--blue)}
#buyer-reconciliation-lab .ar-stage-strip{display:flex;align-items:center;gap:0;margin:16px 0}
#buyer-reconciliation-lab .ar-stage-pill{padding:10px 18px;font-size:13px;font-weight:600;background:var(--bg2);color:var(--muted);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;border:1px solid var(--line);position:relative}
#buyer-reconciliation-lab .ar-stage-pill:first-child{border-radius:8px 0 0 8px}
#buyer-reconciliation-lab .ar-stage-pill:last-child{border-radius:0 8px 8px 0}
#buyer-reconciliation-lab .ar-stage-pill.done{background:var(--green-t);color:var(--green);border-color:var(--green)}
#buyer-reconciliation-lab .ar-stage-pill.active{background:var(--lime);color:var(--dark);border-color:var(--lime);font-weight:700}
#buyer-reconciliation-lab .ar-stage-pill small{font-size:10px;font-weight:400;opacity:.7}
#buyer-reconciliation-lab .ar-compare{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
#buyer-reconciliation-lab .ar-compare-pane{background:var(--card);border:1px solid var(--line);border-radius:8px;overflow:hidden}
#buyer-reconciliation-lab .ar-compare-pane header{padding:10px 14px;background:var(--bg2);font-size:12px;font-weight:700;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between}
#buyer-reconciliation-lab .ar-compare-pane .rw-table{margin:0;border:0}
#buyer-reconciliation-lab .ar-sla{font-size:11px;padding:2px 8px;border-radius:10px;font-weight:600;display:inline-block}
#buyer-reconciliation-lab .ar-sla.on-track{background:var(--green-t);color:var(--green)}
#buyer-reconciliation-lab .ar-sla.due-soon{background:var(--amber-t);color:var(--amber)}
#buyer-reconciliation-lab .ar-sla.overdue{background:var(--red-t);color:var(--red)}
#buyer-reconciliation-lab .ar-next{font-size:12px;padding:4px 10px;border-radius:4px;border:1px solid var(--lime-d);background:var(--lime-t);color:var(--lime-d);font-weight:600;cursor:pointer;white-space:nowrap}
#buyer-reconciliation-lab .ar-next:hover{background:var(--lime);color:var(--dark)}
#buyer-reconciliation-lab .ar-audit-row{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--line2);font-size:13px;align-items:flex-start}
#buyer-reconciliation-lab .ar-audit-row:last-child{border-bottom:none}
#buyer-reconciliation-lab .ar-audit-ts{width:140px;flex-shrink:0;color:var(--muted);font-variant-numeric:tabular-nums}
#buyer-reconciliation-lab .ar-audit-actor{width:120px;flex-shrink:0;font-weight:600}
#buyer-reconciliation-lab .ar-audit-event{flex:1;min-width:0}
#buyer-reconciliation-lab .ar-scope{display:flex;gap:1px;background:var(--line);border-radius:6px;overflow:hidden;margin-left:12px}
#buyer-reconciliation-lab .ar-scope button{padding:5px 12px;font-size:12px;font-weight:600;background:var(--card);color:var(--muted);border:none;cursor:pointer}
#buyer-reconciliation-lab .ar-scope button.on{background:var(--lime);color:var(--dark)}
#buyer-reconciliation-lab .ar-diff-match{background:transparent}
#buyer-reconciliation-lab .ar-diff-edited{background:var(--amber-t)}
#buyer-reconciliation-lab .ar-diff-ambiguous{background:var(--red-t)}
@media(max-width:1200px){
 #buyer-reconciliation-lab .ar-cues{grid-template-columns:repeat(3,1fr)}
 #buyer-reconciliation-lab .ar-compare{grid-template-columns:1fr}
 #buyer-reconciliation-lab .rd-hero-l{border-right:0;border-bottom:1px solid var(--line)}
}
@media(max-width:700px){#buyer-reconciliation-lab .ar-cues{grid-template-columns:1fr 1fr}}
`;

// ─── Formatting helpers ────────────────────────────────────────────────────────
const inr = (n: number, dp = 0) => (n < -0.004 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const short = (n: number) => { const a = Math.abs(n), s = n < -0.004 ? '−' : ''; return a >= 1e7 ? `${s}₹${(a / 1e7).toFixed(2)} Cr` : a >= 1e5 ? `${s}₹${(a / 1e5).toFixed(2)} L` : `${s}₹${a.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`; };
const pct = (n: number) => `${n.toFixed(1)}%`;

// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
function Icon({ n }: { n: string }) {
  const d: Record<string, string> = {
    home: 'M3 12l9-8 9 8M5 11v8a1 1 0 001 1h3v-5h6v5h3a1 1 0 001-1v-8',
    check: 'M9 11l3 3L22 4M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h9',
    users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    alert: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01',
    file: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
    dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    sign: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
    rules: 'M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2zM12 15a3 3 0 100-6 3 3 0 000 6z',
    chart: 'M18 20V10M12 20V4M6 20v-6',
    mail: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
    link: 'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71',
    download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3',
    chat: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
    send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
    clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z',
    edit: 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z',
  };
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[n] ?? d.file} /></svg>;
}

function Ring({ value, max, label, sub }: { value: number; max: number; label: string; sub: string }) {
  const r = 28, c = 2 * Math.PI * r, p = max > 0 ? Math.min(1, value / max) : 0;
  return <div className="rw-ring">
    <svg width="68" height="68" viewBox="0 0 68 68"><circle className="track" cx="34" cy="34" r={r} fill="none" strokeWidth="8" /><circle className="val" cx="34" cy="34" r={r} fill="none" strokeWidth="8" strokeDasharray={`${c * p} ${c * (1 - p)}`} transform="rotate(-90 34 34)" /><text x="34" y="39" textAnchor="middle">{Math.round(p * 100)}%</text></svg>
    <div><b>{label}</b><small>{sub}</small></div>
  </div>;
}

function Avatar({ name }: { name: string }) {
  return <span className="rw-avatar">{name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>;
}

// ─── Mock data (BRD Section 2 statuses) ───────────────────────────────────────
const SELLER = { name: 'Meridian Consumer Products Pvt. Ltd.', gstin: '29SYNTH0001Z9X' };

type CustStatus = 'Awaiting statement' | 'Statement received' | 'AI ready' | 'Draft PR' | 'Pending countersign' | 'Ready to approve' | 'Approved, recon running' | 'Recon complete' | 'Signed off' | 'Rejected to customer' | 'Disputed' | 'Written off';
type SlaTag = 'on-track' | 'due-soon' | 'overdue';
type Intake = 'Portal' | 'Magic link';
type Segment = 'Strategic' | 'Mid' | 'Tail';

interface Customer { id: string; code: string; name: string; gstin: string; contact: string; email: string; segment: Segment; period: string; intake: Intake; status: CustStatus; sla: SlaTag; slaDays: number; preparer: string; balance: number; overdueAR: number; disputed: number; lastAction: string }

const CUSTOMERS: Customer[] = [
  { id: 'C01', code: 'TRD-2001', name: 'Tridev Retail Distributors', gstin: '29SYNTH2001T1Z', contact: 'A. Sharma', email: 'ap@tridev.example', segment: 'Strategic', period: 'October 2026', intake: 'Portal', status: 'AI ready', sla: 'on-track', slaDays: 5, preparer: 'V. Rao', balance: 2456000, overdueAR: 128500, disputed: 0, lastAction: '01-Nov-2026 09:30' },
  { id: 'C02', code: 'BHT-2002', name: 'Bharat FMCG Holdings', gstin: '27SYNTH2002B1Z', contact: 'P. Verma', email: 'accounts@bharat.example', segment: 'Strategic', period: 'October 2026', intake: 'Portal', status: 'Disputed', sla: 'due-soon', slaDays: 2, preparer: 'V. Rao', balance: 5812000, overdueAR: 345000, disputed: 246500, lastAction: '30-Oct-2026 14:15' },
  { id: 'C03', code: 'SKY-2003', name: 'Skyline Supermarkets Ltd.', gstin: '33SYNTH2003S1Z', contact: 'R. Murugan', email: 'payable@skyline.example', segment: 'Strategic', period: 'October 2026', intake: 'Portal', status: 'Signed off', sla: 'on-track', slaDays: 0, preparer: 'S. Desai', balance: 1890000, overdueAR: 0, disputed: 0, lastAction: '28-Oct-2026 16:00' },
  { id: 'C04', code: 'GAL-2004', name: 'Galaxy Distribution Co.', gstin: '36SYNTH2004G1Z', contact: 'S. Reddy', email: 'finance@galaxy.example', segment: 'Mid', period: 'October 2026', intake: 'Magic link', status: 'Awaiting statement', sla: 'overdue', slaDays: -3, preparer: 'S. Desai', balance: 3240000, overdueAR: 456000, disputed: 0, lastAction: '25-Oct-2026 10:00' },
  { id: 'C05', code: 'PRM-2005', name: 'Premier Foods & Beverages', gstin: '29SYNTH2005P1Z', contact: 'K. Nayak', email: 'ap@premier.example', segment: 'Mid', period: 'October 2026', intake: 'Portal', status: 'Draft PR', sla: 'on-track', slaDays: 4, preparer: 'V. Rao', balance: 1567000, overdueAR: 87500, disputed: 0, lastAction: '31-Oct-2026 11:45' },
  { id: 'C06', code: 'VIS-2006', name: 'Vishwa Mart Pvt. Ltd.', gstin: '29SYNTH2006V1Z', contact: 'M. Hegde', email: 'accts@vishwa.example', segment: 'Mid', period: 'October 2026', intake: 'Portal', status: 'Ready to approve', sla: 'on-track', slaDays: 6, preparer: 'S. Desai', balance: 980000, overdueAR: 0, disputed: 0, lastAction: '30-Oct-2026 09:00' },
  { id: 'C07', code: 'CST-2007', name: 'Coastal Foods Trading', gstin: '32SYNTH2007C1Z', contact: 'J. Nambiar', email: 'ap@coastal.example', segment: 'Tail', period: 'October 2026', intake: 'Magic link', status: 'Recon complete', sla: 'on-track', slaDays: 7, preparer: 'V. Rao', balance: 756000, overdueAR: 0, disputed: 0, lastAction: '29-Oct-2026 15:30' },
  { id: 'C08', code: 'MET-2008', name: 'Metro Wholesale Pvt. Ltd.', gstin: '29SYNTH2008M1Z', contact: 'D. Kulkarni', email: 'finance@metro.example', segment: 'Strategic', period: 'October 2026', intake: 'Portal', status: 'Statement received', sla: 'on-track', slaDays: 3, preparer: 'S. Desai', balance: 4120000, overdueAR: 0, disputed: 0, lastAction: '01-Nov-2026 08:00' },
  { id: 'C09', code: 'LKV-2009', name: 'Lakeview Chain Stores', gstin: '29SYNTH2009L1Z', contact: 'T. Bhat', email: 'ap@lakeview.example', segment: 'Mid', period: 'October 2026', intake: 'Portal', status: 'Pending countersign', sla: 'due-soon', slaDays: 1, preparer: 'V. Rao', balance: 1340000, overdueAR: 67000, disputed: 0, lastAction: '31-Oct-2026 16:20' },
  { id: 'C10', code: 'VLY-2010', name: 'Valley Trading Co.', gstin: '36SYNTH2010V1Z', contact: 'N. Gowda', email: 'accts@valley.example', segment: 'Tail', period: 'October 2026', intake: 'Magic link', status: 'Awaiting statement', sla: 'overdue', slaDays: -5, preparer: 'S. Desai', balance: 890000, overdueAR: 189000, disputed: 0, lastAction: '20-Oct-2026 12:00' },
];

interface MatchedTxn { id: string; custId: string; ourDoc: string; theirDoc: string; date: string; type: string; ourAmt: number; theirAmt: number; diff: number; confidence: number; rule: string; status: 'Auto-matched' | 'Manual' | 'Suggested' }
const MATCHED: MatchedTxn[] = [
  { id: 'M001', custId: 'C01', ourDoc: 'INV/MER/2026/4521', theirDoc: 'INV/MER/2026/4521', date: '05-Oct-2026', type: 'Invoice', ourAmt: 245000, theirAmt: 245000, diff: 0, confidence: 100, rule: 'Pass 1: Invoice + amount exact', status: 'Auto-matched' },
  { id: 'M002', custId: 'C01', ourDoc: 'INV/MER/2026/4522', theirDoc: 'INV/MER/2026/4522', date: '08-Oct-2026', type: 'Invoice', ourAmt: 182000, theirAmt: 178360, diff: 3640, confidence: 95, rule: 'Pass 2: Invoice exact, amount within TDS band', status: 'Auto-matched' },
  { id: 'M003', custId: 'C01', ourDoc: 'RCT/MER/2026/891', theirDoc: 'PAY/TRD/2026/445', date: '12-Oct-2026', type: 'Receipt', ourAmt: 427000, theirAmt: 427000, diff: 0, confidence: 95, rule: 'Pass 3: Reference/UTR + amount', status: 'Auto-matched' },
  { id: 'M004', custId: 'C02', ourDoc: 'INV/MER/2026/4530', theirDoc: 'INV-MER-4530', date: '03-Oct-2026', type: 'Invoice', ourAmt: 589000, theirAmt: 589000, diff: 0, confidence: 75, rule: 'Pass 7: Fuzzy invoice (Levenshtein ≤ 2)', status: 'Auto-matched' },
  { id: 'M005', custId: 'C03', ourDoc: 'CN/MER/2026/078', theirDoc: 'CN/MER/2026/078', date: '15-Oct-2026', type: 'Credit Note', ourAmt: -45000, theirAmt: -45000, diff: 0, confidence: 100, rule: 'Pass 1: Invoice + amount exact', status: 'Auto-matched' },
  { id: 'M006', custId: 'C01', ourDoc: 'INV/MER/2026/4525', theirDoc: 'INV/MER/2026/4525', date: '10-Oct-2026', type: 'Invoice', ourAmt: 310000, theirAmt: 310000, diff: 0, confidence: 100, rule: 'Pass 1: Invoice + amount exact', status: 'Auto-matched' },
  { id: 'M007', custId: 'C05', ourDoc: 'RCT/MER/2026/905', theirDoc: 'PAY/PMR/2026/312', date: '20-Oct-2026', type: 'Receipt', ourAmt: 567000, theirAmt: 567000, diff: 0, confidence: 85, rule: 'Pass 5: Sum of invoices = one receipt', status: 'Auto-matched' },
  { id: 'M008', custId: 'C02', ourDoc: 'INV/MER/2026/4531', theirDoc: 'INV/MER/2026/4531', date: '07-Oct-2026', type: 'Invoice', ourAmt: 342000, theirAmt: 342000, diff: 0, confidence: 100, rule: 'Pass 1: Invoice + amount exact', status: 'Auto-matched' },
];

interface BreakItem { id: string; custId: string; side: 'Seller' | 'Customer'; doc: string; date: string; type: string; amount: number; reason: string; aging: number; owner: string; status: 'Open' | 'Under review' | 'Pending customer' | 'Resolved'; sla: number }
const BREAKS: BreakItem[] = [
  { id: 'BRK-001', custId: 'C01', side: 'Customer', doc: 'PAY/TRD/2026/450', date: '18-Oct-2026', type: 'Short payment', amount: 48500, reason: 'Short-pay', aging: 15, owner: 'Sales', status: 'Under review', sla: 3 },
  { id: 'BRK-002', custId: 'C01', side: 'Seller', doc: 'INV/MER/2026/4528', date: '14-Oct-2026', type: 'Missing in customer', amount: 156000, reason: 'Timing', aging: 19, owner: 'Collections', status: 'Open', sla: 5 },
  { id: 'BRK-003', custId: 'C02', side: 'Customer', doc: 'DN/BHT/2026/045', date: '10-Oct-2026', type: 'Debit note', amount: 89000, reason: 'CN mismatch', aging: 23, owner: 'Ops', status: 'Pending customer', sla: 0 },
  { id: 'BRK-004', custId: 'C01', side: 'Seller', doc: 'CN/MER/2026/082', date: '20-Oct-2026', type: 'Credit note', amount: 32000, reason: 'Missing receipt', aging: 13, owner: 'AR Controller', status: 'Open', sla: 7 },
  { id: 'BRK-005', custId: 'C02', side: 'Customer', doc: 'PAY/BHT/2026/221', date: '05-Oct-2026', type: 'TDS deduction', amount: 24500, reason: 'TDS', aging: 28, owner: 'Tax', status: 'Under review', sla: 2 },
  { id: 'BRK-006', custId: 'C05', side: 'Seller', doc: 'INV/MER/2026/4540', date: '22-Oct-2026', type: 'Invoice', amount: 87500, reason: 'Timing', aging: 11, owner: 'Collections', status: 'Open', sla: 9 },
  { id: 'BRK-007', custId: 'C02', side: 'Customer', doc: 'RCT/BHT/2026/118', date: '15-Oct-2026', type: 'Unapplied receipt', amount: 156000, reason: 'Missing invoice', aging: 18, owner: 'AR Controller', status: 'Pending customer', sla: 0 },
  { id: 'BRK-008', custId: 'C02', side: 'Seller', doc: 'DN/MER/2026/019', date: '12-Oct-2026', type: 'Debit note', amount: 75000, reason: 'FX', aging: 21, owner: 'Finance', status: 'Under review', sla: 1 },
];

interface Dispute { id: string; custId: string; doc: string; value: number; reason: string; state: 'Open' | 'Under review' | 'Pending customer' | 'Resolved' | 'Written off'; owner: string; created: string; sla: number }
const DISPUTES: Dispute[] = [
  { id: 'DSP-001', custId: 'C02', doc: 'INV/MER/2026/4530', value: 89000, reason: 'Quantity dispute — customer claims short delivery on 2 SKUs', state: 'Pending customer', owner: 'Sales / V. Rao', created: '15-Oct-2026', sla: 0 },
  { id: 'DSP-002', custId: 'C01', doc: 'INV/MER/2026/4522', value: 48500, reason: 'Rate dispute — customer applied old price list', state: 'Under review', owner: 'Sales / A. Sharma', created: '20-Oct-2026', sla: 4 },
  { id: 'DSP-003', custId: 'C02', doc: 'DN/BHT/2026/045', value: 75000, reason: 'GST rate mismatch — customer applied 12% instead of 18%', state: 'Open', owner: 'Tax / P. Joshi', created: '22-Oct-2026', sla: 8 },
  { id: 'DSP-004', custId: 'C05', doc: 'INV/MER/2026/4535', value: 34000, reason: 'Delivery dispute — goods returned, CN pending', state: 'Resolved', owner: 'Ops / M. Iyengar', created: '05-Oct-2026', sla: 0 },
];

interface UnappliedCash { id: string; ref: string; date: string; custId: string; amount: number; aging: number; suggestedInvoices: string[] }
const UNAPPLIED: UnappliedCash[] = [
  { id: 'UA-001', ref: 'UTR4100137', date: '18-Oct-2026', custId: 'C02', amount: 156000, aging: 15, suggestedInvoices: ['INV/MER/2026/4531', 'INV/MER/2026/4532'] },
  { id: 'UA-002', ref: 'UTR4100295', date: '22-Oct-2026', custId: 'C04', amount: 324000, aging: 11, suggestedInvoices: ['INV/MER/2026/4545', 'INV/MER/2026/4546', 'INV/MER/2026/4547'] },
  { id: 'UA-003', ref: 'UTR4100301', date: '25-Oct-2026', custId: 'C01', amount: 89000, aging: 8, suggestedInvoices: ['INV/MER/2026/4528'] },
];

// ─── Ledger version data (V1 upload vs AI-standardised) ───────────────────────
interface LedgerRow { id: number; date: string; doc: string; ref: string; narration: string; debit: number; credit: number; balance: number }
interface LedgerAIRow extends LedgerRow { diff: 'match' | 'edited' | 'ambiguous'; tag: string }

const LEDGER_V1: LedgerRow[] = [
  { id: 1, date: '05-Oct-2026', doc: 'PAY/TRD/2026/445', ref: 'INV/MER/2026/4521', narration: 'Payment against invoice 4521', debit: 0, credit: 245000, balance: -245000 },
  { id: 2, date: '08-Oct-2026', doc: 'PAY/TRD/2026/446', ref: 'INV/MER/2026/4522', narration: 'Payment against inv 4522 (TDS u/s 194C deducted)', debit: 0, credit: 178360, balance: -423360 },
  { id: 3, date: '10-Oct-2026', doc: 'DN/TRD/2026/089', ref: '', narration: 'Debit note - quality claim batch B', debit: 32000, credit: 0, balance: -391360 },
  { id: 4, date: '12-Oct-2026', doc: 'PAY/TRD/2026/450', ref: 'UTR4100098', narration: 'NEFT payment - multiple invoices', debit: 0, credit: 427000, balance: -818360 },
  { id: 5, date: '14-Oct-2026', doc: '', ref: 'INV/MER/2026/4525', narration: 'Invoice acknowledged - Oct batch C', debit: 310000, credit: 0, balance: -508360 },
  { id: 6, date: '18-Oct-2026', doc: 'PAY/TRD/2026/452', ref: '', narration: 'Short payment - rate dispute on inv 4522', debit: 0, credit: 48500, balance: -556860 },
  { id: 7, date: '20-Oct-2026', doc: 'TDS/TRD/2026/078', ref: 'INV/MER/2026/4522', narration: 'TDS certificate u/s 194C - Q2', debit: 0, credit: 3640, balance: -560500 },
  { id: 8, date: '25-Oct-2026', doc: 'PAY/TRD/2026/458', ref: 'UTR4100137', narration: 'NEFT - partial payment against 4528', debit: 0, credit: 89000, balance: -649500 },
];

const LEDGER_AI: LedgerAIRow[] = [
  { id: 1, date: '05-Oct-2026', doc: 'PAY/TRD/2026/445', ref: 'INV/MER/2026/4521', narration: 'Payment against invoice 4521', debit: 0, credit: 245000, balance: -245000, diff: 'match', tag: '' },
  { id: 2, date: '08-Oct-2026', doc: 'PAY/TRD/2026/446', ref: 'INV/MER/2026/4522', narration: 'Payment against inv 4522', debit: 0, credit: 178360, balance: -423360, diff: 'edited', tag: 'TDS separated' },
  { id: 3, date: '10-Oct-2026', doc: 'DN/TRD/2026/089', ref: '', narration: 'Debit note - quality claim batch B', debit: 32000, credit: 0, balance: -391360, diff: 'match', tag: '' },
  { id: 4, date: '12-Oct-2026', doc: 'PAY/TRD/2026/450', ref: 'UTR4100098', narration: 'NEFT payment - multiple invoices', debit: 0, credit: 427000, balance: -818360, diff: 'match', tag: '' },
  { id: 5, date: '14-Oct-2026', doc: '', ref: 'INV/MER/2026/4525', narration: 'Invoice acknowledged - Oct batch C', debit: 310000, credit: 0, balance: -508360, diff: 'match', tag: '' },
  { id: 6, date: '18-Oct-2026', doc: 'PAY/TRD/2026/452', ref: '', narration: 'Short payment - rate dispute', debit: 0, credit: 48500, balance: -556860, diff: 'edited', tag: 'Short-pay flagged' },
  { id: 7, date: '20-Oct-2026', doc: 'TDS/TRD/2026/078', ref: 'INV/MER/2026/4522', narration: 'TDS certificate u/s 194C - Q2', debit: 0, credit: 3640, balance: -560500, diff: 'match', tag: 'TDS' },
  { id: 8, date: '25-Oct-2026', doc: 'PAY/TRD/2026/458', ref: 'UTR4100137', narration: 'Partial payment against 4528', debit: 0, credit: 89000, balance: -649500, diff: 'ambiguous', tag: 'Needs review' },
];

// ─── Audit events ─────────────────────────────────────────────────────────────
interface AuditEvent { id: string; ts: string; actor: string; role: string; event: string; customer: string; detail: string }
const AUDIT_EVENTS: AuditEvent[] = [
  { id: 'AE-001', ts: '01-Nov-2026 09:30', actor: 'System', role: 'system', event: 'ledger.ai_standardized', customer: 'Tridev Retail', detail: 'AI standardisation complete — 8 rows, 2 TDS tagged, 1 ambiguous' },
  { id: 'AE-002', ts: '01-Nov-2026 08:12', actor: 'A. Sharma', role: 'Customer', event: 'ledger.uploaded', customer: 'Tridev Retail', detail: 'V1 uploaded via Portal (statement_oct_2026.xlsx, 142 KB)' },
  { id: 'AE-003', ts: '31-Oct-2026 16:20', actor: 'V. Rao', role: 'Preparer', event: 'ledger.pr_created', customer: 'Lakeview Chain', detail: 'PR version created — 2 rows edited (TDS separation), awaiting countersign' },
  { id: 'AE-004', ts: '31-Oct-2026 11:45', actor: 'V. Rao', role: 'Preparer', event: 'ledger.pr_draft', customer: 'Premier Foods', detail: 'Draft PR in progress — 1 row split (TDS), 1 narration amended' },
  { id: 'AE-005', ts: '30-Oct-2026 14:15', actor: 'P. Verma', role: 'Customer', event: 'dispute.raised', customer: 'Bharat FMCG', detail: 'Dispute raised on INV/MER/2026/4530 — quantity dispute, ₹89,000' },
  { id: 'AE-006', ts: '30-Oct-2026 09:00', actor: 'S. Desai', role: 'Preparer', event: 'ledger.approved', customer: 'Vishwa Mart', detail: 'Ledger approved (AI version, clean) — recon triggered' },
  { id: 'AE-007', ts: '29-Oct-2026 15:30', actor: 'System', role: 'system', event: 'recon.completed', customer: 'Coastal Foods', detail: 'Matching engine complete — 12 matched, 0 breaks. Statement pending sign-off.' },
  { id: 'AE-008', ts: '28-Oct-2026 16:00', actor: 'Priya Nair', role: 'Approver', event: 'statement.signed_off', customer: 'Skyline Supermarkets', detail: 'Reconciliation Statement signed off. Balance confirmed: ₹18,90,000' },
  { id: 'AE-009', ts: '25-Oct-2026 10:00', actor: 'Priya Nair', role: 'Approver', event: 'magic_link.issued', customer: 'Galaxy Distribution', detail: 'Magic link issued to finance@galaxy.example (TTL: 14 days)' },
  { id: 'AE-010', ts: '20-Oct-2026 12:00', actor: 'Priya Nair', role: 'Approver', event: 'magic_link.issued', customer: 'Valley Trading', detail: 'Magic link issued to accts@valley.example (TTL: 14 days)' },
];

// ─── Status / color maps ──────────────────────────────────────────────────────
const REASON_COLORS: Record<string, string> = { 'Short-pay': 'red', 'TDS': 'blue', 'Timing': 'amber', 'Missing invoice': 'violet', 'Missing receipt': 'violet', 'CN mismatch': 'red', 'FX': 'amber' };
const STATUS_COLORS: Record<string, string> = {
  'Awaiting statement': '', 'Statement received': 'blue', 'AI ready': 'blue', 'Draft PR': 'amber',
  'Pending countersign': 'violet', 'Ready to approve': 'green', 'Approved, recon running': 'blue',
  'Recon complete': 'blue', 'Signed off': 'green', 'Rejected to customer': 'red', 'Disputed': 'red', 'Written off': '',
  'Open': 'amber', 'Under review': 'blue', 'Pending customer': 'violet', 'Resolved': 'green',
};

// ─── Screen routing & nav groups ──────────────────────────────────────────────
type Screen = 'dash' | 'ledger' | 'recon' | 'exceptions' | 'disputes' | 'cash' | 'tieout' | 'confirmations' | 'reports' | 'audit' | 'settings' | 'portal';

interface NavItem { id: string; label: string; icon: string; screen: Screen; badge?: () => number }
interface NavGroup { label: string; items: NavItem[] }

const NAV_GROUPS: NavGroup[] = [
  { label: '', items: [
    { id: 'dash', label: 'Dashboard', icon: 'home', screen: 'dash' },
  ]},
  { label: 'REVIEW', items: [
    { id: 'ledger', label: 'Ledger Upload', icon: 'file', screen: 'ledger' },
    { id: 'recon', label: 'Recon Runs', icon: 'check', screen: 'recon' },
  ]},
  { label: 'WORK', items: [
    { id: 'exceptions', label: 'Exceptions', icon: 'alert', screen: 'exceptions', badge: () => BREAKS.filter(b => b.status !== 'Resolved').length },
    { id: 'disputes', label: 'Disputes', icon: 'chat', screen: 'disputes', badge: () => DISPUTES.filter(d => d.state !== 'Resolved' && d.state !== 'Written off').length },
    { id: 'cash', label: 'Cash Application', icon: 'dollar', screen: 'cash' },
  ]},
  { label: 'CONTROL', items: [
    { id: 'tieout', label: 'GL Tie-out', icon: 'layers', screen: 'tieout' },
    { id: 'confirmations', label: 'Confirmations', icon: 'sign', screen: 'confirmations' },
    { id: 'reports', label: 'Reports', icon: 'download', screen: 'reports' },
    { id: 'audit', label: 'Audit Trail', icon: 'list', screen: 'audit' },
  ]},
  { label: 'ADMIN', items: [
    { id: 'settings', label: 'Settings', icon: 'rules', screen: 'settings' },
  ]},
];

const USERS = [
  { id: 'u1', name: 'Priya Nair', role: 'Approver', title: 'AR Controller' },
  { id: 'u2', name: 'Arjun Mehta', role: 'Approver', title: 'Finance Manager' },
  { id: 'u3', name: 'V. Rao', role: 'Preparer', title: 'Preparer' },
  { id: 'u4', name: 'S. Desai', role: 'Preparer', title: 'Preparer' },
];

// ─── Next Action helper (BRD Section 12) ──────────────────────────────────────
function nextAction(status: CustStatus, intake: Intake): { label: string; screen: Screen } {
  switch (status) {
    case 'Awaiting statement': return intake === 'Magic link' ? { label: 'Issue magic link', screen: 'dash' } : { label: 'Send reminder', screen: 'dash' };
    case 'Statement received': return { label: 'View AI progress', screen: 'ledger' };
    case 'AI ready': return { label: 'Review ledger', screen: 'ledger' };
    case 'Draft PR': return { label: 'Resume review', screen: 'ledger' };
    case 'Pending countersign': return { label: 'Countersign', screen: 'ledger' };
    case 'Ready to approve': return { label: 'Approve', screen: 'ledger' };
    case 'Approved, recon running': return { label: 'View recon', screen: 'recon' };
    case 'Recon complete': return { label: 'Review statement', screen: 'reports' };
    case 'Signed off': return { label: 'View', screen: 'audit' };
    case 'Rejected to customer': return { label: 'Re-issue link', screen: 'dash' };
    case 'Disputed': return { label: 'Open disputes', screen: 'disputes' };
    case 'Written off': return { label: 'View', screen: 'audit' };
  }
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ go }: { go: (s: Screen) => void }) {
  const [scope, setScope] = useState<'team' | 'my'>('team');
  const totalAR = CUSTOMERS.reduce((s, c) => s + c.balance, 0);
  const avgDSO = 43;
  const matchRate = 88.5;
  const openBreaks = BREAKS.filter(b => b.status !== 'Resolved').length;
  const totalUnapplied = UNAPPLIED.reduce((s, u) => s + u.amount, 0);
  const glVariance = 12450;

  const cues: { label: string; count: number; value: number; color: string; filter?: CustStatus[] }[] = useMemo(() => [
    { label: 'Total in scope', count: CUSTOMERS.length, value: totalAR, color: '' },
    { label: 'Awaiting statement', count: CUSTOMERS.filter(c => c.status === 'Awaiting statement').length, value: CUSTOMERS.filter(c => c.status === 'Awaiting statement').reduce((s, c) => s + c.balance, 0), color: 'red' },
    { label: 'Statement received', count: CUSTOMERS.filter(c => c.status === 'Statement received').length, value: CUSTOMERS.filter(c => c.status === 'Statement received').reduce((s, c) => s + c.balance, 0), color: 'blue' },
    { label: 'AI ready', count: CUSTOMERS.filter(c => c.status === 'AI ready').length, value: CUSTOMERS.filter(c => c.status === 'AI ready').reduce((s, c) => s + c.balance, 0), color: 'blue' },
    { label: 'Draft PR', count: CUSTOMERS.filter(c => c.status === 'Draft PR').length, value: CUSTOMERS.filter(c => c.status === 'Draft PR').reduce((s, c) => s + c.balance, 0), color: 'amber' },
    { label: 'Pending countersign', count: CUSTOMERS.filter(c => c.status === 'Pending countersign').length, value: CUSTOMERS.filter(c => c.status === 'Pending countersign').reduce((s, c) => s + c.balance, 0), color: 'amber' },
    { label: 'Ready to approve', count: CUSTOMERS.filter(c => c.status === 'Ready to approve').length, value: CUSTOMERS.filter(c => c.status === 'Ready to approve').reduce((s, c) => s + c.balance, 0), color: 'green' },
    { label: 'Recon running', count: CUSTOMERS.filter(c => c.status === 'Approved, recon running' || c.status === 'Recon complete').length, value: CUSTOMERS.filter(c => c.status === 'Approved, recon running' || c.status === 'Recon complete').reduce((s, c) => s + c.balance, 0), color: 'blue' },
    { label: 'SLA overdue', count: CUSTOMERS.filter(c => c.sla === 'overdue').length, value: CUSTOMERS.filter(c => c.sla === 'overdue').reduce((s, c) => s + c.balance, 0), color: 'red' },
    { label: 'Signed off', count: CUSTOMERS.filter(c => c.status === 'Signed off').length, value: CUSTOMERS.filter(c => c.status === 'Signed off').reduce((s, c) => s + c.balance, 0), color: 'green' },
  ], [totalAR]);

  return <>
    <header className="rd-head">
      <div>
        <h1>Seller Dashboard</h1>
        <p>AR reconciliation overview · October 2026 · {SELLER.name}</p>
      </div>
      <div className="rd-head-actions">
        <div className="ar-scope">
          <button className={scope === 'team' ? 'on' : ''} onClick={() => setScope('team')}>Team</button>
          <button className={scope === 'my' ? 'on' : ''} onClick={() => setScope('my')}>My</button>
        </div>
      </div>
    </header>

    {/* Hero KPIs (light) */}
    <div className="rd-hero">
      <div className="rd-hero-l">
        <span className="rd-k">DAYS SALES OUTSTANDING</span>
        <div className="rd-big">{avgDSO} <span style={{ fontSize: 18, color: 'var(--muted)' }}>days</span></div>
        <p>Best-possible DSO: <b>26 days</b> · ADD: <b>{avgDSO - 26} days</b></p>
        <div className="rd-hero-rings">
          <Ring value={matchRate} max={100} label={pct(matchRate)} sub="Auto-match rate" />
          <Ring value={72} max={100} label="72%" sub="Straight-through" />
        </div>
        <div className="rd-status-bar">
          <button className="green"><b>{CUSTOMERS.filter(c => c.status === 'Signed off' || c.status === 'Recon complete').length}</b><span>Reconciled</span></button>
          <button className="amber"><b>{CUSTOMERS.filter(c => ['Draft PR', 'AI ready', 'Statement received', 'Pending countersign', 'Ready to approve'].includes(c.status)).length}</b><span>In progress</span></button>
          <button className="red"><b>{CUSTOMERS.filter(c => c.status === 'Awaiting statement' || c.status === 'Disputed' || c.sla === 'overdue').length}</b><span>Needs action</span></button>
        </div>
      </div>
      <div className="rd-hero-r">
        <div className="rd-hero-rh"><span className="rd-k">KEY METRICS</span></div>
        <div className="rd-kpis" style={{ background: 'transparent', border: 0, margin: '10px 0 0' }}>
          <div style={{ background: 'var(--bg2)', borderRadius: 6, padding: '12px 14px' }}><span style={{ color: 'var(--muted)', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase' as const, fontWeight: 700 }}>TOTAL AR</span><b style={{ color: 'var(--ink)', fontSize: 20, display: 'block', marginTop: 4 }}>{short(totalAR)}</b></div>
          <div style={{ background: 'var(--bg2)', borderRadius: 6, padding: '12px 14px' }}><span style={{ color: 'var(--muted)', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase' as const, fontWeight: 700 }}>OPEN BREAKS</span><b style={{ color: 'var(--amber)', fontSize: 20, display: 'block', marginTop: 4 }}>{openBreaks}</b></div>
          <div style={{ background: 'var(--bg2)', borderRadius: 6, padding: '12px 14px' }}><span style={{ color: 'var(--muted)', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase' as const, fontWeight: 700 }}>UNAPPLIED CASH</span><b style={{ color: 'var(--red)', fontSize: 20, display: 'block', marginTop: 4 }}>{short(totalUnapplied)}</b></div>
          <div style={{ background: 'var(--bg2)', borderRadius: 6, padding: '12px 14px' }}><span style={{ color: 'var(--muted)', fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase' as const, fontWeight: 700 }}>GL VARIANCE</span><b style={{ color: glVariance === 0 ? 'var(--green)' : 'var(--amber)', fontSize: 20, display: 'block', marginTop: 4 }}>{short(glVariance)}</b></div>
        </div>
      </div>
    </div>

    {/* 10 Summary Cue Cards (BRD Section 10) */}
    <div className="ar-cues">
      {cues.map(c => (
        <div key={c.label} className={`ar-cue ${c.color}`}>
          <span className="ar-cue-label">{c.label}</span>
          <span className="ar-cue-count">{c.count}</span>
          <span className="ar-cue-value">{short(c.value)}</span>
        </div>
      ))}
    </div>

    {/* Full Customer Table (BRD Section 11) */}
    <div className="rw-card">
      <div className="rw-card-head"><h2>Customer Reconciliation Status</h2><span style={{ color: 'var(--muted)', fontSize: 13 }}>{CUSTOMERS.length} customers · October 2026</span></div>
      <div className="rw-table-wrap">
        <table className="rw-table compact">
          <thead><tr>
            <th><div className="rw-th">Customer</div></th>
            <th><div className="rw-th">Segment</div></th>
            <th><div className="rw-th">Status</div></th>
            <th><div className="rw-th">SLA</div></th>
            <th><div className="rw-th">Preparer</div></th>
            <th className="ar"><div className="rw-th">Balance</div></th>
            <th className="ar"><div className="rw-th">Overdue AR</div></th>
            <th className="ar"><div className="rw-th">Disputed</div></th>
            <th><div className="rw-th">Intake</div></th>
            <th><div className="rw-th">Last action</div></th>
            <th><div className="rw-th">Next action</div></th>
          </tr></thead>
          <tbody>{CUSTOMERS.map(c => {
            const na = nextAction(c.status, c.intake);
            return <tr key={c.id} className="click" onClick={() => go(na.screen)}>
              <td><div className="rw-stack"><b>{c.name}</b><small>{c.code} · {c.gstin}</small></div></td>
              <td>{c.segment}</td>
              <td><span className={`rw-pill ${STATUS_COLORS[c.status] || ''}`}>{c.status}</span></td>
              <td><span className={`ar-sla ${c.sla}`}>{c.sla === 'on-track' ? `${c.slaDays}d left` : c.sla === 'due-soon' ? `${c.slaDays}d left` : `${Math.abs(c.slaDays)}d over`}</span></td>
              <td><span className="rd-owner"><Avatar name={c.preparer} />{c.preparer}</span></td>
              <td className="ar">{inr(c.balance)}</td>
              <td className="ar">{c.overdueAR > 0 ? <span style={{ color: 'var(--red)' }}>{inr(c.overdueAR)}</span> : '—'}</td>
              <td className="ar">{c.disputed > 0 ? <span style={{ color: 'var(--red)' }}>{inr(c.disputed)}</span> : '—'}</td>
              <td>{c.intake}</td>
              <td><small>{c.lastAction}</small></td>
              <td><button className="ar-next" onClick={e => { e.stopPropagation(); go(na.screen); }}>{na.label}</button></td>
            </tr>;
          })}</tbody>
        </table>
      </div>
    </div>

    {/* Dispute summary */}
    <div className="rd-cols">
      <div>
        <div className="rw-card">
          <div className="rw-card-head"><h2>Break Aging</h2></div>
          <div className="rd-age" style={{ height: 140 }}>
            {[{ label: '0–7 d', count: 2, pct: 25 }, { label: '8–30 d', count: 4, pct: 55 }, { label: '31–60 d', count: 1, pct: 15 }, { label: '60+ d', count: 0, pct: 5 }].map(b =>
              <button key={b.label}><div className="bar"><i style={{ height: `${Math.max(8, b.pct)}%` }} /></div><b>{b.count}</b><small>{b.label}</small></button>)}
          </div>
        </div>
      </div>
      <div>
        <div className="rw-card">
          <div className="rw-card-head"><h2>Active Disputes</h2><button className="rw-btn small" onClick={() => go('disputes')}>View all</button></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--line)', borderRadius: 6, overflow: 'hidden' }}>
            {['Open', 'Under review', 'Pending customer', 'Resolved'].map(st => {
              const n = DISPUTES.filter(d => d.state === st).length;
              const v = DISPUTES.filter(d => d.state === st).reduce((s, d) => s + d.value, 0);
              return <div key={st} style={{ background: 'var(--card)', padding: '12px 14px' }}><span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' as const, letterSpacing: '.12em', fontWeight: 700 }}>{st}</span><b style={{ display: 'block', fontSize: 18, marginTop: 4 }}>{n}</b><small style={{ color: 'var(--muted)' }}>{short(v)}</small></div>;
            })}
          </div>
        </div>
      </div>
    </div>
  </>;
}

// ─── Customer Ledger Upload (BRD Section 13) ─────────────────────────────────
function LedgerUpload({ go }: { go: (s: Screen) => void }) {
  const [stage, setStage] = useState<'v1' | 'ai' | 'pr'>('ai');
  const [selectedCust] = useState(CUSTOMERS[0]);
  const stages: { id: 'v1' | 'ai' | 'pr'; label: string; sub: string; state: 'done' | 'active' | '' }[] = [
    { id: 'v1', label: 'V1 — Customer Upload', sub: 'Raw statement', state: 'done' },
    { id: 'ai', label: 'AI — Standardised', sub: 'Haiku normalised', state: 'active' },
    { id: 'pr', label: 'PR — Preparer Review', sub: 'Edits & sign-off', state: '' },
  ];

  return <>
    <header className="rd-head">
      <div>
        <h1>Customer Ledger Upload</h1>
        <p>{selectedCust.name} · {selectedCust.code} · {selectedCust.period}</p>
      </div>
      <div className="rd-head-actions">
        <span className={`rw-pill ${STATUS_COLORS[selectedCust.status] || ''}`}>{selectedCust.status}</span>
        <span className={`ar-sla ${selectedCust.sla}`}>{selectedCust.sla === 'on-track' ? `${selectedCust.slaDays}d left` : `${Math.abs(selectedCust.slaDays)}d over`}</span>
      </div>
    </header>

    {/* Stage strip */}
    <div className="ar-stage-strip">
      {stages.map(s => (
        <button key={s.id} className={`ar-stage-pill ${s.state === 'done' ? 'done' : s.state === 'active' ? 'active' : ''}`} onClick={() => setStage(s.id)}>
          {s.label}<small>{s.sub}</small>
        </button>
      ))}
    </div>

    {/* Two-pane compare */}
    {stage === 'ai' && (
      <div className="ar-compare">
        <div className="ar-compare-pane">
          <header>
            <span>V1 — Customer upload (raw)</span>
            <span className="rw-pill">{LEDGER_V1.length} rows</span>
          </header>
          <div className="rw-table-wrap">
            <table className="rw-table compact">
              <thead><tr><th><div className="rw-th">Date</div></th><th><div className="rw-th">Document</div></th><th><div className="rw-th">Narration</div></th><th className="ar"><div className="rw-th">Debit</div></th><th className="ar"><div className="rw-th">Credit</div></th></tr></thead>
              <tbody>{LEDGER_V1.map(r => <tr key={r.id}><td>{r.date}</td><td><code>{r.doc}</code></td><td><small>{r.narration}</small></td><td className="ar">{r.debit > 0 ? inr(r.debit) : ''}</td><td className="ar">{r.credit > 0 ? inr(r.credit) : ''}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div className="ar-compare-pane">
          <header>
            <span>AI — Standardised</span>
            <span className="rw-pill blue">{LEDGER_AI.filter(r => r.diff === 'edited').length} edited · {LEDGER_AI.filter(r => r.diff === 'ambiguous').length} ambiguous</span>
          </header>
          <div className="rw-table-wrap">
            <table className="rw-table compact">
              <thead><tr><th><div className="rw-th">Date</div></th><th><div className="rw-th">Document</div></th><th><div className="rw-th">Narration</div></th><th className="ar"><div className="rw-th">Debit</div></th><th className="ar"><div className="rw-th">Credit</div></th><th><div className="rw-th">Tag</div></th></tr></thead>
              <tbody>{LEDGER_AI.map(r => <tr key={r.id} className={`ar-diff-${r.diff}`}><td>{r.date}</td><td><code>{r.doc}</code></td><td><small>{r.narration}</small></td><td className="ar">{r.debit > 0 ? inr(r.debit) : ''}</td><td className="ar">{r.credit > 0 ? inr(r.credit) : ''}</td><td>{r.tag && <span className={`rw-pill ${r.diff === 'edited' ? 'amber' : r.diff === 'ambiguous' ? 'red' : 'blue'}`}>{r.tag}</span>}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    )}

    {stage === 'v1' && (
      <div className="rw-card">
        <div className="rw-card-head"><h2>V1 — Raw Customer Upload</h2><span className="rw-pill green">Received</span></div>
        <div className="rw-table-wrap">
          <table className="rw-table compact">
            <thead><tr><th><div className="rw-th">Date</div></th><th><div className="rw-th">Document</div></th><th><div className="rw-th">Reference</div></th><th><div className="rw-th">Narration</div></th><th className="ar"><div className="rw-th">Debit</div></th><th className="ar"><div className="rw-th">Credit</div></th><th className="ar"><div className="rw-th">Balance</div></th></tr></thead>
            <tbody>{LEDGER_V1.map(r => <tr key={r.id}><td>{r.date}</td><td><code>{r.doc}</code></td><td><code>{r.ref || '—'}</code></td><td><small>{r.narration}</small></td><td className="ar">{r.debit > 0 ? inr(r.debit) : ''}</td><td className="ar">{r.credit > 0 ? inr(r.credit) : ''}</td><td className="ar">{inr(r.balance)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    )}

    {stage === 'pr' && (
      <div className="rw-card">
        <div className="rw-card-head"><h2>PR — Preparer Review</h2><span className="rw-pill amber">Draft</span></div>
        <p style={{ color: 'var(--muted)', padding: '0 16px 10px', margin: 0 }}>The Preparer reviews AI-standardised rows, edits where needed, and submits for countersign.</p>
        <div className="rw-table-wrap">
          <table className="rw-table compact">
            <thead><tr><th><div className="rw-th">Date</div></th><th><div className="rw-th">Document</div></th><th><div className="rw-th">Narration</div></th><th className="ar"><div className="rw-th">Debit</div></th><th className="ar"><div className="rw-th">Credit</div></th><th><div className="rw-th">Tag</div></th><th><div className="rw-th">Action</div></th></tr></thead>
            <tbody>{LEDGER_AI.map(r => <tr key={r.id} className={r.diff !== 'match' ? `ar-diff-${r.diff}` : ''}>
              <td>{r.date}</td><td><code>{r.doc}</code></td><td><small>{r.narration}</small></td>
              <td className="ar">{r.debit > 0 ? inr(r.debit) : ''}</td><td className="ar">{r.credit > 0 ? inr(r.credit) : ''}</td>
              <td>{r.tag && <span className={`rw-pill ${r.diff === 'edited' ? 'amber' : r.diff === 'ambiguous' ? 'red' : 'blue'}`}>{r.tag}</span>}</td>
              <td>{r.diff !== 'match' ? <button className="rw-btn small"><Icon n="edit" /> Edit</button> : <span style={{ color: 'var(--green)' }}>✓</span>}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="rw-btn">Save draft</button>
          <button className="rw-btn lime">Submit for countersign</button>
        </div>
      </div>
    )}

    {/* Ledger upload area */}
    <div className="rw-card" style={{ marginTop: 16 }}>
      <div className="rw-card-head"><h2>Upload New Statement</h2></div>
      <div className="rw-drop" style={{ margin: '0 16px 16px' }}>
        <Icon n="file" />
        <b>Drop customer statement here</b>
        <small>CSV, XLSX or PDF · drag and drop or click</small>
        <input type="file" />
      </div>
    </div>
  </>;
}

// ─── Recon Runs ───────────────────────────────────────────────────────────────
function ReconRuns() {
  const runs = [
    { id: 'RUN-2026-10', period: 'October 2026', status: 'In progress', customers: 10, matched: 88.5, breaks: 7, owner: 'Priya Nair', started: '01-Nov-2026' },
    { id: 'RUN-2026-09', period: 'September 2026', status: 'Closed', customers: 10, matched: 94.2, breaks: 2, owner: 'Priya Nair', started: '01-Oct-2026' },
    { id: 'RUN-2026-08', period: 'August 2026', status: 'Closed', customers: 8, matched: 91.7, breaks: 0, owner: 'Arjun Mehta', started: '01-Sep-2026' },
  ];
  return <>
    <header className="rd-head"><div><h1>Recon Runs</h1><p>Monthly and ad-hoc reconciliation runs</p></div><div className="rd-head-actions"><button className="rw-btn lime"><Icon n="check" /> Start new run</button></div></header>
    <ul className="rd-steps">
      {['Start run', 'Ingest', 'Normalise', 'Match', 'Review'].map((s, i) => <li key={s} className={i < 3 ? 'done' : i === 3 ? 'cur' : ''}><span>{i + 1}</span><b>{s}</b><small>{i < 3 ? 'Complete' : i === 3 ? 'In progress' : 'Pending'}</small></li>)}
    </ul>
    <div className="rw-table-wrap">
      <table className="rw-table">
        <thead><tr><th><div className="rw-th">Run ID</div></th><th><div className="rw-th">Period</div></th><th><div className="rw-th">Status</div></th><th className="ar"><div className="rw-th">Customers</div></th><th className="ar"><div className="rw-th">Match %</div></th><th className="ar"><div className="rw-th">Open breaks</div></th><th><div className="rw-th">Owner</div></th><th><div className="rw-th">Started</div></th></tr></thead>
        <tbody>{runs.map(r => <tr key={r.id} className="click"><td><b>{r.id}</b></td><td>{r.period}</td><td><span className={`rw-pill ${r.status === 'Closed' ? 'green' : 'blue'}`}>{r.status}</span></td><td className="ar">{r.customers}</td><td className="ar">{pct(r.matched)}</td><td className="ar">{r.breaks}</td><td><span className="rd-owner"><Avatar name={r.owner} />{r.owner}</span></td><td>{r.started}</td></tr>)}</tbody>
      </table>
    </div>
    <div className="rw-card" style={{ marginTop: 16 }}>
      <div className="rw-card-head"><h2>Reconciled Transactions · October 2026</h2><span className="rw-pill green">{MATCHED.length} matched</span></div>
      <div className="rw-table-wrap">
        <table className="rw-table compact">
          <thead><tr><th><div className="rw-th">Our doc</div></th><th><div className="rw-th">Their doc</div></th><th><div className="rw-th">Date</div></th><th><div className="rw-th">Type</div></th><th className="ar"><div className="rw-th">Our amount</div></th><th className="ar"><div className="rw-th">Their amount</div></th><th className="ar"><div className="rw-th">Diff</div></th><th><div className="rw-th">Rule</div></th><th className="ar"><div className="rw-th">Confidence</div></th></tr></thead>
          <tbody>{MATCHED.map(m => <tr key={m.id}><td><code>{m.ourDoc}</code></td><td><code>{m.theirDoc}</code></td><td>{m.date}</td><td>{m.type}</td><td className="ar">{inr(m.ourAmt)}</td><td className="ar">{inr(m.theirAmt)}</td><td className={`ar ${m.diff !== 0 ? 'rw-neg' : ''}`}>{m.diff !== 0 ? inr(m.diff) : '—'}</td><td><small>{m.rule}</small></td><td className="ar"><b>{m.confidence}%</b></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </>;
}

// ─── Exception Workbench ──────────────────────────────────────────────────────
function Exceptions() {
  const [view, setView] = useState<'list' | 'board'>('board');
  const cols: { label: string; status: string; color: string }[] = [
    { label: 'Open', status: 'Open', color: 'amber' },
    { label: 'Under review', status: 'Under review', color: 'blue' },
    { label: 'Pending customer', status: 'Pending customer', color: 'violet' },
    { label: 'Resolved', status: 'Resolved', color: 'green' },
  ];
  return <>
    <header className="rd-head"><div><h1>Exception Workbench</h1><p>All open breaks across customers · filter, assign and resolve</p></div><div className="rd-head-actions"><div className="rw-seg"><button className={view === 'board' ? 'on' : ''} onClick={() => setView('board')}>Board</button><button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>List</button></div></div></header>
    <div className="rd-insights">
      <div className="rd-ins"><span className="rd-k">OPEN BREAKS</span><span className="rd-big2">{BREAKS.filter(b => b.status !== 'Resolved').length}</span><small>{short(BREAKS.filter(b => b.status !== 'Resolved').reduce((s, b) => s + b.amount, 0))} at risk</small></div>
      <div className="rd-ins"><span className="rd-k">BREAK AGING</span>
        <div className="rd-age" style={{ height: 100, marginTop: 8 }}>
          {[{ label: '0–7 d', count: 2, pct: 25 }, { label: '8–30 d', count: 4, pct: 55 }, { label: '31–60 d', count: 1, pct: 15 }, { label: '60+ d', count: 0, pct: 5 }].map(b =>
            <button key={b.label}><div className="bar"><i style={{ height: `${Math.max(8, b.pct)}%` }} /></div><b>{b.count}</b><small>{b.label}</small></button>)}
        </div>
      </div>
      <div className="rd-ins"><span className="rd-k">BY REASON CODE</span>
        <ul className="rd-hbars">
          {[['Short-pay', 2], ['Timing', 2], ['TDS', 1], ['CN mismatch', 1], ['FX', 1]].map(([r, c]) =>
            <button key={r as string}><span>{r as string}</span><b>{c as number}</b><i style={{ width: `${((c as number) / 2) * 100}%` }} /></button>)}
        </ul>
      </div>
    </div>
    {view === 'board' ? (
      <div className="rd-board">
        {cols.map(col => {
          const items = BREAKS.filter(b => b.status === col.status);
          return <div key={col.status} className={`rd-col ${col.color}`}>
            <header><b>{col.label}</b><em>{items.length}</em><small>{short(items.reduce((s, b) => s + b.amount, 0))}</small></header>
            <div className="rd-cards">
              {items.map(b => {
                const cust = CUSTOMERS.find(c => c.id === b.custId);
                return <div key={b.id} className="rd-card">
                  <div className="top"><span className={`rw-pill ${REASON_COLORS[b.reason] || ''}`}>{b.reason}</span><span className="imp">{inr(b.amount)}</span></div>
                  <p>{b.doc}</p>
                  <small>{cust?.name ?? b.custId} · {b.date} · {b.aging}d old</small>
                  <div className="bot"><span className="rd-owner"><Avatar name={b.owner} />{b.owner}</span>{b.sla > 0 && <span style={{ fontSize: 11, color: 'var(--muted)' }}>{b.sla}d left</span>}</div>
                </div>;
              })}
              {items.length === 0 && <p className="rd-drop-hint">No items</p>}
            </div>
          </div>;
        })}
      </div>
    ) : (
      <div className="rw-table-wrap">
        <table className="rw-table">
          <thead><tr><th><div className="rw-th">Break ID</div></th><th><div className="rw-th">Customer</div></th><th><div className="rw-th">Document</div></th><th><div className="rw-th">Type</div></th><th className="ar"><div className="rw-th">Amount</div></th><th><div className="rw-th">Reason</div></th><th className="ar"><div className="rw-th">Aging</div></th><th><div className="rw-th">Owner</div></th><th><div className="rw-th">Status</div></th></tr></thead>
          <tbody>{BREAKS.filter(b => b.status !== 'Resolved').map(b => { const cust = CUSTOMERS.find(c => c.id === b.custId); return <tr key={b.id}><td><b>{b.id}</b></td><td>{cust?.name ?? b.custId}</td><td><code>{b.doc}</code></td><td>{b.type}</td><td className="ar">{inr(b.amount)}</td><td><span className={`rw-pill ${REASON_COLORS[b.reason] || ''}`}>{b.reason}</span></td><td className="ar">{b.aging}d</td><td><span className="rd-owner"><Avatar name={b.owner} />{b.owner}</span></td><td><span className={`rw-pill ${STATUS_COLORS[b.status]}`}>{b.status}</span></td></tr>; })}</tbody>
        </table>
      </div>
    )}
  </>;
}

// ─── Dispute Management ───────────────────────────────────────────────────────
function DisputeScreen() {
  const cols: { label: string; state: string; color: string }[] = [
    { label: 'Open', state: 'Open', color: 'amber' },
    { label: 'Under review', state: 'Under review', color: 'blue' },
    { label: 'Pending customer', state: 'Pending customer', color: 'violet' },
    { label: 'Resolved', state: 'Resolved', color: 'green' },
  ];
  return <>
    <header className="rd-head"><div><h1>Disputes</h1><p>Pipeline kanban · convert breaks into dispute tickets, route internally and externally</p></div></header>
    <div className="rd-kpis" style={{ marginBottom: 16 }}>
      <div><span>OPEN DISPUTES</span><b>{DISPUTES.filter(d => d.state !== 'Resolved' && d.state !== 'Written off').length}</b></div>
      <div><span>VALUE AT RISK</span><b>{short(DISPUTES.filter(d => d.state !== 'Resolved').reduce((s, d) => s + d.value, 0))}</b></div>
      <div><span>AVG RESOLUTION</span><b>11 days</b></div>
      <div><span>RESOLVED THIS MONTH</span><b>{DISPUTES.filter(d => d.state === 'Resolved').length}</b></div>
    </div>
    <div className="rd-board">
      {cols.map(col => {
        const items = DISPUTES.filter(d => d.state === col.state);
        return <div key={col.state} className={`rd-col ${col.color}`}>
          <header><b>{col.label}</b><em>{items.length}</em><small>{short(items.reduce((s, d) => s + d.value, 0))}</small></header>
          <div className="rd-cards">
            {items.map(d => {
              const cust = CUSTOMERS.find(c => c.id === d.custId);
              return <div key={d.id} className="rd-card">
                <div className="top"><b>{d.id}</b><span className="imp">{inr(d.value)}</span></div>
                <p>{d.reason}</p>
                <small>{cust?.name ?? d.custId} · {d.doc}</small>
                <div className="bot"><span className="rd-owner"><Avatar name={d.owner} />{d.owner}</span>{d.sla > 0 && <span style={{ fontSize: 11, color: 'var(--muted)' }}>{d.sla}d SLA left</span>}</div>
              </div>;
            })}
            {items.length === 0 && <p className="rd-drop-hint">No disputes</p>}
          </div>
        </div>;
      })}
    </div>
  </>;
}

// ─── Cash Application ─────────────────────────────────────────────────────────
function CashApplication() {
  const total = UNAPPLIED.reduce((s, u) => s + u.amount, 0);
  return <>
    <header className="rd-head"><div><h1>Cash Application</h1><p>Unapplied receipts, suggested applications and bank statement upload</p></div></header>
    <div className="rd-kpis" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <div className="key"><span>UNAPPLIED CASH</span><b>{short(total)}</b></div>
      <div><span>UNAPPLIED RECEIPTS</span><b>{UNAPPLIED.length}</b></div>
      <div><span>UNAPPLIED CASH %</span><b>{pct(total / CUSTOMERS.reduce((s, c) => s + c.balance, 0) * 100)}</b></div>
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Unapplied Receipts</h2></div>
      <div className="rw-table-wrap">
        <table className="rw-table">
          <thead><tr><th><div className="rw-th">Reference</div></th><th><div className="rw-th">Date</div></th><th><div className="rw-th">Customer</div></th><th className="ar"><div className="rw-th">Amount</div></th><th className="ar"><div className="rw-th">Aging</div></th><th><div className="rw-th">Suggested invoices</div></th><th><div className="rw-th">Action</div></th></tr></thead>
          <tbody>{UNAPPLIED.map(u => { const cust = CUSTOMERS.find(c => c.id === u.custId); return <tr key={u.id}><td><b>{u.ref}</b></td><td>{u.date}</td><td>{cust?.name ?? u.custId}</td><td className="ar">{inr(u.amount)}</td><td className="ar">{u.aging}d</td><td>{u.suggestedInvoices.map(inv => <code key={inv} style={{ marginRight: 4 }}>{inv.split('/').slice(-2).join('/')}</code>)}</td><td><button className="rw-btn small lime">Apply</button></td></tr>; })}</tbody>
        </table>
      </div>
    </div>
  </>;
}

// ─── GL Tie-out ───────────────────────────────────────────────────────────────
function GLTieout() {
  const subLedger = CUSTOMERS.reduce((s, c) => s + c.balance, 0);
  const glControl = subLedger + 12450;
  const reconItems = [
    { item: 'Unposted journal voucher — GST reversal', amount: 8500 },
    { item: 'Suspense account — unidentified remittance', amount: 3200 },
    { item: 'FX revaluation difference (MTM)', amount: 750 },
  ];
  const totalRecon = reconItems.reduce((s, r) => s + r.amount, 0);
  return <>
    <header className="rd-head"><div><h1>GL Tie-out</h1><p>AR sub-ledger total vs GL control account · October 2026</p></div><div className="rd-head-actions"><button className="rw-btn lime" disabled><Icon n="sign" /> Sign off</button></div></header>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Sub-ledger vs GL Control</h2></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: 'var(--line)', borderRadius: 6, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{ background: 'var(--card)', padding: '16px 18px' }}><span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' as const, letterSpacing: '.12em', fontWeight: 700 }}>AR SUB-LEDGER TOTAL</span><b style={{ display: 'block', fontSize: 24, marginTop: 6 }}>{short(subLedger)}</b></div>
        <div style={{ background: 'var(--card)', padding: '16px 18px' }}><span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' as const, letterSpacing: '.12em', fontWeight: 700 }}>GL CONTROL ACCOUNT</span><b style={{ display: 'block', fontSize: 24, marginTop: 6 }}>{short(glControl)}</b></div>
        <div style={{ background: totalRecon === (glControl - subLedger) ? 'var(--green-t)' : 'var(--amber-t)', padding: '16px 18px' }}><span style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' as const, letterSpacing: '.12em', fontWeight: 700 }}>VARIANCE</span><b style={{ display: 'block', fontSize: 24, marginTop: 6, color: totalRecon === (glControl - subLedger) ? 'var(--green)' : 'var(--amber)' }}>{short(glControl - subLedger)}</b></div>
      </div>
      <h3 className="rw-h4">RECONCILING ITEMS</h3>
      <div className="rw-table-wrap">
        <table className="rw-table compact">
          <thead><tr><th><div className="rw-th">Item</div></th><th className="ar"><div className="rw-th">Amount</div></th></tr></thead>
          <tbody>{reconItems.map(r => <tr key={r.item}><td>{r.item}</td><td className="ar">{inr(r.amount)}</td></tr>)}</tbody>
          <tfoot><tr><td><b>Total reconciling items</b></td><td className="ar"><b>{inr(totalRecon)}</b></td></tr></tfoot>
        </table>
      </div>
      <p className={`rw-note ${totalRecon === (glControl - subLedger) ? 'ok' : 'warn'}`}>{totalRecon === (glControl - subLedger) ? 'Variance fully explained by reconciling items. Ready for sign-off.' : 'Variance not fully explained. Review reconciling items before sign-off.'}</p>
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Sign-off</h2></div>
      <div className="rw-sign">
        <div><span>PREPARED BY</span><span className="rd-owner"><Avatar name="Priya Nair" /> Priya Nair</span><small>AR Controller · 01-Nov-2026 16:00</small><span className="rw-pill blue">Prepared</span></div>
        <div><span>APPROVED BY</span><span className="rd-owner"><Avatar name="Arjun Mehta" /> Arjun Mehta</span><small>Finance Manager · Awaiting</small><span className="rw-pill">Pending</span></div>
      </div>
    </div>
  </>;
}

// ─── Balance Confirmations ────────────────────────────────────────────────────
function Confirmations() {
  const data = CUSTOMERS.map(c => ({
    ...c,
    sent: c.status !== 'Awaiting statement',
    confirmed: c.status === 'Signed off',
    disputed: c.status === 'Disputed',
  }));
  const coverage = data.filter(d => d.confirmed).length / data.length * 100;
  return <>
    <header className="rd-head"><div><h1>Balance Confirmations</h1><p>Year-end confirmation tracker · bulk generation and digital signature</p></div><div className="rd-head-actions"><button className="rw-btn lime"><Icon n="send" /> Send confirmations</button></div></header>
    <div className="rd-kpis" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      <div><span>TOTAL CUSTOMERS</span><b>{data.length}</b></div>
      <div><span>CONFIRMATIONS SENT</span><b>{data.filter(d => d.sent).length}</b></div>
      <div><span>CONFIRMED</span><b style={{ color: 'var(--green)' }}>{data.filter(d => d.confirmed).length}</b></div>
      <div><span>COVERAGE</span><b>{pct(coverage)}</b></div>
    </div>
    <div className="rw-table-wrap">
      <table className="rw-table">
        <thead><tr><th><div className="rw-th">Customer</div></th><th className="ar"><div className="rw-th">Balance</div></th><th><div className="rw-th">Sent</div></th><th><div className="rw-th">Response</div></th><th><div className="rw-th">Certificate</div></th></tr></thead>
        <tbody>{data.map(c => <tr key={c.id}><td><div className="rw-stack"><b>{c.name}</b><small>{c.code}</small></div></td><td className="ar">{inr(c.balance)}</td><td>{c.sent ? <span className="rw-pill green">Sent</span> : <span className="rw-pill">Not sent</span>}</td><td>{c.confirmed ? <span className="rw-pill green">Confirmed</span> : c.disputed ? <span className="rw-pill red">Disputed</span> : c.sent ? <span className="rw-pill amber">Awaiting</span> : '—'}</td><td>{c.confirmed ? <button className="rw-btn small"><Icon n="download" /> PDF</button> : '—'}</td></tr>)}</tbody>
      </table>
    </div>
  </>;
}

// ─── Reports ──────────────────────────────────────────────────────────────────
function Reports() {
  const reports = [
    { name: 'Month-end Recon Pack', desc: 'Summary + break list + GL tie-out + sign-off', formats: ['PDF', 'XLSX'] },
    { name: 'Balance Confirmation Letters', desc: 'Bulk-generated for year-end', formats: ['PDF'] },
    { name: 'Audit Trail', desc: 'Filterable event log with user, timestamp, before/after', formats: ['CSV'] },
    { name: 'KPI Export', desc: 'DSO, match rate, break aging, dispute aging', formats: ['CSV', 'XLSX'] },
    { name: 'Unapplied Cash Register', desc: 'All unapplied receipts with aging and suggested applications', formats: ['CSV'] },
    { name: 'Reconciliation Statement', desc: 'Per-customer statement with matched lines and open breaks', formats: ['PDF', 'XLSX'] },
  ];
  return <>
    <header className="rd-head"><div><h1>Reports & Export</h1><p>Period-end recon pack, balance confirmations and audit trail</p></div></header>
    <div className="rd-vcards">{reports.map(r => <div key={r.name} className="rd-vcard"><header><div><b>{r.name}</b><small>{r.desc}</small></div></header><footer>{r.formats.map(f => <button key={f} className="rw-btn small"><Icon n="download" /> {f}</button>)}</footer></div>)}</div>
  </>;
}

// ─── Audit Trail (BRD Section 18) ─────────────────────────────────────────────
function AuditTrail() {
  const [filter, setFilter] = useState<string>('all');
  const eventTypes = ['all', ...Array.from(new Set(AUDIT_EVENTS.map(e => e.event.split('.')[0])))];
  const filtered = filter === 'all' ? AUDIT_EVENTS : AUDIT_EVENTS.filter(e => e.event.startsWith(filter));
  const dotColors: Record<string, string> = { ledger: 'var(--blue)', dispute: 'var(--red)', recon: 'var(--green)', statement: 'var(--green)', magic_link: 'var(--violet)' };

  return <>
    <header className="rd-head"><div><h1>Audit Trail</h1><p>Immutable event log · every ledger, recon and approval action</p></div></header>
    <div className="rw-table-tools">
      <div className="rw-seg">
        {eventTypes.map(t => <button key={t} className={filter === t ? 'on' : ''} onClick={() => setFilter(t)}>{t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
      </div>
    </div>
    <div className="rw-card">
      <div style={{ padding: '0 16px 16px' }}>
        {filtered.map(e => {
          const prefix = e.event.split('.')[0];
          return <div key={e.id} className="ar-audit-row">
            <div className="ar-audit-ts">{e.ts}</div>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColors[prefix] || 'var(--muted)', marginTop: 5, flexShrink: 0 }} />
            <div className="ar-audit-actor">{e.actor}<br /><small style={{ color: 'var(--muted)', fontWeight: 400 }}>{e.role}</small></div>
            <div className="ar-audit-event">
              <b>{e.customer}</b> · <code style={{ fontSize: 11 }}>{e.event}</code>
              <div style={{ color: 'var(--soft)', marginTop: 2 }}>{e.detail}</div>
            </div>
          </div>;
        })}
      </div>
    </div>
  </>;
}

// ─── Settings (enhanced with SLA config, BRD Section 15) ──────────────────────
function Settings() {
  return <>
    <header className="rd-head"><div><h1>Settings</h1><p>Matching rules, SLA targets, reason codes, integrations and portal branding</p></div></header>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Matching Tolerance</h2></div>
      <div className="rw-setting"><span><b>Amount tolerance (default)</b><small>Applied when no customer-specific rule exists</small></span><span>± ₹ <input type="text" defaultValue="500" style={{ width: 80 }} /></span></div>
      <div className="rw-setting"><span><b>Date window</b><small>How many days apart two entries can be and still match</small></span><span>± <input type="text" defaultValue="7" style={{ width: 60 }} /> days</span></div>
      <div className="rw-setting"><span><b>Auto-accept threshold</b><small>Matches at or above this confidence level are accepted without review</small></span><span><input type="text" defaultValue="85" style={{ width: 60 }} /> %</span></div>
      <div className="rw-setting"><span><b>TDS tolerance band</b><small>Accept TDS deductions within this percentage of the invoice</small></span><span>± <input type="text" defaultValue="2" style={{ width: 60 }} /> %</span></div>
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>SLA Configuration</h2></div>
      <div className="rw-setting"><span><b>Statement collection</b><small>Days after period-end to receive customer statement</small></span><span><input type="text" defaultValue="10" style={{ width: 60 }} /> days</span></div>
      <div className="rw-setting"><span><b>AI standardisation</b><small>Max hours for Haiku to standardise uploaded ledger</small></span><span><input type="text" defaultValue="4" style={{ width: 60 }} /> hours</span></div>
      <div className="rw-setting"><span><b>Preparer review</b><small>Days for Preparer to review and submit PR version</small></span><span><input type="text" defaultValue="3" style={{ width: 60 }} /> days</span></div>
      <div className="rw-setting"><span><b>Approver sign-off</b><small>Days for Approver to review and sign off on reconciliation</small></span><span><input type="text" defaultValue="2" style={{ width: 60 }} /> days</span></div>
      <div className="rw-setting"><span><b>Magic link TTL</b><small>How long customer portal magic links remain valid</small></span><span><input type="text" defaultValue="14" style={{ width: 60 }} /> days</span></div>
      <div className="rw-setting"><span><b>Dispute resolution target</b><small>Days to resolve a dispute from when it was raised</small></span><span><input type="text" defaultValue="15" style={{ width: 60 }} /> days</span></div>
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Reason Codes</h2></div>
      {['Short-pay', 'TDS', 'Timing', 'Missing invoice', 'Missing receipt', 'FX', 'Bank charge', 'Credit-note mismatch'].map(r => <div className="rw-setting" key={r}><span><b>{r}</b></span><span><span className={`rw-pill ${REASON_COLORS[r] || ''}`}>{r}</span></span></div>)}
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Roles & Access</h2></div>
      <div className="rw-setting"><span><b>Preparer</b><small>Upload, review and edit ledger; create PR version; cannot approve own work</small></span><span><span className="rw-pill blue">V. Rao, S. Desai</span></span></div>
      <div className="rw-setting"><span><b>Approver 1</b><small>Review and approve PR; sign off reconciliation statement</small></span><span><span className="rw-pill green">Priya Nair</span></span></div>
      <div className="rw-setting"><span><b>Approver 2</b><small>Final sign-off; can override Approver 1 decisions</small></span><span><span className="rw-pill green">Arjun Mehta</span></span></div>
    </div>
    <div className="rw-card">
      <div className="rw-card-head"><h2>Integrations</h2></div>
      {['Tally', 'Zoho Books', 'QuickBooks', 'SAP B1', 'Excel import'].map(erp => <div className="rw-setting" key={erp}><span><b>{erp}</b><small>ERP connector</small></span><span><span className="rw-pill">Not connected</span></span></div>)}
    </div>
  </>;
}

// ─── Customer Portal (magic link preview) ─────────────────────────────────────
function CustomerPortal() {
  return <>
    <header className="rd-head"><div><h1>Customer Portal Preview</h1><p>What the customer sees when they open the magic link</p></div></header>
    <div className="rw-card" style={{ maxWidth: 800, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', padding: '20px 0 10px' }}>
        <span className="rw-mark" style={{ width: 44, height: 44, fontSize: 15, display: 'inline-grid' }}>NXT</span>
        <h2 style={{ margin: '12px 0 4px' }}>Meridian Consumer Products</h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>shared your account statement — upload yours to confirm</p>
      </div>
      <div className="rw-drop" style={{ margin: '16px 0' }}>
        <Icon n="file" />
        <b>Upload your statement</b>
        <small>CSV, XLSX or PDF · drag and drop or click</small>
        <input type="file" />
      </div>
      <div className="rw-note ok">Once uploaded, you will see a side-by-side comparison: matched lines, breaks to review, and the option to confirm or dispute each line.</div>
      <h3 className="rw-h4">AFTER UPLOAD — WHAT YOU WILL SEE</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: 'var(--line)', borderRadius: 6, overflow: 'hidden', margin: '10px 0 16px' }}>
        <div style={{ background: 'var(--green-t)', padding: 14, textAlign: 'center' }}><b style={{ fontSize: 20, color: 'var(--green)' }}>24</b><br /><small>Matched</small></div>
        <div style={{ background: 'var(--amber-t)', padding: 14, textAlign: 'center' }}><b style={{ fontSize: 20, color: 'var(--amber)' }}>3</b><br /><small>Your review</small></div>
        <div style={{ background: 'var(--red-t)', padding: 14, textAlign: 'center' }}><b style={{ fontSize: 20, color: 'var(--red)' }}>1</b><br /><small>Seller review</small></div>
      </div>
      <h3 className="rw-h4">PER-LINE ACTIONS</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <button className="rw-btn lime">Confirm balance</button>
        <button className="rw-btn">Raise dispute</button>
        <button className="rw-btn"><Icon n="download" /> Download signed PDF</button>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center', marginTop: 10 }}>No login required · create a free account to track all your sellers</p>
    </div>
  </>;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function ARReconApp() {
  const [screen, setScreen] = useState<Screen>('dash');
  const [userId, setUserId] = useState('u1');
  const user = USERS.find(u => u.id === userId)!;
  const go = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); };

  return <section className="rw rx" id="buyer-reconciliation-lab">
    <style dangerouslySetInnerHTML={{ __html: AR_CSS }} />
    <div className="rx-top">
      <div className="rx-bar">
        <a className="rd-brand" href="#products" title="NXT Foundry products"><span className="rw-mark">NXT</span><div><b>Customer AR Reconciliation</b><small>{SELLER.name} · seller workspace</small></div></a>
        <div className="rd-actions">
          {screen !== 'portal' && <button className="rd-act" onClick={() => go('portal')}><Icon n="link" /> Customer portal</button>}
          <label className="rx-user"><Avatar name={user.name} /><select value={userId} onChange={e => setUserId(e.target.value)} aria-label="Signed in as">{USERS.map(u => <option key={u.id} value={u.id}>{u.name} · {u.title}</option>)}</select></label>
        </div>
      </div>
      <nav className="rx-nav" aria-label="Screens">
        {NAV_GROUPS.map((g, gi) => (
          <React.Fragment key={gi}>
            {g.label && <><span className="rx-nav-sep" /><span className="rx-nav-label">{g.label}</span></>}
            {g.items.map(n => {
              const on = screen === n.screen;
              const badge = n.badge?.();
              return <a key={n.id} href="#" className={on ? 'on' : ''} aria-current={on ? 'page' : undefined} onClick={e => { e.preventDefault(); go(n.screen); }}>
                <Icon n={n.icon} />{n.label}
                {badge != null && badge > 0 && <em className={n.id === 'exceptions' ? 'warn' : ''}>{badge}</em>}
              </a>;
            })}
          </React.Fragment>
        ))}
      </nav>
    </div>

    <p className="rw-banner">Illustrative NXT Foundry demo · synthetic data, in-memory only. The seller, customers, people and every figure are fictional; the user switcher stands in for sign-in and permissions.</p>

    <div className="rw-main">
      {screen === 'dash' && <Dashboard go={go} />}
      {screen === 'ledger' && <LedgerUpload go={go} />}
      {screen === 'recon' && <ReconRuns />}
      {screen === 'exceptions' && <Exceptions />}
      {screen === 'disputes' && <DisputeScreen />}
      {screen === 'cash' && <CashApplication />}
      {screen === 'tieout' && <GLTieout />}
      {screen === 'confirmations' && <Confirmations />}
      {screen === 'reports' && <Reports />}
      {screen === 'audit' && <AuditTrail />}
      {screen === 'settings' && <Settings />}
      {screen === 'portal' && <CustomerPortal />}
    </div>
  </section>;
}
