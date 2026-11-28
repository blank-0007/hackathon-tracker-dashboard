// HackTrack — Hackathon Tracker Dashboard State & Interactions

const STORAGE_KEY = 'hacktrack_hackathons_v1';
const PROFILE_KEY = 'hacktrack_profile_v1';
const PAGE_SIZE = 6;

const DEFAULT_HACKATHONS = [
  {
    id: 'h1',
    name: 'AI for Bharat Hackathon',
    mode: 'Online',
    duration: '36 hrs',
    platform: 'Devpost',
    regDeadline: '2026-10-20',
    subDeadline: '2026-10-28',
    status: 'In Progress',
    teamType: 'Team',
    teamSize: 4,
    link: 'https://devpost.com',
    notes: 'Building a multilingual voice assistant for rural healthcare.',
    saved: true
  },
  {
    id: 'h2',
    name: 'Smart India Hackathon',
    mode: 'Offline',
    duration: '36 hrs',
    platform: 'Unstop',
    regDeadline: '2026-10-25',
    subDeadline: '2026-11-02',
    status: 'Upcoming',
    teamType: 'Team',
    teamSize: 6,
    link: 'https://unstop.com',
    notes: 'Internal campus screening deck + prototype ready.',
    saved: true
  },
  {
    id: 'h3',
    name: 'MLH Local Hack Day',
    mode: 'Hybrid',
    duration: '24 hrs',
    platform: 'MLH',
    regDeadline: '2026-11-05',
    subDeadline: '2026-11-09',
    status: 'Upcoming',
    teamType: 'Solo',
    teamSize: 1,
    link: 'https://mlh.io',
    notes: 'Weekend solo sprint on developer CLI productivity.',
    saved: false
  },
  {
    id: 'h4',
    name: 'Web3 Build Sprint',
    mode: 'Online',
    duration: '48 hrs',
    platform: 'Devfolio',
    regDeadline: '2026-11-10',
    subDeadline: '2026-11-15',
    status: 'Upcoming',
    teamType: 'Team',
    teamSize: 3,
    link: 'https://devfolio.co',
    notes: 'On-chain milestone escrow for student hackathon teams.',
    saved: false
  },
  {
    id: 'h5',
    name: 'Climate Tech Challenge',
    mode: 'Online',
    duration: '72 hrs',
    platform: 'Devpost',
    regDeadline: '2026-09-20',
    subDeadline: '2026-09-30',
    status: 'Submitted',
    teamType: 'Team',
    teamSize: 4,
    link: 'https://devpost.com',
    notes: 'Submitted demo video and GitHub repo; awaiting results.',
    saved: false
  },
  {
    id: 'h6',
    name: 'we make devs Build Week',
    mode: 'Online',
    duration: '48 hrs',
    platform: 'we make devs',
    regDeadline: '2026-11-18',
    subDeadline: '2026-11-22',
    status: 'Upcoming',
    teamType: 'Team',
    teamSize: 2,
    link: 'https://wemakedevs.org',
    notes: 'Cloud-native observability dashboard.',
    saved: true
  },
  {
    id: 'h7',
    name: 'ETHIndia Campus Sprint',
    mode: 'Offline',
    duration: '36 hrs',
    platform: 'Devfolio',
    regDeadline: '2026-11-24',
    subDeadline: '2026-11-30',
    status: 'Upcoming',
    teamType: 'Team',
    teamSize: 4,
    link: 'https://devfolio.co',
    notes: 'Zero-knowledge identity verification.',
    saved: false
  },
  {
    id: 'h8',
    name: 'Open Source AI Hack',
    mode: 'Online',
    duration: '48 hrs',
    platform: 'Devpost',
    regDeadline: '2026-10-15',
    subDeadline: '2026-10-25',
    status: 'In Progress',
    teamType: 'Team',
    teamSize: 3,
    link: 'https://devpost.com',
    notes: 'Fine-tuning local code review agent.',
    saved: false
  },
  {
    id: 'h9',
    name: 'FinTech Innovation Jam',
    mode: 'Hybrid',
    duration: '24 hrs',
    platform: 'HackerEarth',
    regDeadline: '2026-10-18',
    subDeadline: '2026-10-27',
    status: 'In Progress',
    teamType: 'Team',
    teamSize: 4,
    link: 'https://hackerearth.com',
    notes: 'UPI fraud detection micro-service.',
    saved: false
  },
  {
    id: 'h10',
    name: 'Campus Codefest 2026',
    mode: 'Offline',
    duration: '24 hrs',
    platform: 'Unstop',
    regDeadline: '2026-09-05',
    subDeadline: '2026-09-12',
    status: 'Submitted',
    teamType: 'Team',
    teamSize: 3,
    link: 'https://unstop.com',
    notes: 'Peer study matcher.',
    saved: false
  },
  {
    id: 'h11',
    name: 'Cloud Native India Hack',
    mode: 'Online',
    duration: '48 hrs',
    platform: 'Devfolio',
    regDeadline: '2026-08-15',
    subDeadline: '2026-08-22',
    status: 'Submitted',
    teamType: 'Team',
    teamSize: 4,
    link: 'https://devfolio.co',
    notes: 'Kubernetes cost analyzer.',
    saved: false
  },
  {
    id: 'h12',
    name: 'DataOps Weekend Sprint',
    mode: 'Online',
    duration: '36 hrs',
    platform: 'HackerEarth',
    regDeadline: '2026-08-01',
    subDeadline: '2026-08-08',
    status: 'Submitted',
    teamType: 'Solo',
    teamSize: 1,
    link: 'https://hackerearth.com',
    notes: 'Automated CSV schema profiler.',
    saved: false
  },
  {
    id: 'h13',
    name: 'National AgriTech Hack',
    mode: 'Offline',
    duration: '36 hrs',
    platform: 'Unstop',
    regDeadline: '2026-07-10',
    subDeadline: '2026-07-18',
    status: 'Won',
    teamType: 'Team',
    teamSize: 5,
    link: 'https://unstop.com',
    notes: '1st Runner Up — Crop disease detection edge app.',
    saved: true
  }
];

const DEFAULT_PROFILE = {
  name: 'Your Name',
  role: 'Participant'
};

let hackathons = loadHackathons();
let profile = loadProfile();
let currentView = 'dashboard';
let currentFilter = 'All';
let searchQuery = '';
let currentPage = 1;
let modalSelectedStatus = 'Upcoming';
let contextMenuTargetId = null;

function loadHackathons() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage errors and fall back to defaults
  }
  return structuredClone(DEFAULT_HACKATHONS);
}

function saveHackathons() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hackathons));
  } catch {
    // Ignore storage quota errors
  }
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    // Ignore
  }
  return { ...DEFAULT_PROFILE };
}

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore
  }
}

function formatShortDate(isoDate) {
  if (!isoDate) return 'TBD';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
}

function getDateBlockParts(isoDate) {
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return { day: '--', month: 'TBD' };
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  return { day, month };
}

function getFilteredHackathons() {
  const q = searchQuery.trim().toLowerCase();
  return hackathons.filter((h) => {
    const matchesFilter = currentFilter === 'All' || h.status === currentFilter;
    const matchesSearch =
      !q ||
      h.name.toLowerCase().includes(q) ||
      h.platform.toLowerCase().includes(q) ||
      h.mode.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });
}

function renderStats() {
  const total = hackathons.length;
  const upcomingList = hackathons.filter((h) => h.status === 'Upcoming');
  const inProgressList = hackathons.filter((h) => h.status === 'In Progress');
  const submittedList = hackathons.filter((h) => h.status === 'Submitted');

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statUpcoming').textContent = upcomingList.length;
  document.getElementById('statInProgress').textContent = inProgressList.length;
  document.getElementById('statSubmitted').textContent = submittedList.length;

  const sortedUpcoming = [...upcomingList].sort((a, b) => a.subDeadline.localeCompare(b.subDeadline));
  document.getElementById('statUpcomingSub').textContent = sortedUpcoming.length
    ? `Next: ${formatShortDate(sortedUpcoming[0].subDeadline)}`
    : 'No upcoming events';

  renderDonut(upcomingList.length, inProgressList.length, submittedList.length);
}

function renderDonut(upcoming, inProgress, submitted) {
  const sum = upcoming + inProgress + submitted;
  document.getElementById('donutTotal').textContent = sum;
  document.getElementById('legendUpcoming').textContent = upcoming;
  document.getElementById('legendInProgress').textContent = inProgress;
  document.getElementById('legendSubmitted').textContent = submitted;

  const circumference = 2 * Math.PI * 52;
  const arcUpcoming = document.getElementById('arcUpcoming');
  const arcInProgress = document.getElementById('arcInProgress');
  const arcSubmitted = document.getElementById('arcSubmitted');

  if (sum === 0) {
    arcUpcoming.setAttribute('stroke-dasharray', `0 ${circumference}`);
    arcInProgress.setAttribute('stroke-dasharray', `0 ${circumference}`);
    arcSubmitted.setAttribute('stroke-dasharray', `0 ${circumference}`);
    return;
  }

  const lenUp = (upcoming / sum) * circumference;
  const lenProg = (inProgress / sum) * circumference;
  const lenSub = (submitted / sum) * circumference;

  arcUpcoming.setAttribute('stroke-dasharray', `${lenUp} ${circumference}`);
  arcUpcoming.setAttribute('stroke-dashoffset', '0');

  arcInProgress.setAttribute('stroke-dasharray', `${lenProg} ${circumference}`);
  arcInProgress.setAttribute('stroke-dashoffset', String(-lenUp));

  arcSubmitted.setAttribute('stroke-dasharray', `${lenSub} ${circumference}`);
  arcSubmitted.setAttribute('stroke-dashoffset', String(-(lenUp + lenProg)));
}

function formatTeamLabel(h) {
  if (h.teamType === 'Solo' || Number(h.teamSize) <= 1) return 'Solo';
  return `${h.teamSize} members`;
}

function createTableRowHtml(h) {
  const pillClass = h.status === 'Won' ? 'status-pill won' : 'status-pill';
  return `
    <tr>
      <td>
        <div class="row-name">${escapeHtml(h.name)}</div>
        <div class="row-meta">${escapeHtml(h.mode)} · ${escapeHtml(h.duration || '36 hrs')}</div>
      </td>
      <td>${escapeHtml(h.platform)}</td>
      <td>${escapeHtml(formatShortDate(h.subDeadline))}</td>
      <td><span class="${pillClass}">${escapeHtml(h.status)}</span></td>
      <td>${escapeHtml(formatTeamLabel(h))}</td>
      <td>
        <button class="row-action-btn" data-menu-id="${escapeHtml(h.id)}" aria-label="Row actions">⋯</button>
      </td>
    </tr>
  `;
}

function createMobileCardHtml(h) {
  const pillClass = h.status === 'Won' ? 'status-pill won' : 'status-pill';
  return `
    <div class="mobile-hackathon-card">
      <div class="mobile-card-top">
        <span class="row-name">${escapeHtml(h.name)}</span>
        <span class="${pillClass}">${escapeHtml(h.status)}</span>
      </div>
      <p class="row-meta">${escapeHtml(h.mode)} · ${escapeHtml(h.duration || '36 hrs')}</p>
      <div class="mobile-card-bottom">
        <span>${escapeHtml(h.platform)}</span>
        <span class="mobile-card-due">Due ${escapeHtml(formatShortDate(h.subDeadline))}</span>
      </div>
    </div>
  `;
}

function renderDashboardTable() {
  const filtered = getFilteredHackathons();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const tbody = document.getElementById('hackathonsTableBody');
  const mobileList = document.getElementById('mobileHackathonList');

  if (pageItems.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hackathons match your filter.</td></tr>';
    mobileList.innerHTML = '<div class="empty-state">No hackathons match your filter.</div>';
  } else {
    tbody.innerHTML = pageItems.map(createTableRowHtml).join('');
    mobileList.innerHTML = pageItems.map(createMobileCardHtml).join('');
  }

  const end = Math.min(start + pageItems.length, filtered.length);
  const showingFrom = filtered.length === 0 ? 0 : start + 1;
  document.getElementById('paginationInfo').textContent = `Showing ${showingFrom}–${end} of ${filtered.length}`;
  document.getElementById('prevPageBtn').disabled = currentPage <= 1;
  document.getElementById('nextPageBtn').disabled = currentPage >= totalPages;
}

function renderUpcomingDeadlines() {
  const container = document.getElementById('upcomingDeadlinesList');
  const active = hackathons
    .filter((h) => h.status === 'Upcoming' || h.status === 'In Progress')
    .sort((a, b) => a.subDeadline.localeCompare(b.subDeadline))
    .slice(0, 4);

  if (active.length === 0) {
    container.innerHTML = '<p class="muted-note">No upcoming deadlines.</p>';
    return;
  }

  const refDate = new Date('2026-10-17T00:00:00');
  container.innerHTML = active
    .map((h) => {
      const { day, month } = getDateBlockParts(h.subDeadline);
      const target = new Date(h.subDeadline + 'T00:00:00');
      const diffDays = Math.ceil((target - refDate) / (1000 * 60 * 60 * 24));
      const daysText = diffDays >= 0 ? `in ${diffDays} days` : `${Math.abs(diffDays)} days ago`;
      return `
        <div class="deadline-item">
          <div class="date-block">
            <span class="date-day">${day}</span>
            <span class="date-month">${month}</span>
          </div>
          <div>
            <p class="deadline-title">${escapeHtml(h.name)}</p>
            <p class="deadline-sub">${escapeHtml(h.platform)} · ${escapeHtml(daysText)}</p>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderSecondaryViews() {
  // All Hackathons view
  const filtered = getFilteredHackathons();
  document.getElementById('allHackathonsTableBody').innerHTML = filtered.length
    ? filtered.map(createTableRowHtml).join('')
    : '<tr><td colspan="6" class="empty-state">No hackathons found.</td></tr>';
  document.getElementById('allMobileHackathonList').innerHTML = filtered.length
    ? filtered.map(createMobileCardHtml).join('')
    : '<div class="empty-state">No hackathons found.</div>';

  // Calendar view
  const sorted = [...hackathons].sort((a, b) => a.subDeadline.localeCompare(b.subDeadline));
  document.getElementById('calendarTimelineList').innerHTML = sorted
    .map(
      (h) => `
      <div class="timeline-row">
        <div>
          <p class="row-name">${escapeHtml(h.name)}</p>
          <p class="row-meta">${escapeHtml(h.platform)} · ${escapeHtml(h.mode)}</p>
        </div>
        <div style="text-align:right;">
          <p class="mobile-card-due">${escapeHtml(formatShortDate(h.subDeadline))}</p>
          <span class="status-pill">${escapeHtml(h.status)}</span>
        </div>
      </div>
    `
    )
    .join('');

  // Teams view
  document.getElementById('teamsGrid').innerHTML = hackathons
    .map(
      (h) => `
      <div class="team-card">
        <p class="row-name">${escapeHtml(h.name)}</p>
        <p class="row-meta">${escapeHtml(formatTeamLabel(h))} · ${escapeHtml(h.teamType)}</p>
        <p class="muted-note">${escapeHtml(h.notes || 'No team notes yet.')}</p>
      </div>
    `
    )
    .join('');

  // Saved view
  const saved = hackathons.filter((h) => h.saved);
  document.getElementById('savedList').innerHTML = saved.length
    ? saved
        .map(
          (h) => `
        <div class="saved-row">
          <div>
            <p class="row-name">${escapeHtml(h.name)}</p>
            <p class="row-meta">${escapeHtml(h.platform)} · Due ${escapeHtml(formatShortDate(h.subDeadline))}</p>
          </div>
          <span class="status-pill">${escapeHtml(h.status)}</span>
        </div>
      `
        )
        .join('')
    : '<p class="muted-note">No saved hackathons yet. Use the ⋯ menu on any row to bookmark one.</p>';
}

function renderProfile() {
  document.getElementById('sidebarUserName').textContent = profile.name;
  document.getElementById('sidebarUserRole').textContent = profile.role;
  document.getElementById('settingName').value = profile.name;
  document.getElementById('settingRole').value = profile.role;
}

function renderAll() {
  renderStats();
  renderDashboardTable();
  renderUpcomingDeadlines();
  renderSecondaryViews();
  renderProfile();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.hidden = sec.id !== `view-${viewName}`;
  });

  const titles = {
    dashboard: ['Dashboard', 'Track every hackathon you apply to, build in, and win.'],
    hackathons: ['My Hackathons', 'Full list of every hackathon you are tracking.'],
    calendar: ['Calendar', 'All registration and submission deadlines in order.'],
    teams: ['Teams', 'Manage team sizes, roles, and collaboration notes.'],
    saved: ['Saved', 'Bookmarked hackathons to revisit later.'],
    settings: ['Settings', 'Update your profile or export your hackathon data.']
  };
  const [title, sub] = titles[viewName] || titles.dashboard;
  document.getElementById('pageTitle').textContent = title;
  document.getElementById('pageSubtitle').textContent = sub;

  document.querySelectorAll('.nav-item, .bottom-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  closeMobileDrawer();
}

function setFilter(filterVal) {
  currentFilter = filterVal;
  currentPage = 1;
  document.querySelectorAll('#desktopFilterChips .chip, #mobileFilterChips .chip, #allViewFilterChips .chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.filter === filterVal);
  });
  renderDashboardTable();
  renderSecondaryViews();
}

function openModal(hackathon = null) {
  const backdrop = document.getElementById('hackathonModalBackdrop');
  const form = document.getElementById('hackathonForm');
  form.reset();

  if (hackathon) {
    document.getElementById('modalTitleText').textContent = 'Edit Hackathon';
    document.getElementById('editHackathonId').value = hackathon.id;
    document.getElementById('inputName').value = hackathon.name;
    document.getElementById('inputPlatform').value = hackathon.platform;
    document.getElementById('inputMode').value = hackathon.mode;
    document.getElementById('inputRegDeadline').value = hackathon.regDeadline || '';
    document.getElementById('inputSubDeadline').value = hackathon.subDeadline || '';
    document.getElementById('inputTeamType').value = hackathon.teamType || 'Team';
    document.getElementById('inputTeamSize').value = hackathon.teamSize || 1;
    document.getElementById('inputLink').value = hackathon.link || '';
    document.getElementById('inputNotes').value = hackathon.notes || '';
    setModalStatus(hackathon.status);
  } else {
    document.getElementById('modalTitleText').textContent = 'Add Hackathon';
    document.getElementById('editHackathonId').value = '';
    setModalStatus('Upcoming');
  }

  backdrop.hidden = false;
  document.getElementById('inputName').focus();
}

function closeModal() {
  document.getElementById('hackathonModalBackdrop').hidden = true;
}

function setModalStatus(status) {
  modalSelectedStatus = status;
  document.querySelectorAll('#modalStatusChips .chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.status === status);
  });
}

function openMobileDrawer() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('drawerBackdrop').hidden = false;
}

function closeMobileDrawer() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('drawerBackdrop').hidden = true;
}

// Event Listeners
document.querySelectorAll('#sidebarNav .nav-item, #bottomNav .bottom-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.getElementById('mobileMenuBtn').addEventListener('click', openMobileDrawer);
document.getElementById('drawerBackdrop').addEventListener('click', closeMobileDrawer);

['desktopFilterChips', 'mobileFilterChips', 'allViewFilterChips'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip) setFilter(chip.dataset.filter);
  });
});

function handleSearchInput(val) {
  searchQuery = val;
  currentPage = 1;
  document.getElementById('searchInput').value = val;
  document.getElementById('mobileSearchInput').value = val;
  renderDashboardTable();
  renderSecondaryViews();
}

document.getElementById('searchInput').addEventListener('input', (e) => handleSearchInput(e.target.value));
document.getElementById('mobileSearchInput').addEventListener('input', (e) => handleSearchInput(e.target.value));

document.getElementById('prevPageBtn').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage -= 1;
    renderDashboardTable();
  }
});

document.getElementById('nextPageBtn').addEventListener('click', () => {
  const totalPages = Math.ceil(getFilteredHackathons().length / PAGE_SIZE);
  if (currentPage < totalPages) {
    currentPage += 1;
    renderDashboardTable();
  }
});

document.getElementById('openAddModalBtn').addEventListener('click', () => openModal());
document.getElementById('mobileAddModalBtn').addEventListener('click', () => openModal());
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
document.getElementById('hackathonModalBackdrop').addEventListener('click', (e) => {
  if (e.target.id === 'hackathonModalBackdrop') closeModal();
});

document.getElementById('modalStatusChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (chip) setModalStatus(chip.dataset.status);
});

document.getElementById('hackathonForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editHackathonId').value;
  const teamType = document.getElementById('inputTeamType').value;
  const rawSize = Number(document.getElementById('inputTeamSize').value);

  const payload = {
    id: editId || `h_${Date.now()}`,
    name: document.getElementById('inputName').value.trim(),
    platform: document.getElementById('inputPlatform').value,
    mode: document.getElementById('inputMode').value,
    duration: '36 hrs',
    regDeadline: document.getElementById('inputRegDeadline').value,
    subDeadline: document.getElementById('inputSubDeadline').value,
    teamType,
    teamSize: teamType === 'Solo' ? 1 : Math.max(1, rawSize || 2),
    status: modalSelectedStatus,
    link: document.getElementById('inputLink').value.trim(),
    notes: document.getElementById('inputNotes').value.trim(),
    saved: false
  };

  if (editId) {
    const idx = hackathons.findIndex((h) => h.id === editId);
    if (idx !== -1) {
      payload.saved = hackathons[idx].saved;
      payload.duration = hackathons[idx].duration;
      hackathons[idx] = payload;
    }
  } else {
    hackathons.unshift(payload);
  }

  saveHackathons();
  renderAll();
  closeModal();
});

// Context Menu for table row actions
const contextMenu = document.getElementById('rowContextMenu');

document.addEventListener('click', (e) => {
  const menuBtn = e.target.closest('[data-menu-id]');
  if (menuBtn) {
    e.stopPropagation();
    contextMenuTargetId = menuBtn.dataset.menuId;
    const rect = menuBtn.getBoundingClientRect();
    contextMenu.style.top = `${Math.min(window.innerHeight - 160, rect.bottom + 4)}px`;
    contextMenu.style.left = `${Math.max(12, rect.right - 160)}px`;
    contextMenu.hidden = false;
    return;
  }

  if (!e.target.closest('#rowContextMenu')) {
    contextMenu.hidden = true;
  }
});

contextMenu.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn || !contextMenuTargetId) return;

  const idx = hackathons.findIndex((h) => h.id === contextMenuTargetId);
  if (idx === -1) return;

  const action = btn.dataset.action;
  if (action === 'edit') {
    openModal(hackathons[idx]);
  } else if (action === 'toggle-save') {
    hackathons[idx].saved = !hackathons[idx].saved;
    saveHackathons();
    renderAll();
  } else if (action === 'status-next') {
    const order = ['Upcoming', 'In Progress', 'Submitted', 'Won'];
    const next = order[(order.indexOf(hackathons[idx].status) + 1) % order.length];
    hackathons[idx].status = next;
    saveHackathons();
    renderAll();
  } else if (action === 'delete') {
    hackathons.splice(idx, 1);
    saveHackathons();
    renderAll();
  }

  contextMenu.hidden = true;
});

// Settings Form
document.getElementById('settingsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  profile.name = document.getElementById('settingName').value.trim() || 'Your Name';
  profile.role = document.getElementById('settingRole').value.trim() || 'Participant';
  saveProfile();
  renderProfile();
});

document.getElementById('exportDataBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(hackathons, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hacktrack-export.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('resetDataBtn').addEventListener('click', () => {
  hackathons = structuredClone(DEFAULT_HACKATHONS);
  saveHackathons();
  renderAll();
});

// Initialize
renderAll();
