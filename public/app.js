const demoData = {
  mode: "demo",
  summary: { vehicles: 1284, owners: 936, violations: 4821, challans: 3760, paid: 2914, unpaid: 846, revenue: 1842600, appeals: 42 },
  trends: [58, 72, 64, 86, 78, 92, 104, 98, 112, 127, 119, 136],
  trendLabels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  commonViolations: [
    { label: "Speeding", count: 1420, share: 32 }, { label: "Signal jumping", count: 976, share: 22 }, { label: "No helmet", count: 734, share: 17 }, { label: "Wrong parking", count: 621, share: 14 }, { label: "Other", count: 1070, share: 15 }
  ],
  activity: [
    { title: "Challan CH-2026-8491 paid", meta: "UPI payment · 4 min ago", tone: "success" },
    { title: "Appeal AP-0042 needs review", meta: "Rajiv Chowk · 18 min ago", tone: "warning" },
    { title: "New violation recorded", meta: "MG Road · 41 min ago", tone: "info" },
    { title: "Evidence uploaded to V-2901", meta: "Camera 14 · 1 hr ago", tone: "neutral" }
  ],
  vehicles: [
    { id: "VH-2901", registration: "DL 01 AB 2841", type: "Sedan · White", owner: "Aarav Mehta", lastSeen: "27 Nov 2026, 09:18", status: "Active", violations: 4 },
    { id: "VH-2874", registration: "DL 05 CQ 9910", type: "Motorcycle · Black", owner: "Nisha Kapoor", lastSeen: "27 Nov 2026, 08:51", status: "Active", violations: 2 },
    { id: "VH-2812", registration: "DL 03 MN 7442", type: "SUV · Silver", owner: "Vikram Singh", lastSeen: "26 Nov 2026, 21:42", status: "Active", violations: 7 },
    { id: "VH-2766", registration: "DL 09 PK 1788", type: "Hatchback · Blue", owner: "Ishita Nair", lastSeen: "26 Nov 2026, 18:24", status: "Review", violations: 1 },
    { id: "VH-2710", registration: "DL 02 KC 6305", type: "Motorcycle · Red", owner: "Rohan Desai", lastSeen: "25 Nov 2026, 14:09", status: "Suspended", violations: 9 },
    { id: "VH-2638", registration: "DL 07 RT 4033", type: "Sedan · Grey", owner: "Sana Ali", lastSeen: "24 Nov 2026, 11:32", status: "Active", violations: 3 }
  ],
  violations: [
    { id: "V-4821", type: "Speeding", vehicle: "DL 01 AB 2841", location: "Ring Road · Gate 4", officer: "O. Sharma", date: "27 Nov 2026, 09:18", status: "Open", fine: 2000 },
    { id: "V-4819", type: "Signal jumping", vehicle: "DL 05 CQ 9910", location: "Rajiv Chowk", officer: "P. Menon", date: "27 Nov 2026, 08:51", status: "Challan issued", fine: 1000 },
    { id: "V-4814", type: "No helmet", vehicle: "DL 03 MN 7442", location: "MG Road · South", officer: "K. Reddy", date: "26 Nov 2026, 21:42", status: "Evidence review", fine: 500 },
    { id: "V-4806", type: "Wrong parking", vehicle: "DL 09 PK 1788", location: "Connaught Place", officer: "A. Khan", date: "26 Nov 2026, 18:24", status: "Challan issued", fine: 800 },
    { id: "V-4798", type: "Speeding", vehicle: "DL 02 KC 6305", location: "NH-48 · KM 16", officer: "O. Sharma", date: "25 Nov 2026, 14:09", status: "Appeal filed", fine: 2000 }
  ],
  challans: [
    { id: "CH-2026-8491", vehicle: "DL 01 AB 2841", owner: "Aarav Mehta", amount: 2000, due: "12 Dec 2026", issued: "27 Nov 2026", status: "Paid", method: "UPI" },
    { id: "CH-2026-8488", vehicle: "DL 05 CQ 9910", owner: "Nisha Kapoor", amount: 1000, due: "11 Dec 2026", issued: "27 Nov 2026", status: "Unpaid", method: "—" },
    { id: "CH-2026-8474", vehicle: "DL 03 MN 7442", owner: "Vikram Singh", amount: 500, due: "10 Dec 2026", issued: "26 Nov 2026", status: "Pending", method: "—" },
    { id: "CH-2026-8466", vehicle: "DL 09 PK 1788", owner: "Ishita Nair", amount: 800, due: "09 Dec 2026", issued: "26 Nov 2026", status: "Overdue", method: "—" },
    { id: "CH-2026-8459", vehicle: "DL 02 KC 6305", owner: "Rohan Desai", amount: 2000, due: "08 Dec 2026", issued: "25 Nov 2026", status: "Unpaid", method: "—" }
  ],
  appeals: [
    { id: "AP-0042", challan: "CH-2026-8459", appellant: "Rohan Desai", reason: "Vehicle was sold before the recorded date", submitted: "27 Nov 2026", status: "Pending", assigned: "A. Khan" },
    { id: "AP-0041", challan: "CH-2026-8418", appellant: "Meera Joshi", reason: "Signal was not operational", submitted: "26 Nov 2026", status: "Under review", assigned: "P. Menon" },
    { id: "AP-0038", challan: "CH-2026-8371", appellant: "Kunal Shah", reason: "Emergency medical travel", submitted: "24 Nov 2026", status: "Approved", assigned: "O. Sharma" },
    { id: "AP-0035", challan: "CH-2026-8290", appellant: "Devika Rao", reason: "Duplicate notice received", submitted: "20 Nov 2026", status: "Rejected", assigned: "K. Reddy" }
  ],
  officers: [
    { id: "OF-018", name: "Omkar Sharma", badge: "TRF-018", zone: "Central", role: "Inspector", recorded: 486, status: "Active" },
    { id: "OF-024", name: "Priya Menon", badge: "TRF-024", zone: "South", role: "Sub-inspector", recorded: 392, status: "Active" },
    { id: "OF-031", name: "Kabir Reddy", badge: "TRF-031", zone: "East", role: "Inspector", recorded: 341, status: "Active" },
    { id: "OF-009", name: "Ayesha Khan", badge: "TRF-009", zone: "Central", role: "Head constable", recorded: 287, status: "On leave" },
    { id: "OF-042", name: "Ravi Iyer", badge: "TRF-042", zone: "North", role: "Sub-inspector", recorded: 266, status: "Active" }
  ]
};

const state = { data: structuredClone(demoData), route: "dashboard", query: "", modal: null };
const main = document.getElementById("appMain");
const breadcrumb = document.getElementById("breadcrumbCurrent");
const navLinks = [...document.querySelectorAll(".nav-link")];
const routeTitles = { dashboard: "Overview", vehicles: "Vehicles", violations: "Violations", challans: "Challans & Payments", appeals: "Appeals", officers: "Officers", analytics: "Analytics" };

const money = (value) => `₹${new Intl.NumberFormat("en-IN").format(value || 0)}`;
const number = (value) => new Intl.NumberFormat("en-IN").format(value || 0);
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
const slug = (value) => String(value || "").toLowerCase().replace(/[^a-z]+/g, "-");
const statusBadge = (status) => `<span class="status-badge status-${slug(status)}">${esc(status)}</span>`;
const initials = (name) => String(name || "").split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();

function kpi(label, value, icon, trend, note, color = "var(--blue)") {
  return `<article class="kpi-card" style="--kpi-color:${color}"><div class="kpi-label"><span class="kpi-icon">${icon}</span>${label}</div><div class="kpi-value">${value}</div><div class="kpi-foot"><span class="${trend.startsWith("−") ? "trend-down" : "trend-up"}">${trend}</span><span>${note}</span></div></article>`;
}

function renderDashboard() {
  const s = state.data.summary;
  main.innerHTML = `
    <div class="page-header"><div><div class="eyebrow">FRIDAY · 27 NOVEMBER 2026</div><h1>Good morning, Arjun.</h1><p>Here is what needs your attention across Delhi today.</p></div><div class="page-actions"><button class="button button-secondary" data-action="export">Export report <span>↓</span></button><button class="button button-primary" data-modal="violation">Record violation <span>＋</span></button></div></div>
    <section class="kpi-grid">
      ${kpi("Registered vehicles", number(s.vehicles), "▣", "+8.4%", "vs last month", "#2f78ff")}
      ${kpi("Active violations", number(s.violations), "△", "+12.6%", "vs last month", "#d88918")}
      ${kpi("Fine collection", money(s.revenue), "₹", "+6.8%", "vs last month", "#1aa36f")}
      ${kpi("Pending appeals", number(s.appeals), "◇", "−4.2%", "vs last month", "#d9525f")}
    </section>
    <div class="dashboard-grid"><div class="dashboard-left">
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Violation activity</div><div class="panel-subtitle">Recorded violations across all zones</div></div><div class="panel-head-right"><span class="status-badge status-info">Live feed</span><select class="select-compact" id="trendRange"><option>Last 12 months</option><option>Last 30 days</option></select></div></div><div class="chart-wrap"><canvas id="trendCanvas"></canvas></div><div class="chart-legend"><span><i class="legend-dot blue"></i>Violations recorded</span><span><i class="legend-dot gray"></i>Monthly baseline</span></div></section>
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Most common violations</div><div class="panel-subtitle">Top categories by volume this year</div></div><a class="text-link" href="#analytics">View analytics →</a></div><div class="common-table"><table class="data-table"><thead><tr><th>Category</th><th>Incidents</th><th>Share</th></tr></thead><tbody>${state.data.commonViolations.map((row) => `<tr><td class="strong-cell">${esc(row.label)}</td><td>${number(row.count)}</td><td><div class="share-cell"><div class="mini-progress"><i style="width:${row.share * 2.4}%"></i></div><span>${row.share}%</span></div></td></tr>`).join("")}</tbody></table></div></section>
    </div><div class="dashboard-right">
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Attention queue</div><div class="panel-subtitle">Items that need a next step</div></div><span class="status-badge status-pending">8 open</span></div><div class="attention-body"><div class="attention-row"><div class="attention-icon red">!</div><div class="attention-copy"><strong>Overdue challans</strong><span>18 challans past their due date</span></div><div class="attention-value">₹24.8K</div></div><div class="attention-row"><div class="attention-icon amber">◇</div><div class="attention-copy"><strong>Appeals to review</strong><span>7 waiting for officer decision</span></div><div class="attention-value">7 cases</div></div><div class="attention-row"><div class="attention-icon blue">△</div><div class="attention-copy"><strong>Evidence review</strong><span>12 uploads need verification</span></div><div class="attention-value">12 files</div></div></div></section>
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Recent activity</div><div class="panel-subtitle">A real-time operations trail</div></div><button class="text-link" data-action="refresh">Refresh</button></div><div class="activity-body">${state.data.activity.map((item) => `<div class="activity-item"><i class="activity-line ${item.tone}"></i><div class="activity-copy"><strong>${esc(item.title)}</strong><span>${esc(item.meta)}</span></div></div>`).join("")}</div></section>
    </div></div>`;
  drawTrendChart();
}

function renderCollection(route) {
  const configs = {
    vehicles: { eyebrow: "REGISTRY · FLEET", title: "Vehicle registry", desc: "Search, review and manage every registered vehicle in the system.", button: "Register vehicle", modal: "vehicle", search: "Search by registration, owner or vehicle ID", columns: ["Vehicle", "Owner", "Last seen", "Violations", "Status", ""], rows: state.data.vehicles, row: (v) => `<td><strong class="strong-cell">${esc(v.registration)}</strong><div class="cell-secondary">${esc(v.id)} · ${esc(v.type)}</div></td><td>${esc(v.owner)}</td><td>${esc(v.lastSeen)}</td><td>${v.violations}</td><td>${statusBadge(v.status)}</td><td><button class="table-action" data-action="view" data-id="${esc(v.id)}">View →</button></td>` },
    violations: { eyebrow: "FIELD OPERATIONS · LIVE", title: "Violation records", desc: "Monitor recorded incidents, evidence and challan lifecycle in one view.", button: "Record violation", modal: "violation", search: "Search by ID, vehicle, type or location", columns: ["Record", "Vehicle", "Location", "Officer", "Date & time", "Status", ""], rows: state.data.violations, row: (v) => `<td><strong class="table-id">${esc(v.id)}</strong><div class="cell-secondary">${esc(v.type)} · ${money(v.fine)}</div></td><td class="strong-cell">${esc(v.vehicle)}</td><td>${esc(v.location)}</td><td>${esc(v.officer)}</td><td>${esc(v.date)}</td><td>${statusBadge(v.status)}</td><td><button class="table-action" data-action="view" data-id="${esc(v.id)}">Open →</button></td>` },
    challans: { eyebrow: "REVENUE · COLLECTIONS", title: "Challans & payments", desc: "Track every notice from issue through payment, partial settlement or appeal.", button: "Record payment", modal: "payment", search: "Search challan number, vehicle or owner", columns: ["Challan", "Vehicle / owner", "Issued", "Due date", "Amount", "Status", ""], rows: state.data.challans, row: (c) => `<td><strong class="table-id">${esc(c.id)}</strong><div class="cell-secondary">${esc(c.method)} payment</div></td><td class="strong-cell">${esc(c.vehicle)}<div class="cell-secondary">${esc(c.owner)}</div></td><td>${esc(c.issued)}</td><td>${esc(c.due)}</td><td class="strong-cell">${money(c.amount)}</td><td>${statusBadge(c.status)}</td><td><button class="table-action" data-action="pay" data-id="${esc(c.id)}">Manage →</button></td>` },
    appeals: { eyebrow: "DUE PROCESS · REVIEW", title: "Appeals desk", desc: "Review citizen submissions, assign decisions and keep the record transparent.", button: "Submit appeal", modal: "appeal", search: "Search appeal ID, challan or appellant", columns: ["Appeal", "Appellant", "Reason", "Submitted", "Assigned to", "Status", ""], rows: state.data.appeals, row: (a) => `<td><strong class="table-id">${esc(a.id)}</strong><div class="cell-secondary">${esc(a.challan)}</div></td><td class="strong-cell">${esc(a.appellant)}</td><td>${esc(a.reason)}</td><td>${esc(a.submitted)}</td><td>${esc(a.assigned)}</td><td>${statusBadge(a.status)}</td><td><button class="table-action" data-action="review" data-id="${esc(a.id)}">Review →</button></td>` },
    officers: { eyebrow: "PEOPLE · ENFORCEMENT", title: "Officer directory", desc: "See deployment, roles and recorded violation performance by officer.", button: "Add officer", modal: "officer", search: "Search name, badge or zone", columns: ["Officer", "Badge", "Zone", "Role", "Records", "Status", ""], rows: state.data.officers, row: (o) => `<td><div class="identity-cell"><div class="avatar avatar-blue">${initials(o.name)}</div><strong class="strong-cell">${esc(o.name)}</strong></div></td><td class="table-id">${esc(o.badge)}</td><td>${esc(o.zone)}</td><td><span class="role-pill">${esc(o.role)}</span></td><td>${number(o.recorded)}</td><td>${statusBadge(o.status)}</td><td><button class="table-action" data-action="view" data-id="${esc(o.id)}">View →</button></td>` }
  };
  const config = configs[route];
  const rows = filterRows(config.rows);
  main.innerHTML = `<div class="page-header"><div><div class="eyebrow">${config.eyebrow}</div><h1>${config.title}</h1><p>${config.desc}</p></div><div class="page-actions"><button class="button button-secondary" data-action="export">Export CSV <span>↓</span></button><button class="button button-primary" data-modal="${config.modal}">${config.button} <span>＋</span></button></div></div>${route === "challans" ? `<div class="metric-strip"><div class="panel"><label>Collected this month</label><strong>${money(284600)}</strong><span class="trend-up">+6.8% <span style="color:#8e9bae">vs last month</span></span></div><div class="panel"><label>Outstanding balance</label><strong>${money(438200)}</strong><span>846 unpaid challans</span></div><div class="panel"><label>Collection rate</label><strong>77.5%</strong><span>Across all issued notices</span></div></div>` : ""}<section class="panel collection-page"><div class="toolbar"><div class="toolbar-left"><input class="table-search" id="tableSearch" value="${esc(state.query)}" placeholder="${config.search}" aria-label="${config.search}"><button class="filter-chip active">All</button><button class="filter-chip">Active</button><button class="filter-chip">Pending</button></div><div class="toolbar-right"><span style="font-size:10px;color:#96a2b2">Showing ${rows.length} of ${config.rows.length} records</span></div></div><div class="table-wrap"><table class="data-table"><thead><tr>${config.columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((row) => `<tr>${config.row(row)}</tr>`).join("") : `<tr><td colspan="${config.columns.length}"><div class="empty-state"><strong>No records found</strong>Try a different search or clear your filters.</div></td></tr>`}</tbody></table></div></section>`;
}

function renderAnalytics() {
  main.innerHTML = `<div class="page-header"><div><div class="eyebrow">INSIGHTS · PERFORMANCE</div><h1>Analytics studio</h1><p>Turn enforcement activity into decisions for the next shift.</p></div><div class="page-actions"><button class="button button-secondary" data-action="export">Download report ↓</button><button class="button button-primary" data-modal="violation">Record violation <span>＋</span></button></div></div><div class="metric-strip"><div class="panel"><label>Repeat offenders</label><strong>184</strong><span>+14 profiles this quarter</span></div><div class="panel"><label>Highest activity zone</label><strong>Central</strong><span>1,284 incidents · 26.6% of total</span></div><div class="panel"><label>Top officer</label><strong>O. Sharma</strong><span>486 records · 96% evidence quality</span></div></div><div class="split-panels"><section class="panel"><div class="panel-head"><div><div class="panel-title">Category distribution</div><div class="panel-subtitle">The patterns behind this month’s workload</div></div></div><div class="common-table"><table class="data-table"><thead><tr><th>Category</th><th>Incidents</th><th>Trend</th></tr></thead><tbody>${state.data.commonViolations.map((row, index) => `<tr><td class="strong-cell">${esc(row.label)}</td><td>${number(row.count)}</td><td><span class="${index === 3 ? "trend-down" : "trend-up"}">${index === 3 ? "−2.1%" : `+${(index + 2) * 2}.4%`}</span></td></tr>`).join("")}</tbody></table></div></section><section class="panel"><div class="panel-head"><div><div class="panel-title">Officer performance</div><div class="panel-subtitle">Records captured this month</div></div></div><div class="common-table"><table class="data-table"><thead><tr><th>Officer</th><th>Records</th><th>Quality</th></tr></thead><tbody>${state.data.officers.slice(0, 4).map((o) => `<tr><td class="strong-cell">${esc(o.name)}</td><td>${number(o.recorded)}</td><td><div class="share-cell"><div class="mini-progress"><i style="width:${Math.min(o.recorded / 5, 100)}%"></i></div><span>${Math.min(72 + o.recorded % 25, 99)}%</span></div></td></tr>`).join("")}</tbody></table></div></section></div>`;
}

function renderView() {
  breadcrumb.textContent = routeTitles[state.route] || "Overview";
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.route === state.route));
  if (state.route === "dashboard") renderDashboard();
  else if (state.route === "analytics") renderAnalytics();
  else renderCollection(state.route);
}

function filterRows(rows) {
  const query = state.query.trim().toLowerCase();
  if (!query) return rows;
  return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query));
}

function drawTrendChart() {
  const canvas = document.getElementById("trendCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = rect.width * ratio; canvas.height = rect.height * ratio;
  const ctx = canvas.getContext("2d"); ctx.scale(ratio, ratio);
  const width = rect.width; const height = rect.height; const pad = { top: 12, right: 7, bottom: 27, left: 34 };
  const values = state.data.trends; const max = Math.max(...values) * 1.16; const chartW = width - pad.left - pad.right; const chartH = height - pad.top - pad.bottom;
  ctx.clearRect(0, 0, width, height); ctx.font = "9px Inter, system-ui";
  ctx.strokeStyle = "#edf1f5"; ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) { const y = pad.top + (chartH / 3) * i; ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(width - pad.right, y); ctx.stroke(); ctx.fillStyle = "#a0acba"; ctx.fillText(Math.round(max - max / 3 * i), 0, y + 3); }
  const points = values.map((value, index) => ({ x: pad.left + (chartW / (values.length - 1)) * index, y: pad.top + chartH - (value / max) * chartH }));
  const gradient = ctx.createLinearGradient(0, pad.top, 0, height); gradient.addColorStop(0, "rgba(47,120,255,.17)"); gradient.addColorStop(1, "rgba(47,120,255,0)");
  ctx.beginPath(); ctx.moveTo(points[0].x, height - pad.bottom); points.forEach((point) => ctx.lineTo(point.x, point.y)); ctx.lineTo(points[points.length - 1].x, height - pad.bottom); ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
  ctx.beginPath(); points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)); ctx.strokeStyle = "#2f78ff"; ctx.lineWidth = 2.2; ctx.stroke();
  points.forEach((point, index) => { ctx.beginPath(); ctx.arc(point.x, point.y, 3.4, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.beginPath(); ctx.arc(point.x, point.y, 2.1, 0, Math.PI * 2); ctx.fillStyle = "#2f78ff"; ctx.fill(); ctx.fillStyle = "#9aa6b6"; ctx.textAlign = "center"; ctx.fillText(state.data.trendLabels[index] || `M${index + 1}`, point.x, height - 7); });
}

const modalDefinitions = {
  vehicle: { eyebrow: "VEHICLE REGISTRY", title: "Register vehicle", submit: "Register vehicle", fields: `<div class="field"><label>Registration number</label><input name="registration" required placeholder="DL 01 AB 2841"></div><div class="field"><label>Vehicle type</label><select name="type"><option>Sedan · White</option><option>SUV · Silver</option><option>Motorcycle · Black</option><option>Hatchback · Blue</option></select></div><div class="field"><label>Owner name</label><input name="owner" required placeholder="Full legal name"></div><div class="field"><label>Owner phone</label><input name="phone" placeholder="+91 98••••••••"></div>` },
  violation: { eyebrow: "FIELD OPERATIONS", title: "Record violation", submit: "Create violation", fields: `<div class="field"><label>Violation type</label><select name="type"><option>Speeding</option><option>Signal jumping</option><option>No helmet</option><option>Wrong parking</option><option>Driving without license</option></select></div><div class="field"><label>Vehicle registration</label><input name="vehicle" required placeholder="DL 01 AB 2841"></div><div class="field"><label>Location</label><input name="location" required placeholder="Road, junction or camera"></div><div class="field"><label>Assigned officer</label><select name="officer"><option>O. Sharma</option><option>P. Menon</option><option>K. Reddy</option><option>A. Khan</option></select></div><div class="field full"><label>Evidence reference</label><input name="evidence" placeholder="Camera ID or secure file reference"></div>` },
  payment: { eyebrow: "COLLECTIONS", title: "Record simulated payment", submit: "Confirm payment", fields: `<div class="field full"><label>Challan number</label><input name="challan" required placeholder="CH-2026-8491"></div><div class="field"><label>Amount</label><input type="number" name="amount" required placeholder="2000"></div><div class="field"><label>Payment method</label><select name="method"><option>UPI</option><option>Card</option><option>Net banking</option><option>Cash</option></select></div>` },
  appeal: { eyebrow: "DUE PROCESS", title: "Submit appeal", submit: "Submit for review", fields: `<div class="field"><label>Challan number</label><input name="challan" required placeholder="CH-2026-8459"></div><div class="field"><label>Appellant name</label><input name="appellant" required placeholder="Full legal name"></div><div class="field full"><label>Reason for appeal</label><textarea name="reason" required placeholder="Explain the circumstances for review..."></textarea></div>` },
  officer: { eyebrow: "ENFORCEMENT TEAM", title: "Add officer", submit: "Create officer", fields: `<div class="field"><label>Officer name</label><input name="name" required placeholder="Full name"></div><div class="field"><label>Badge number</label><input name="badge" required placeholder="TRF-050"></div><div class="field"><label>Zone</label><select name="zone"><option>Central</option><option>North</option><option>South</option><option>East</option><option>West</option></select></div><div class="field"><label>Role</label><select name="role"><option>Inspector</option><option>Sub-inspector</option><option>Head constable</option></select></div>` }
};

function openModal(type) {
  const definition = modalDefinitions[type]; if (!definition) return;
  state.modal = type;
  document.getElementById("modalEyebrow").textContent = definition.eyebrow;
  document.getElementById("modalTitle").textContent = definition.title;
  document.getElementById("modalSubmit").innerHTML = `${definition.submit} <span>→</span>`;
  document.getElementById("modalFields").innerHTML = definition.fields;
  document.getElementById("modalBackdrop").hidden = false;
  document.querySelector("#modalFields input")?.focus();
}
function closeModal() { state.modal = null; document.getElementById("modalBackdrop").hidden = true; document.getElementById("modalForm").reset(); }
function toast(message, tone = "info") { const el = document.createElement("div"); el.className = `toast ${tone}`; el.textContent = message; document.getElementById("toastStack").appendChild(el); setTimeout(() => el.remove(), 3600); }
function navigate(route) { state.route = routeTitles[route] ? route : "dashboard"; state.query = ""; window.location.hash = state.route; renderView(); document.getElementById("sidebar").classList.remove("open"); }

async function hydrateDashboard() {
  try {
    const response = await fetch("/api/dashboard", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Dashboard unavailable");
    const remote = await response.json();
    state.data = { ...state.data, ...remote, summary: { ...state.data.summary, ...(remote.summary || {}) }, commonViolations: remote.commonViolations?.length ? remote.commonViolations : state.data.commonViolations, activity: remote.activity?.length ? remote.activity : state.data.activity };
    document.getElementById("syncStatus").textContent = remote.mode === "mongodb" ? "Connected" : "Demo mode";
    if (state.route === "dashboard") renderDashboard();
  } catch { document.getElementById("syncStatus").textContent = "Demo mode"; }
}

async function persistRecord(collection, payload) {
  try {
    const response = await fetch(`/api/records?collection=${encodeURIComponent(collection)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.mode === "mongodb";
  } catch {
    return false;
  }
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-route]"); if (nav) { event.preventDefault(); navigate(nav.dataset.route); return; }
  const modalButton = event.target.closest("[data-modal]"); if (modalButton) { openModal(modalButton.dataset.modal); return; }
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "refresh") { toast("Activity feed refreshed", "success"); return; }
  if (action === "export") { toast("Report prepared for download", "success"); return; }
  if (action === "view") { toast(`Opening ${event.target.closest("[data-id]")?.dataset.id || "record"} detail`, "info"); return; }
  if (action === "pay") { openModal("payment"); return; }
  if (action === "review") { toast("Appeal assigned to your review queue", "warning"); return; }
  if (event.target.id === "modalClose" || event.target.id === "modalCancel" || event.target.id === "modalBackdrop") closeModal();
});

document.getElementById("modalForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  if (state.modal === "vehicle") {
    const record = { registration: data.registration.toUpperCase(), type: data.type, owner: data.owner, phone: data.phone, status: "Active", violations: 0 };
    const persisted = await persistRecord("vehicles", record);
    state.data.vehicles.unshift({ id: `VH-${2900 + state.data.vehicles.length + 1}`, ...record, lastSeen: "Just now" });
    toast(persisted ? "Vehicle saved to MongoDB" : "Vehicle saved in demo mode", "success"); navigate("vehicles");
  } else if (state.modal === "violation") {
    const record = { type: data.type, vehicle: data.vehicle.toUpperCase(), location: data.location, officer: data.officer, evidence: data.evidence, status: "Open", fine: data.type === "Speeding" ? 2000 : 500 };
    const persisted = await persistRecord("violations", record);
    state.data.violations.unshift({ id: `V-${4821 + state.data.violations.length + 1}`, ...record, date: "27 Nov 2026, now" });
    toast(persisted ? "Violation saved to MongoDB" : "Violation recorded in demo mode", "success"); navigate("violations");
  } else if (state.modal === "appeal") {
    const record = { challan: data.challan, appellant: data.appellant, reason: data.reason, status: "Pending", assigned: "Unassigned" };
    const persisted = await persistRecord("appeals", record);
    state.data.appeals.unshift({ id: `AP-00${43 + state.data.appeals.length}`, ...record, submitted: "27 Nov 2026" });
    toast(persisted ? "Appeal saved to MongoDB" : "Appeal submitted in demo mode", "success"); navigate("appeals");
  } else if (state.modal === "officer") {
    const record = { name: data.name, badge: data.badge, zone: data.zone, role: data.role, recorded: 0, status: "Active" };
    const persisted = await persistRecord("officers", record);
    state.data.officers.unshift({ id: `OF-${50 + state.data.officers.length}`, ...record });
    toast(persisted ? "Officer saved to MongoDB" : "Officer added in demo mode", "success"); navigate("officers");
  } else if (state.modal === "payment") {
    const record = { challan: data.challan, amount: Number(data.amount), method: data.method, status: "Paid" };
    const persisted = await persistRecord("payments", record);
    toast(persisted ? `Payment saved to MongoDB` : `Payment ${money(Number(data.amount))} simulated locally`, "success"); navigate("challans");
  }
  closeModal();
});

document.getElementById("globalSearch").addEventListener("input", (event) => { state.query = event.target.value; if (state.route !== "dashboard") renderView(); });
document.addEventListener("input", (event) => { if (event.target.id === "tableSearch") { state.query = event.target.value; renderView(); setTimeout(() => document.getElementById("tableSearch")?.focus(), 0); } });
document.getElementById("roleSelect").addEventListener("change", (event) => toast(`View switched to ${event.target.value}`, "info"));
document.getElementById("mobileMenu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
window.addEventListener("resize", () => { if (state.route === "dashboard") drawTrendChart(); });
window.addEventListener("hashchange", () => { const route = window.location.hash.replace("#", ""); if (route && route !== state.route) { state.route = routeTitles[route] ? route : "dashboard"; renderView(); } });
const pathRoute = window.location.pathname.replace(/^\/+|\/+$/g, "");
const initialRoute = window.location.hash.replace("#", "") || (pathRoute === "" ? "dashboard" : pathRoute);
state.route = routeTitles[initialRoute] ? initialRoute : "dashboard";
renderView(); hydrateDashboard();
