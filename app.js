// =========================================================
// Taxfyle — CPA Pro SLA Drift Monitor & Escalation Copilot
// =========================================================

const ENGAGEMENTS = [
  {
    id: 'TXF-4091',
    client: 'Your Party Leaders LLC',
    partner: 'Collective.com',
    assignedPro: 'CPA-812 (FL)',
    backupPro: 'CPA-204 · Elena Vance, CPA',
    hoursSilent: 336,
    docRatio: 85,
    daysToDeadline: 5,
    formType: 'Form 1120-S',
    missingForms: ['Officer Compensation Schedule'],
    ghostingScore: 96,
    tier: 'Critical Drift',
    evidenceNote: 'Sep 22, 2026 Trustpilot pattern: Collective.com-routed client reported assigned Pro disappeared for weeks as tax deadline approached.'
  },
  {
    id: 'TXF-4118',
    client: 'Meridian Wealth Client #84',
    partner: 'RIA Wealth Partner',
    assignedPro: 'CPA-609 (NY)',
    backupPro: 'CPA-337 · Priya Nair, CPA',
    hoursSilent: 168,
    docRatio: 92,
    daysToDeadline: 7,
    formType: 'Form 1040 + K-1',
    missingForms: ['Final State Nexus Signature'],
    ghostingScore: 91,
    tier: 'Critical Drift',
    evidenceNote: 'Dec 2026 (6 days ago) Trustpilot signal: dissatisfaction from a financial-advisor-referred client endangered RIA partner trust.'
  },
  {
    id: 'TXF-4055',
    client: 'Adam D Parks',
    partner: 'Direct B2C/SMB',
    assignedPro: 'CPA-471 (TX)',
    backupPro: 'CPA-519 · Marcus Reid, EA',
    hoursSilent: 312,
    docRatio: 78,
    daysToDeadline: 9,
    formType: 'Form 1040 + Sch C',
    missingForms: ['1099-NEC Summary Verification'],
    ghostingScore: 89,
    tier: 'Critical Drift',
    evidenceNote: 'Oct 7, 2026 Trustpilot signal: outsourced tax pros unresponsive and disappeared for weeks without replying.'
  },
  {
    id: 'TXF-4132',
    client: 'Harborview Capital Advisors #12',
    partner: 'RIA Wealth Partner',
    assignedPro: 'CPA-290 (CA)',
    backupPro: 'CPA-337 · Priya Nair, CPA',
    hoursSilent: 120,
    docRatio: 88,
    daysToDeadline: 6,
    formType: 'Form 1065 Multi-State',
    missingForms: ['CA K-1 Basis Worksheet'],
    ghostingScore: 85,
    tier: 'Critical Drift',
    evidenceNote: 'RIA partner escalation threshold triggered (>96h Pro silence within 10 days of filing cutoff).'
  },
  {
    id: 'TXF-4149',
    client: 'Beacon Studio Collective',
    partner: 'Collective.com',
    assignedPro: 'CPA-733 (IL)',
    backupPro: 'CPA-204 · Elena Vance, CPA',
    hoursSilent: 74,
    docRatio: 65,
    daysToDeadline: 14,
    formType: 'Form 1120-S',
    missingForms: ['Q4 Payroll 941', 'Bank Reconciliation'],
    ghostingScore: 71,
    tier: 'Watchlist',
    evidenceNote: 'Pro silent 74h; missing client payroll forms flagged for automated client nudge + Pro SLA check.'
  },
  {
    id: 'TXF-4160',
    client: 'Coral Gables Dental PLLC',
    partner: 'Direct B2C/SMB',
    assignedPro: 'CPA-518 (FL)',
    backupPro: 'CPA-519 · Marcus Reid, EA',
    hoursSilent: 62,
    docRatio: 70,
    daysToDeadline: 18,
    formType: 'Form 1120-S',
    missingForms: ['Equipment Depreciation List'],
    ghostingScore: 63,
    tier: 'Watchlist',
    evidenceNote: 'Watchlist engagement: 24h reminder dispatched to assigned Pro; backup Pro pre-staged.'
  },
  {
    id: 'TXF-4174',
    client: 'Summit Ridge Family Office #03',
    partner: 'RIA Wealth Partner',
    assignedPro: 'CPA-112 (MA)',
    backupPro: 'CPA-337 · Priya Nair, CPA',
    hoursSilent: 54,
    docRatio: 80,
    daysToDeadline: 20,
    formType: 'Form 1041 Trust',
    missingForms: ['Trust Distribution Schedule'],
    ghostingScore: 61,
    tier: 'Watchlist',
    evidenceNote: 'RIA SLA Watchlist: Pro reply lag crossing 48h mark; advisor digest notified.'
  },
  {
    id: 'TXF-4188',
    client: 'Northside Logistics LLC',
    partner: 'Collective.com',
    assignedPro: 'CPA-204 (NY)',
    backupPro: 'CPA-519 · Marcus Reid, EA',
    hoursSilent: 14,
    docRatio: 95,
    daysToDeadline: 24,
    formType: 'Form 1120-S',
    missingForms: ['None — In Final Review'],
    ghostingScore: 22,
    tier: 'Healthy',
    evidenceNote: 'Active Pro communication within 14h; e-file authorization pending.'
  },
  {
    id: 'TXF-4195',
    client: 'Vanguard Advisory Client #29',
    partner: 'RIA Wealth Partner',
    assignedPro: 'CPA-337 (TX)',
    backupPro: 'CPA-204 · Elena Vance, CPA',
    hoursSilent: 9,
    docRatio: 100,
    daysToDeadline: 28,
    formType: 'Form 1040 + Sch D',
    missingForms: ['None — Draft Delivered'],
    ghostingScore: 14,
    tier: 'Healthy',
    evidenceNote: 'Healthy RIA cadence; draft uploaded for advisor review ahead of schedule.'
  }
];

const SCENARIOS = {
  collective: {
    engId: 'TXF-4091',
    client: 'Your Party Leaders LLC',
    partner: 'Collective.com',
    pro: 'CPA-812 (FL)',
    hours: 336,
    deadline: 5,
    docRatio: 85,
    backup: 'CPA-204 · Elena Vance, CPA (1120-S / RIA Certified)',
    missing: 'Form 1120-S & Q3 P&L uploaded 14 days ago; client asked 3 follow-ups with zero Pro response. Missing final officer compensation schedule.'
  },
  ria: {
    engId: 'TXF-4118',
    client: 'Meridian Wealth Client #84',
    partner: 'RIA Wealth Partner',
    pro: 'CPA-609 (NY)',
    hours: 168,
    deadline: 7,
    docRatio: 92,
    backup: 'CPA-337 · Priya Nair, CPA (Wealth & Advisory Desk)',
    missing: 'All brokerage 1099-Bs & K-1s uploaded. Advisor escalated after 7 days of Pro silence ahead of quarterly wealth review.'
  },
  adam: {
    engId: 'TXF-4055',
    client: 'Adam D Parks',
    partner: 'Direct B2C/SMB',
    pro: 'CPA-471 (TX)',
    hours: 312,
    deadline: 9,
    docRatio: 78,
    backup: 'CPA-519 · Marcus Reid, EA (Multi-State K-1 / 1040)',
    missing: '1040 + Schedule C receipts uploaded. Outsourced Pro non-responsive for 13 days; missing final 1099-NEC reconciliation.'
  },
  k1: {
    engId: 'TXF-4132',
    client: 'Harborview Capital Advisors #12',
    partner: 'RIA Wealth Partner',
    pro: 'CPA-290 (CA)',
    hours: 120,
    deadline: 6,
    docRatio: 88,
    backup: 'CPA-337 · Priya Nair, CPA (Wealth & Advisory Desk)',
    missing: 'Multi-state 1065 partnership return stalled 5 days on CA K-1 basis worksheet without Pro response.'
  }
};

const AUDIT_LOG = [
  {
    engagement: 'TXF-4091',
    clientPartner: 'Your Party Leaders (Collective)',
    score: '96 / 100',
    backupPro: 'CPA-204 · Elena Vance',
    detectionTime: '38 hrs',
    status: 'Dossier Ready'
  },
  {
    engagement: 'TXF-4118',
    clientPartner: 'Meridian Wealth #84 (RIA)',
    score: '91 / 100',
    backupPro: 'CPA-337 · Priya Nair',
    detectionTime: '41 hrs',
    status: 'Advisor Alerted'
  },
  {
    engagement: 'TXF-4055',
    clientPartner: 'Adam D Parks (Direct)',
    score: '89 / 100',
    backupPro: 'CPA-519 · Marcus Reid',
    detectionTime: '44 hrs',
    status: 'Reassigned'
  },
  {
    engagement: 'TXF-4132',
    clientPartner: 'Harborview Capital #12 (RIA)',
    score: '85 / 100',
    backupPro: 'CPA-337 · Priya Nair',
    detectionTime: '36 hrs',
    status: 'In Review'
  }
];

let selectedEngagementId = ENGAGEMENTS[0].id;

// =========================================================
// NAVIGATION
// =========================================================
function switchTab(tabKey) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));

  const target = document.getElementById(`tab-${tabKey}`);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-tab="${tabKey}"]`);
  if (navBtn) navBtn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.goto));
});

document.querySelector('.brand')?.addEventListener('click', (e) => {
  e.preventDefault();
  switchTab('overview');
});

// =========================================================
// GHOSTING SCORE ENGINE & DASHBOARD
// =========================================================
function computeGhostingScore(hoursSilent, docRatio, daysToDeadline, partner) {
  const silencePts = Math.min(45, Math.round((hoursSilent / 168) * 45));
  const deadlinePts = daysToDeadline <= 7 ? 30 : daysToDeadline <= 14 ? 22 : daysToDeadline <= 21 ? 14 : 6;
  const partnerPts = partner === 'RIA Wealth Partner' ? 15 : partner === 'Collective.com' ? 13 : 8;
  const docPts = docRatio >= 80 ? 10 : Math.round((docRatio / 100) * 10);
  return Math.min(100, silencePts + deadlinePts + partnerPts + docPts);
}

function getTierTagClass(tier) {
  if (tier === 'Critical Drift') return 'tag-red';
  if (tier === 'Watchlist') return 'tag-amber';
  return 'tag-green';
}

function getScoreBarColor(score) {
  if (score >= 80) return '#dc2626';
  if (score >= 55) return '#d97706';
  return '#059669';
}

function getFilteredEngagements() {
  const partner = document.getElementById('filter-partner').value;
  const tier = document.getElementById('filter-tier').value;
  const q = document.getElementById('filter-search').value.trim().toLowerCase();

  return ENGAGEMENTS.filter((e) => {
    const matchPartner = partner === 'ALL' || e.partner === partner;
    const matchTier = tier === 'ALL' || e.tier === tier;
    const matchQuery =
      !q ||
      e.id.toLowerCase().includes(q) ||
      e.client.toLowerCase().includes(q) ||
      e.assignedPro.toLowerCase().includes(q) ||
      e.partner.toLowerCase().includes(q);
    return matchPartner && matchTier && matchQuery;
  });
}

function renderDashboard() {
  const filtered = getFilteredEngagements();
  const total = filtered.length;
  const critCount = filtered.filter((e) => e.ghostingScore >= 80).length;
  const riaRisk = filtered.filter(
    (e) => (e.partner === 'RIA Wealth Partner' || e.partner === 'Collective.com') && e.ghostingScore >= 55
  ).length;
  const meanHours = total ? Math.round(filtered.reduce((acc, e) => acc + e.hoursSilent, 0) / total) : 0;

  document.getElementById('kpi-total').textContent = total;
  document.getElementById('kpi-critical').textContent = critCount;
  document.getElementById('kpi-ria').textContent = riaRisk;
  document.getElementById('kpi-hours').textContent = `${meanHours}h`;

  document.getElementById('p1-counter').textContent = `${critCount} Critical`;
  document.getElementById('table-count-badge').textContent = `Showing ${total} engagements`;

  renderChannelBars(filtered);
  renderAlerts(filtered);
  renderEngagementsTable(filtered);
}

function renderChannelBars(list) {
  const groups = [
    {
      label: 'RIA Wealth Partner At-Risk (Score >= 55)',
      items: list.filter((e) => e.partner === 'RIA Wealth Partner'),
      cls: 'fill-red'
    },
    {
      label: 'Collective.com Partner At-Risk (Score >= 55)',
      items: list.filter((e) => e.partner === 'Collective.com'),
      cls: 'fill-indigo'
    },
    {
      label: 'Direct B2C / SMB At-Risk (Score >= 55)',
      items: list.filter((e) => e.partner === 'Direct B2C/SMB'),
      cls: 'fill-amber'
    },
    {
      label: 'IRS Deadline <= 10 Days Exposure',
      items: list,
      customAtRisk: list.filter((e) => e.daysToDeadline <= 10).length,
      cls: 'fill-blue'
    }
  ];

  document.getElementById('channel-bars').innerHTML = groups
    .map((g) => {
      const denom = g.items.length || 1;
      const atRisk = g.customAtRisk !== undefined ? g.customAtRisk : g.items.filter((x) => x.ghostingScore >= 55).length;
      const pct = g.items.length ? Math.round((atRisk / denom) * 100) : 0;
      return `
        <div>
          <div class="bar-meta">
            <span>${g.label}</span>
            <span>${atRisk} / ${g.items.length} (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${g.cls}" style="width: ${pct}%"></div>
          </div>
        </div>`;
    })
    .join('');
}

function renderAlerts(list) {
  const alertsEl = document.getElementById('live-alerts');
  const critical = list.filter((e) => e.ghostingScore >= 80);

  if (!critical.length) {
    alertsEl.innerHTML = '<p class="small-muted">No Critical Drift engagements match the active filter.</p>';
    return;
  }

  alertsEl.innerHTML = critical
    .map(
      (e) => `
      <div class="alert-item">
        <div>
          <strong>${e.id} · ${e.client} (${e.partner})</strong>
          <p>${e.assignedPro} silent ${e.hoursSilent}h — ${e.daysToDeadline}d to deadline (Score ${e.ghostingScore}/100)</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="inspectEngagement('${e.id}')">Inspect</button>
      </div>`
    )
    .join('');
}

function renderEngagementsTable(list) {
  const tbody = document.getElementById('engagements-tbody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="8">No engagements match the active filter.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((e) => {
      const sel = e.id === selectedEngagementId ? 'selected-row' : '';
      const barCol = getScoreBarColor(e.ghostingScore);
      return `
        <tr class="${sel}" data-eng-id="${e.id}">
          <td data-label="Engagement ID"><strong>${e.id}</strong></td>
          <td data-label="Client & Partner"><strong>${e.client}</strong><br><span class="small-muted">${e.partner} · ${e.formType}</span></td>
          <td data-label="Assigned Pro">${e.assignedPro}</td>
          <td data-label="Hours Silent"><strong>${e.hoursSilent}h</strong></td>
          <td data-label="Docs Complete">${e.docRatio}%</td>
          <td data-label="IRS Deadline">${e.daysToDeadline}d left</td>
          <td data-label="Ghosting Score">
            <div class="score-bar-wrap">
              <div class="score-bar-track">
                <div class="score-bar-fill" style="width:${e.ghostingScore}%; background:${barCol};"></div>
              </div>
              <strong>${e.ghostingScore}</strong>
            </div>
          </td>
          <td data-label="Status"><span class="status-tag ${getTierTagClass(e.tier)}">${e.tier}</span></td>
        </tr>`;
    })
    .join('');

  tbody.querySelectorAll('tr[data-eng-id]').forEach((row) => {
    row.addEventListener('click', () => inspectEngagement(row.dataset.engId));
  });
}

window.inspectEngagement = function inspectEngagement(engId) {
  selectedEngagementId = engId;
  const e = ENGAGEMENTS.find((item) => item.id === engId);
  if (!e) return;

  renderEngagementsTable(getFilteredEngagements());
  const panel = document.getElementById('engagement-detail-panel');
  panel.classList.remove('hidden');

  document.getElementById('detail-title').textContent = `${e.id} — ${e.client} (${e.partner})`;
  document.getElementById('detail-grid').innerHTML = `
    <div class="detail-item"><span>Ghosting Risk Score</span><strong>${e.ghostingScore} / 100 (${e.tier})</strong></div>
    <div class="detail-item"><span>Pro Silence &amp; Deadline</span><strong>${e.hoursSilent}h silent · ${e.daysToDeadline}d left</strong></div>
    <div class="detail-item"><span>Missing Forms</span><strong>${e.missingForms.join(', ')}</strong></div>
    <div class="detail-item"><span>Matched Backup Pro</span><strong>${e.backupPro}</strong></div>
  `;
  document.getElementById('detail-evidence').textContent = e.evidenceNote;

  document.getElementById('btn-open-copilot').onclick = () => {
    loadEngagementIntoCopilot(e);
    switchTab('copilot');
  };

  document.getElementById('btn-trigger-reassign').onclick = () => {
    openReassignModal(e);
  };
};

document.getElementById('btn-close-detail').addEventListener('click', () => {
  document.getElementById('engagement-detail-panel').classList.add('hidden');
});

['filter-partner', 'filter-tier'].forEach((id) => {
  document.getElementById(id).addEventListener('change', renderDashboard);
});
document.getElementById('filter-search').addEventListener('input', renderDashboard);
document.getElementById('btn-reset-filters').addEventListener('click', () => {
  document.getElementById('filter-partner').value = 'ALL';
  document.getElementById('filter-tier').value = 'ALL';
  document.getElementById('filter-search').value = '';
  renderDashboard();
});

// =========================================================
// HANDOFF DOSSIER COPILOT (TAB 4)
// =========================================================
function loadEngagementIntoCopilot(e) {
  document.getElementById('cp-eng-id').value = e.id;
  document.getElementById('cp-client').value = e.client;
  document.getElementById('cp-partner').value = e.partner;
  document.getElementById('cp-pro').value = e.assignedPro;
  document.getElementById('cp-hours').value = e.hoursSilent;
  document.getElementById('cp-deadline').value = e.daysToDeadline;
  document.getElementById('cp-doc-ratio').value = e.docRatio;
  document.getElementById('cp-missing').value = `${e.formType} — Docs ${e.docRatio}% complete. Missing: ${e.missingForms.join(', ')}. ${e.evidenceNote}`;
  generateCopilotOutput(false);
}

document.querySelectorAll('#scenario-chips .chip-btn').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#scenario-chips .chip-btn').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const sc = SCENARIOS[chip.dataset.scenario];
    if (!sc) return;

    document.getElementById('cp-eng-id').value = sc.engId;
    document.getElementById('cp-client').value = sc.client;
    document.getElementById('cp-partner').value = sc.partner;
    document.getElementById('cp-pro').value = sc.pro;
    document.getElementById('cp-hours').value = sc.hours;
    document.getElementById('cp-deadline').value = sc.deadline;
    document.getElementById('cp-doc-ratio').value = sc.docRatio;
    document.getElementById('cp-backup').value = sc.backup;
    document.getElementById('cp-missing').value = sc.missing;
    generateCopilotOutput(false);
  });
});

document.getElementById('copilot-form').addEventListener('submit', (e) => {
  e.preventDefault();
  generateCopilotOutput(true);
});

function generateCopilotOutput(appendLog) {
  const engId = document.getElementById('cp-eng-id').value.trim();
  const client = document.getElementById('cp-client').value.trim();
  const partner = document.getElementById('cp-partner').value;
  const oldPro = document.getElementById('cp-pro').value.trim();
  const hours = parseInt(document.getElementById('cp-hours').value, 10) || 0;
  const deadline = parseInt(document.getElementById('cp-deadline').value, 10) || 1;
  const docRatio = parseInt(document.getElementById('cp-doc-ratio').value, 10) || 0;
  const backup = document.getElementById('cp-backup').value;
  const missing = document.getElementById('cp-missing').value.trim();

  const score = computeGhostingScore(hours, docRatio, deadline, partner);
  const badge = document.getElementById('cp-score-badge');
  badge.textContent = `GHOSTING SCORE: ${score}/100`;
  badge.className = `status-tag ${score >= 80 ? 'tag-red' : score >= 55 ? 'tag-amber' : 'tag-green'}`;

  const verdict = score >= 80 ? 'Immediate Backup-Pro Reassignment' : score >= 55 ? '24h Pro Nudge + Pre-Stage Backup' : 'Healthy — Monitor SLA';
  document.getElementById('out-verdict').textContent = verdict;
  document.getElementById('out-backup-pro').textContent = backup.split('(')[0].trim();

  const payload = {
    engagement_id: engId,
    client_entity: client,
    partner_channel: partner,
    ghosting_risk_score: score,
    sla_status: score >= 80 ? 'CRITICAL_DRIFT' : score >= 55 ? 'WATCHLIST' : 'HEALTHY',
    previous_pro_id: oldPro,
    hours_since_last_pro_reply: hours,
    days_to_irs_deadline: deadline,
    document_completion_pct: docRatio,
    assigned_backup_pro: backup,
    context_summary: missing,
    required_next_action: score >= 80
      ? 'Accept handoff within 4h, confirm missing schedules, and file prior to deadline.'
      : 'Send 24h SLA reminder to active Pro and verify client missing-doc upload.'
  };

  document.getElementById('out-json-body').textContent = JSON.stringify(payload, null, 2);

  const partnerUpdate = `Subject: Proactive Taxfyle SLA Update — ${client} (${engId}) Reassigned for On-Time Filing

Hello ${partner === 'RIA Wealth Partner' ? 'Advisory Partner Team' : partner === 'Collective.com' ? 'Collective Partner Ops' : client},

Our automated SLA Drift Monitor flagged that engagement ${engId} (${client}) had exceeded our internal Pro response threshold (${hours} hours since last CPA update with ${deadline} days remaining to deadline).

To protect your client's filing timeline, we have proactively reassigned ${engId} to ${backup.split('(')[0].trim()} along with a complete summary of uploaded documents (${docRatio}% complete) and open items (${missing}).

Your backup Pro is reviewing the file now and will confirm next steps within 4 business hours. No action is needed from your team unless you would like to add notes.

Best regards,
Taxfyle Partner SLA & Escalation Desk`;

  document.getElementById('out-alert-body').textContent = partnerUpdate;

  if (appendLog) {
    AUDIT_LOG.unshift({
      engagement: engId,
      clientPartner: `${client} (${partner.split(' ')[0]})`,
      score: `${score} / 100`,
      backupPro: backup.split('(')[0].trim(),
      detectionTime: '< 48 hrs',
      status: score >= 80 ? 'Reassigned' : 'Watchlist Alert'
    });
    renderAuditLog();
  }
}

function renderAuditLog() {
  document.getElementById('audit-count-label').textContent = `${AUDIT_LOG.length} logged handoffs`;
  document.getElementById('audit-tbody').innerHTML = AUDIT_LOG.map(
    (item) => `
      <tr>
        <td data-label="Engagement"><strong>${item.engagement}</strong></td>
        <td data-label="Client & Partner">${item.clientPartner}</td>
        <td data-label="Ghosting Score"><strong>${item.score}</strong></td>
        <td data-label="Backup Pro">${item.backupPro}</td>
        <td data-label="Detection Time">${item.detectionTime}</td>
        <td data-label="Status"><span class="status-tag tag-blue">${item.status}</span></td>
      </tr>`
  ).join('');
}

function bindCopy(btnId, sourceId, label) {
  document.getElementById(btnId).addEventListener('click', () => {
    const text = document.getElementById(sourceId).textContent;
    navigator.clipboard?.writeText(text);
    const btn = document.getElementById(btnId);
    const orig = btn.textContent;
    btn.textContent = `Copied ${label}!`;
    setTimeout(() => (btn.textContent = orig), 1600);
  });
}
bindCopy('btn-copy-json', 'out-json-body', 'JSON');
bindCopy('btn-copy-alert', 'out-alert-body', 'Update');

// =========================================================
// REASSIGN MODAL
// =========================================================
function openReassignModal(e) {
  const modal = document.getElementById('reassign-modal');
  document.getElementById('modal-body-content').innerHTML = `
    <p><strong>${e.id}</strong> (${e.client} · ${e.partner}) has been escalated from <strong>${e.assignedPro}</strong> to <strong>${e.backupPro}</strong>.</p>
    <ul>
      <li><strong>Ghosting Risk Score:</strong> ${e.ghostingScore} / 100 (${e.tier})</li>
      <li><strong>Missing Forms Attached:</strong> ${e.missingForms.join(', ')}</li>
      <li><strong>Deadline Runway:</strong> ${e.daysToDeadline} days remaining</li>
    </ul>
    <p class="small-muted">Proactive advisor status alert and backup-Pro JSON handoff brief dispatched.</p>
  `;
  modal.classList.remove('hidden');
}

document.getElementById('btn-close-modal').addEventListener('click', () => {
  document.getElementById('reassign-modal').classList.add('hidden');
});

document.getElementById('reassign-modal').addEventListener('click', (e) => {
  if (e.target.id === 'reassign-modal') {
    e.target.classList.add('hidden');
  }
});

// Initialize
renderDashboard();
renderAuditLog();
generateCopilotOutput(false);
