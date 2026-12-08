<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import Dashboard from './screens/Dashboard/Screen.vue';
import Clients from './screens/Clients/Screen.vue';
import Calendar from './screens/Calendar/Screen.vue';
import Projects from './screens/Projects/Screen.vue';
import ProjectsTable from './screens/ProjectsTable/Screen.vue';
import Files from './screens/Files/Screen.vue';
import ProjectFiles from './screens/ProjectFiles/Screen.vue';
import ProjectDetails from './screens/ProjectDetails/Screen.vue';
import Messages from './screens/Messages/Screen.vue';
import Invoices from './screens/Invoices/Screen.vue';
import ActionDialog from './ActionDialog.vue';
import WorkspaceMenu from './WorkspaceMenu.vue';
import WorkspaceIcon from './WorkspaceIcon.vue';
import { forms, recordSummary, sampleClients, sampleProjects } from './actions.js';

const pages = {
  dashboard: Dashboard, clients: Clients, calendar: Calendar, projects: Projects,
  'projects/table': ProjectsTable, files: Files, 'files/medilink': ProjectFiles,
  'projects/medilink': ProjectDetails, messages: Messages, invoices: Invoices,
};
const currentPath = () => {
  const path = location.hash.replace(/^#\/?/, '');
  return Object.hasOwn(pages, path) ? path : 'dashboard';
};
const route = ref(currentPath());
const screen = computed(() => pages[route.value]);
const canvas = ref();
const menu = ref(null);
const dropdown = ref(null);
const toast = ref(null);
const activity = ref([]);
const themeChoice = ref('light');
const navOpen = ref(false);
const recordsHost = ref(null);
const storageKey = 'clienthub-local-records-v1';
const records = ref(readRecords());
const clients = computed(() => [...new Set([...sampleClients, ...records.value.filter((item) => item.kind === 'client').map((item) => item.name)])]);
const projects = computed(() => [...new Set([...sampleProjects, ...records.value.filter((item) => item.kind === 'project').map((item) => item.name)])]);
const visibleRecords = computed(() => records.value.filter((item) => {
  if (route.value === 'projects/medilink' || route.value === 'dashboard') return false;
  if (route.value === 'files/medilink') return item.kind === 'file' && item.project === sampleProjects[0];
  return forms[item.kind]?.route === route.value.split('/')[0];
}));
const recordHeading = computed(() => ({ projects: 'New projects', clients: 'New clients', calendar: 'New events', files: 'Files from this device', messages: 'Message drafts', invoices: 'Invoice drafts' })[route.value.split('/')[0]]);
const replies = [];
let toastTimer;
let activeTrigger;
let noticeId = 0;
let query = '';
let filter = '';
let replyField;
let conversation = 'Sara Kim';
let refreshCalendar;

function readRecords() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

const byName = (name, root = canvas.value) => root.querySelector('[data-name="' + name + '"]');
const children = (element) => element ? [...element.children] : [];
const byId = (id) => canvas.value.querySelector('[data-node-id="' + id + '"]');
const label = (element) => (element?.textContent ?? '').trim();
const go = (path) => { location.hash = '/' + path; };
const interactions = new WeakMap();

function bind(element, action, name) {
  if (!element) return;
  element.tabIndex = 0;
  element.setAttribute('role', 'button');
  if (name) element.setAttribute('aria-label', name);
  interactions.set(element, action);
}

function link(element, path, name) {
  bind(element, () => go(path), name);
}

function activate(event) {
  const element = event.target.closest('[role="button"]');
  const action = interactions.get(element);
  if (action) {
    event.preventDefault();
    if (dropdown.value?.anchor === element) {
      closeDropdown(true);
      return;
    }
    activeTrigger = element;
    try { action(); } finally { activeTrigger = undefined; }
  }
}

function keydown(event) {
  if (!event.target.matches('[role="button"]')) return;
  if (['Enter', ' '].includes(event.key) || (event.key === 'ArrowDown' && event.target.getAttribute('aria-haspopup') === 'menu')) activate(event);
}

function theme(value) {
  themeChoice.value = value;
  document.documentElement.dataset.theme = value;
  localStorage.setItem('clienthub-theme', value);
  if (canvas.value) {
    byName('Use Light mode')?.setAttribute('aria-pressed', String(value === 'light'));
    byName('Use Dark mode')?.setAttribute('aria-pressed', String(value === 'dark'));
  }
}

function pauseToast() {
  clearTimeout(toastTimer);
}

function dismissToast() {
  pauseToast();
  toast.value = null;
}

function scheduleToastDismiss() {
  pauseToast();
  toastTimer = setTimeout(dismissToast, 6000);
}

function notify(title, detail = '', tone = 'info') {
  const notice = { id: ++noticeId, title, detail, tone };
  toast.value = notice;
  activity.value = [notice, ...activity.value].slice(0, 4);
  scheduleToastDismiss();
}

function closeDropdown(restoreFocus = false) {
  const anchor = dropdown.value?.anchor;
  if (!anchor) return;
  anchor.setAttribute('aria-expanded', 'false');
  anchor.removeAttribute('aria-controls');
  dropdown.value = null;
  if (restoreFocus && anchor.isConnected) anchor.focus({ preventScroll: true });
}

function options(title, choices = [], detail = '', config = {}) {
  if (activeTrigger && choices.length) {
    closeDropdown();
    activeTrigger.setAttribute('aria-haspopup', 'menu');
    activeTrigger.setAttribute('aria-expanded', 'true');
    activeTrigger.setAttribute('aria-controls', 'workspace-menu');
    dropdown.value = { title, choices, detail, anchor: activeTrigger, ...config };
    return;
  }
  closeDropdown();
  menu.value = { title, choices, detail };
}

function bindDropdown(element, action, name) {
  bind(element, action, name);
  element?.setAttribute('aria-haspopup', 'menu');
  element?.setAttribute('aria-expanded', 'false');
}

function openForm(kind, defaults = {}, recordId) {
  menu.value = { kind, defaults, recordId };
}

function saveRecord(form, data, files) {
  const kind = menu.value.kind;
  const recordId = menu.value.recordId;
  const newRecords = kind === 'file'
    ? files.map((file) => ({ ...data, kind, name: file.name, url: URL.createObjectURL(file), id: crypto.randomUUID() }))
    : [{ ...data, kind, id: recordId || crypto.randomUUID() }];
  records.value = [...newRecords, ...records.value.filter((record) => record.id !== recordId)];
  try {
    localStorage.setItem(storageKey, JSON.stringify(records.value.filter((record) => record.kind !== 'file')));
    const title = recordId ? 'Changes saved' : ({ project: 'Project created', client: 'Client added', event: 'Event created', file: 'Files added' })[kind] || 'Draft saved';
    const detail = kind === 'file' ? files.length + (files.length === 1 ? ' file available' : ' files available') + ' for this session.' : data.name;
    notify(title, detail, 'success');
  } catch {
    notify('Saved for this session', 'Browser storage is unavailable.');
  }
  menu.value = null;
  if (kind === 'event') refreshCalendar?.(data.date);
  if (route.value.split('/')[0] !== form.route) go(form.route);
}

function showRecord(record) {
  const choices = record.kind === 'file' ? [['Download file', () => {
    const link = document.createElement('a');
    link.href = record.url;
    link.download = record.name;
    link.click();
  }]] : [['Edit ' + (['invoice', 'message'].includes(record.kind) ? 'draft' : record.kind), () => openForm(record.kind, record, record.id)]];
  const detail = [recordSummary(record), record.description || record.body].filter(Boolean).join('\n\n');
  options(record.name, choices, detail);
}

function setUpSearch() {
  const inputContainer = byName('Input container');
  const placeholder = inputContainer?.querySelector('p');
  if (!placeholder) return;
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = label(placeholder);
  input.setAttribute('aria-label', input.placeholder.replace(/[.…]+$/, ''));
  input.className = 'text-[14px]';
  placeholder.replaceWith(input);

  const filterBar = ['Status filters', 'Access filters', 'Payment status filters', 'Conversation filters']
    .map((name) => byName(name)).find(Boolean);
  let rows = [];
  if (route.value === 'clients') rows = [...canvas.value.querySelectorAll('[data-name="Clients / Directory row"]')];
  if (route.value.startsWith('projects')) {
    rows = ['Project row 1', 'Project row 2'].flatMap((name) => children(byName(name)))
      .filter((item) => item.querySelector('[data-name="Project health"]'));
    if (route.value.endsWith('/table')) {
      rows = children(byName('Project table')).filter((item) => item.querySelector('[data-name="Health badge"]'));
    }
  }
  if (route.value.startsWith('files')) rows = children(byName('Recent files')).filter((item) => item.querySelector('[data-name="Access badge"]'));
  if (route.value === 'invoices') rows = children(byName('Invoice table')).filter((item) => item.querySelector('[data-name="Payment badge"]'));
  if (route.value === 'messages') rows = children(byName('Conversations'));
  rows.forEach((item) => { item.dataset.filterRow = ''; });
  const tableName = { clients: 'Client directory', 'projects/table': 'Project table', files: 'Recent files', 'files/medilink': 'Recent files', invoices: 'Invoice table' }[route.value];
  if (tableName) {
    const table = byName(tableName);
    const header = byName('Column headers', table) || byName('Column headings', table);
    const columns = children(header).map(label);
    const kind = route.value.split('/')[0];
    header.dataset.tableLine = kind;
    header.dataset.tableHead = '';
    for (const row of rows) {
      row.dataset.tableLine = kind;
      children(row).forEach((cell, index) => { cell.dataset.columnLabel = columns[index] || ''; });
    }
  }

  function apply() {
    let count = 0;
    for (const item of rows) {
      const matchesStatus = !filter || (filter === 'unread'
        ? ['Liam Roberts', 'Maya Chen'].includes(item.dataset.name) && item.dataset.read !== 'true'
        : label(item.querySelector('[data-name="Badge"], [data-name="Project health"], [data-name="Health badge"], [data-name="Access badge"], [data-name="Payment badge"], [id^="node-18_"]')).toLowerCase() === filter);
      const visible = matchesStatus && label(item).toLowerCase().includes(query);
      item.dataset.filterHidden = String(!visible);
      if (item.nextElementSibling?.dataset.name === 'Row divider') item.nextElementSibling.dataset.filterHidden = String(!visible);
      if (visible) count++;
    }
    const countText = byName('Portfolio heading')?.querySelector('p:last-child');
    if (countText && countText !== byName('Portfolio heading').firstElementChild) countText.textContent = count + ' projects shown';
  }

  input.addEventListener('input', () => {
    query = input.value.trim().toLowerCase();
    apply();
  });
  const buttons = children(filterBar);
  for (const button of buttons) {
    bind(button, () => {
      const text = label(button).replace(/\s*\d+$/, '').toLowerCase();
      filter = text.startsWith('all') ? '' : text;
      buttons.forEach((item) => { item.dataset.filterSelected = String(item === button); });
      apply();
    });
  }
}

function setUpMessages() {
  const people = children(byName('Conversations'));
  const timeline = byName('Conversation timeline');
  const originalTimeline = [...timeline.childNodes].map((node) => node.cloneNode(true));
  const contacts = { 'Sara Kim': 'Medilink', 'Liam Roberts': 'Aura Studio', 'Maya Chen': 'Lumino Tech', 'Noah Williams': 'Rejuvera', 'Olivia Park': 'Northstar Labs', 'Jamie Lee': 'Client' };
  function showReplies() {
    for (const reply of timeline.querySelectorAll('.local-reply')) reply.remove();
    for (const message of replies.filter((item) => item.recipient === conversation)) {
      const paragraph = document.createElement('p');
      paragraph.className = 'local-reply';
      paragraph.textContent = message.text;
      timeline.append(paragraph);
    }
    timeline.scrollTop = timeline.scrollHeight;
  }
  for (const person of people) {
    bind(person, () => {
      conversation = person.dataset.name;
      person.dataset.read = 'true';
      people.forEach((option) => { option.dataset.conversationSelected = String(option === person); });
      const identity = byName('Client identity');
      const details = identity.querySelectorAll('p');
      if (details.length >= 3) {
        details[0].textContent = conversation.split(' ').map((name) => name[0]).join('');
        details[1].textContent = conversation;
        details[2].textContent = contacts[conversation];
      }
      byName('Linked project').hidden = conversation !== 'Sara Kim';
      byName('Linked project').style.display = conversation === 'Sara Kim' ? '' : 'none';
      timeline.replaceChildren();
      if (conversation === 'Sara Kim') {
        timeline.append(...originalTimeline.map((node) => node.cloneNode(true)));
        bind(byName('Download attachment'), () => notify('The attachment is unavailable in this demo.'));
      } else {
        const preview = document.createElement('p');
        preview.className = 'local-reply';
        preview.textContent = label(byName('Preview and unread', person));
        timeline.append(preview);
        timeline.firstElementChild.className = 'mx-4 my-3 w-fit rounded-xl bg-[var(--surface-secondary)] p-3 text-sm';
      }
      showReplies();
    });
  }
  replyField = document.createElement('textarea');
  replyField.rows = 1;
  replyField.placeholder = 'Write a reply…';
  replyField.setAttribute('aria-label', 'Write a reply');
  byName('Reply field').querySelector('p').replaceWith(replyField);
  const send = byName('Send reply');
  function sendReply() {
    const text = replyField.value.trim();
    if (!text) return;
    replies.push({ recipient: conversation, text });
    replyField.value = '';
    replyField.dispatchEvent(new Event('input'));
    showReplies();
  }
  bind(send, sendReply, 'Send reply');
  replyField.addEventListener('input', () => {
    const enabled = Boolean(replyField.value.trim());
    send.style.background = enabled ? 'var(--action-primary)' : '';
    send.setAttribute('aria-disabled', String(!enabled));
    send.querySelector('p')?.style.setProperty('color', enabled ? 'white' : '');
  });
  replyField.dispatchEvent(new Event('input'));
  replyField.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendReply();
    }
  });
  bind(byName('Download attachment'), () => notify('The attachment is unavailable in this demo.'));
  showReplies();
}

function setUpCalendar() {
  const heading = byName('Month controls').querySelector('p');
  const selectedHeading = byName('Selected day heading').querySelector('p:last-child');
  const agenda = byName('Day agenda');
  const grid = byName('Calendar grid');
  const originalGrid = [...grid.childNodes].map((node) => node.cloneNode(true));
  const originalAgenda = [...agenda.childNodes].map((node) => node.cloneNode(true));
  const events = new Map();
  let date = new Date(2024, 6, 16);
  let view = 'Month';

  function showAgenda() {
    selectedHeading.textContent = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const isDemoMonth = date.getFullYear() === 2024 && date.getMonth() === 6;
    if (isDemoMonth && date.getDate() === 16) {
      agenda.replaceChildren(...originalAgenda.map((node) => node.cloneNode(true)));
    } else {
      const eventNames = isDemoMonth ? events.get(date.getDate()) ?? [] : [];
      const rows = (eventNames.length ? eventNames : ['No events scheduled']).map((name) => {
        const row = document.createElement('p');
        row.className = 'p-3 text-sm text-slate-600';
        row.textContent = name;
        return row;
      });
      agenda.replaceChildren(...rows);
    }
    const dateKey = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    const planned = records.value.filter((record) => record.kind === 'event' && record.date === dateKey);
    if (planned.length && !agenda.querySelector('[data-name]')) {
      const empty = [...agenda.children].find((row) => label(row) === 'No events scheduled');
      empty?.remove();
    }
    for (const event of planned) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'rounded-lg px-3 py-2 text-left text-sm text-[color:var(--action-label)]';
      row.textContent = event.time + ' · ' + event.name;
      row.addEventListener('click', () => showRecord(event));
      agenda.append(row);
    }
  }

  function wireDemoMonth() {
    for (const week of children(grid)) {
      for (const cell of children(week)) {
        const day = Number(cell.querySelector('p')?.textContent);
        if (!day || cell.dataset.name?.startsWith('August')) continue;
        const names = [...cell.querySelectorAll('p')].slice(1).map(label);
        events.set(day, names);
        bind(cell, () => {
          date = new Date(2024, 6, day);
          grid.querySelector('[data-selected-day]')?.removeAttribute('data-selected-day');
          cell.dataset.selectedDay = '';
          showAgenda();
        }, 'July ' + day + (names.length ? ', ' + names.join(', ') : ''));
      }
    }
  }

  function renderCalendar() {
    heading.textContent = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const demoMonth = date.getFullYear() === 2024 && date.getMonth() === 6;
    byName('Weekday headings').style.display = view === 'Day' ? 'none' : '';
    if (demoMonth && view === 'Month') {
      grid.replaceChildren(...originalGrid.map((node) => node.cloneNode(true)));
      wireDemoMonth();
    } else {
      const first = view === 'Month' ? new Date(date.getFullYear(), date.getMonth(), 1) : new Date(date);
      if (view !== 'Day') first.setDate(first.getDate() - (first.getDay() + 6) % 7);
      const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
      const offset = (new Date(date.getFullYear(), date.getMonth(), 1).getDay() + 6) % 7;
      const count = view === 'Month' ? Math.ceil((lastDay + offset) / 7) * 7 : view === 'Week' ? 7 : 1;
      const cells = Array.from({ length: count }, (_, index) => {
        const day = new Date(first);
        day.setDate(first.getDate() + index);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'calendar-day';
        cell.textContent = String(day.getDate());
        if (day.toDateString() === date.toDateString()) cell.dataset.selectedDay = '';
        cell.setAttribute('aria-label', day.toLocaleDateString('en-US', { dateStyle: 'full' }));
        cell.addEventListener('click', () => { date = day; renderCalendar(); });
        return cell;
      });
      const layout = document.createElement('div');
      layout.className = 'calendar-grid';
      layout.style.gridTemplateColumns = view === 'Day' ? '1fr' : 'repeat(7, 1fr)';
      layout.append(...cells);
      grid.replaceChildren(layout);
    }
    showAgenda();
  }

  function step(direction) {
    if (view === 'Month') date = new Date(date.getFullYear(), date.getMonth() + direction, 1);
    else date.setDate(date.getDate() + direction * (view === 'Week' ? 7 : 1));
    renderCalendar();
  }
  wireDemoMonth();
  showAgenda();
  refreshCalendar = (dateKey) => {
    const [year, month, day] = dateKey.split('-').map(Number);
    date = new Date(year, month - 1, day);
    renderCalendar();
  };
  bind(byName('Previous month'), () => step(-1), 'Previous period');
  bind(byName('Next month'), () => step(1), 'Next period');
  bind(byName('Today'), () => { date = new Date(); renderCalendar(); });
  const views = children(byName('Calendar views'));
  // Mark the initial active view (Month)
  for (const button of views) button.dataset.filterSelected = String(button.dataset.name === view);
  for (const option of views) {
    bind(option, () => {
      view = option.dataset.name;
      for (const button of views) button.dataset.filterSelected = String(button === option);
      renderCalendar();
    });
  }

  // Calendar visibility checkboxes
  const visibilityStorageKey = 'clienthub-calendar-visibility-v1';
  const allCategories = ['client-meetings', 'deadlines', 'focus-time', 'personal'];
  const hiddenCategories = new Set(
    JSON.parse(localStorage.getItem(visibilityStorageKey) || '[]')
  );

  const categoryNames = {
    'client-meetings': 'Client meetings',
    'deadlines': 'Deadlines',
    'focus-time': 'Focus time',
    'personal': 'Personal',
  };

  // Match checkbox tick color to the event pill color for each category
  const categoryColors = {
    'client-meetings': '#6A59F8', // purple — matches --primary-50/100 pills
    'deadlines':       '#F87171', // red    — matches feedback-error-surface pills
    'focus-time':      '#527DF2', // blue   — matches #edf3ff pills
    'personal':        '#22C55E', // green  — matches feedback-success-surface pills
  };

  function applyVisibility() {
    for (const el of canvas.value.querySelectorAll('[data-category]')) {
      el.style.display = hiddenCategories.has(el.dataset.category) ? 'none' : '';
    }
    localStorage.setItem(visibilityStorageKey, JSON.stringify([...hiddenCategories]));
  }

  const visibilityRows = {
    'client-meetings': byName('Client meetings'),
    'deadlines': byName('Deadlines'),
    'focus-time': byName('Focus time'),
    'personal': byName('Personal'),
  };

  for (const category of allCategories) {
    const row = visibilityRows[category];
    if (!row) continue;
    const control = row.querySelector('[data-node-id="18:88"]');
    const checkIcon = control?.querySelector('[data-node-id="18:89"]');
    const isHidden = hiddenCategories.has(category);
    const color = categoryColors[category];

    // Set initial visual state
    if (control) control.style.background = isHidden ? 'var(--border-subtle)' : color;
    if (checkIcon) checkIcon.style.display = isHidden ? 'none' : '';

    bind(row, () => {
      const nowHidden = hiddenCategories.has(category);
      if (nowHidden) {
        hiddenCategories.delete(category);
      } else {
        hiddenCategories.add(category);
      }
      const ctrl = row.querySelector('[data-node-id="18:88"]');
      const icon = ctrl?.querySelector('[data-node-id="18:89"]');
      if (ctrl) ctrl.style.background = hiddenCategories.has(category) ? 'var(--border-subtle)' : color;
      if (icon) icon.style.display = hiddenCategories.has(category) ? 'none' : '';
      applyVisibility();
    }, categoryNames[category]);
  }

  applyVisibility();
}

function connectScreen() {
  query = '';
  filter = '';
  conversation = 'Sara Kim';
  refreshCalendar = undefined;
  const nav = byName('Navigation links');
  const logo = byName('Dashboard Navbar').firstElementChild;
  const darkLogo = document.createElement('img');
  logo.classList.add('workspace-logo');
  logo.setAttribute('role', 'img');
  logo.setAttribute('aria-label', 'Flowly');
  darkLogo.src = import.meta.env.BASE_URL + 'assets/flowly-dark.svg';
  darkLogo.className = 'workspace-logo-dark';
  darkLogo.alt = '';
  logo.append(darkLogo);
  const sidebar = byName('Flowly / Dashboard Sidebar');
  sidebar.id = 'workspace-navigation';
  for (const name of ['Dashboard', 'Clients', 'Projects', 'Calendar', 'Files', 'Messages', 'Invoices']) {
    const item = [...nav.querySelectorAll('p')].find((node) => label(node) === name);
    const link = item?.parentElement;
    if (!link) continue;
    bind(link, () => { navOpen.value = false; go(name.toLowerCase()); }, name);
    if (route.value.split('/')[0] === name.toLowerCase()) link.setAttribute('aria-current', 'page');
    const icon = link.querySelector('img');
    if (icon) {
      const slot = link.firstElementChild;
      slot.classList.add('sidebar-link-icon');
      slot.style.setProperty('--sidebar-icon-image', `url("${icon.src}")`);
    }
  }
  const content = sidebar.parentElement.lastElementChild;
  const host = document.createElement('div');
  host.className = 'w-full min-w-0 empty:hidden';
  content.firstElementChild.after(host);
  recordsHost.value = host;
  for (const [kind, form] of Object.entries(forms)) {
    bind(byName(form.title), () => openForm(kind, route.value === 'files/medilink' ? { project: sampleProjects[0] } : {}), form.title);
  }
  const settings = [...sidebar.querySelectorAll('p')].find((item) => label(item) === 'Settings');
  bindDropdown(settings?.parentElement, () => options('Appearance', [
    ['Light mode', () => theme('light'), 'sun'], ['Dark mode', () => theme('dark'), 'moon'],
  ], 'Choose how your workspace looks on this device.'), 'Settings');
  const links = {
    'Messages button': 'messages', 'Cards view': 'projects', 'Table view': 'projects/table',
    'Back to Projects': 'projects', 'Back to Files': 'files', 'Open project files': 'files/medilink',
    'Open project folder': 'files/medilink', 'Open Medilink project': 'projects/medilink',
  };
  for (const [name, path] of Object.entries(links)) link(byName(name), path, name);
  bind(byName('Use Light mode'), () => theme('light'), 'Use light mode');
  bind(byName('Use Dark mode'), () => theme('dark'), 'Use dark mode');
  byName('Use Light mode')?.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'light'));
  byName('Use Dark mode')?.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
  bindDropdown(byName('Notifications button'), () => options('Notifications', [
    ['Open messages', () => go('messages'), 'message'], ['View calendar', () => go('calendar'), 'calendar'],
  ], activity.value.length ? '' : 'No new activity in this session', { activity: activity.value }), 'Notifications');
  bindDropdown(byName('User profile'), () => options('Alex Morgan', [
    [themeChoice.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode', () => theme(themeChoice.value === 'dark' ? 'light' : 'dark'), themeChoice.value === 'dark' ? 'sun' : 'moon'],
    ['Open messages', () => go('messages'), 'message'],
  ], 'Workspace admin', { avatar: 'AM' }), 'Your profile');
  if (route.value === 'dashboard') {
    link(byId('223:7569'), 'projects', 'View all projects');
    link(byId('223:7752'), 'calendar', 'View calendar');
    link(byId('224:8188')?.parentElement, 'invoices', 'View all invoices');
    link(byId('223:7596'), 'projects/medilink', 'Open Medilink Website Redesign');
    bindDropdown(byName('Button/Primary'), () => options('Create', Object.entries(forms).map(([kind, form]) => [
      form.title, () => openForm(kind), kind,
    ])), 'Create');
  }
  if (['projects', 'projects/table', 'files'].includes(route.value)) {
    link(byName('Medilink Website Redesign'), route.value === 'files' ? 'files/medilink' : 'projects/medilink');
  }
  setUpSearch();
  if (route.value === 'messages') setUpMessages();
  if (route.value === 'calendar') setUpCalendar();
  if (['projects', 'projects/table'].includes(route.value)) {
    for (const row of canvas.value.querySelectorAll('[data-filter-row]')) {
      const name = row.dataset.name;
      const details = ['Project identity', 'Client', 'Project health', 'Health badge', 'Next milestone', 'Deadline', 'Due date']
        .map((key) => label(byName(key, row))).filter(Boolean).join(' · ');
      const showProject = () => options(name, [
        ...(name === sampleProjects[0] ? [['Open project', () => go('projects/medilink')], ['Open project files', () => go('files/medilink')]] : []),
        ['Schedule an event', () => openForm('event', { name: name + ' meeting' })],
        ['Add project files', () => openForm('file', { project: name })],
      ], details);
      if (name !== sampleProjects[0]) bind(row, showProject, 'Open ' + name);
      bindDropdown(byName('Icon/MoreHorizontal', row), showProject, 'Actions for ' + name);
    }
  }
  if (route.value.startsWith('files')) {
    for (const row of canvas.value.querySelectorAll('[data-filter-row]')) {
      const name = row.dataset.name;
      const detail = ['File details', 'Project', 'Access badge', 'Modified'].map((key) => label(byName(key, row))).filter(Boolean).join(' · ');
      bind(byName('Icon/MoreHorizontal', row), () => options(name, [], detail), 'Details for ' + name);
      bind(byName('Icon/Download', row), () => options(name, [], 'This file is a sample entry. Files added from your device can be downloaded during this session.'), 'Download ' + name);
    }
    for (const folder of children(byName('Folders'))) {
      if (route.value === 'files' && folder.dataset.name === sampleProjects[0]) continue;
      const name = folder.dataset.name;
      const project = route.value === 'files/medilink' ? sampleProjects[0] : name;
      bind(folder, () => options(name, [
        ['Add files', () => openForm('file', { project })],
      ], label(byName('Folder identity', folder))), 'Open ' + name);
    }
  }
  for (const button of canvas.value.querySelectorAll('[data-name="Client actions"]')) {
    const row = button.closest('[data-filter-row]');
    const name = label(byName('Identity', row)?.querySelector('p'));
    const contact = children(byName('Primary contact', row)).map(label).join(' · ');
    bindDropdown(button, () => options(name, [
      ['New project', () => openForm('project', { client: name }), 'project'],
      ['New message', () => openForm('message', { client: name }), 'message'],
      ['New invoice', () => openForm('invoice', { client: name }), 'invoice'],
    ], contact), 'Actions for ' + name);
  }
  for (const button of canvas.value.querySelectorAll('[data-name="Send reminder"]')) {
    const row = button.closest('[data-filter-row]');
    const invoice = row?.dataset.name;
    const client = row && label(byName('Client', row));
    bind(button, () => openForm('message', {
      client, name: 'Payment reminder for ' + invoice,
      body: 'Hi, a quick reminder that invoice ' + invoice + ' is awaiting payment. Please let me know if you need a copy or have any questions.',
    }), 'Draft payment reminder for ' + invoice);
  }
  if (route.value === 'invoices') {
    for (const row of canvas.value.querySelectorAll('[data-filter-row]')) {
      const detail = ['Client', 'Issued', 'Due date', 'Amount', 'Payment badge'].map((key) => label(byName(key, row))).filter(Boolean).join(' · ');
      bind(byName('Icon/MoreHorizontal', row), () => options(row.dataset.name, [], detail), 'Details for ' + row.dataset.name);
    }
  }
  for (const option of canvas.value.querySelectorAll('[data-name="Milestone status"]')) {
    bindDropdown(option, () => options('Milestone status', ['Not started', 'Awaiting client', 'Completed'].map((status) => [
      status, () => { option.querySelector('p').textContent = status; notify('Milestone updated', status, 'success'); },
    ])));
  }
}

const onRouteChange = () => { route.value = currentPath(); };
watch(route, async () => {
  menu.value = null;
  closeDropdown();
  navOpen.value = false;
  recordsHost.value = null;
  await nextTick();
  window.scrollTo(0, 0);
  connectScreen();
});
onMounted(() => {
  theme(localStorage.getItem('clienthub-theme') || 'light');
  window.addEventListener('hashchange', onRouteChange);
  connectScreen();
});
onUnmounted(() => {
  window.removeEventListener('hashchange', onRouteChange);
  clearTimeout(toastTimer);
  for (const record of records.value) if (record.url) URL.revokeObjectURL(record.url);
});
</script>

<template>
  <main ref="canvas" class="screen-scroll" :data-nav-open="navOpen" @click="activate" @keydown="keydown">
    <component :is="screen" :key="route" />
    <button class="mobile-nav-toggle" type="button" :aria-expanded="navOpen" aria-controls="workspace-navigation" aria-label="Workspace navigation" @click="navOpen = !navOpen">
      <span aria-hidden="true">{{ navOpen ? '×' : '☰' }}</span>
    </button>
  </main>
  <Teleport v-if="recordsHost && visibleRecords.length" :to="recordsHost">
    <section class="local-records">
      <h2>{{ recordHeading }}</h2>
      <ul>
        <li v-for="record in visibleRecords" :key="record.id">
          <button type="button" @click="showRecord(record)"><strong>{{ record.name }}</strong><span>{{ recordSummary(record) }}</span></button>
        </li>
      </ul>
    </section>
  </Teleport>
  <ActionDialog v-if="menu" :key="menu.kind || menu.title" :content="menu" :clients="clients" :projects="projects" @close="menu = null" @save="saveRecord" />
  <WorkspaceMenu v-if="dropdown" :content="dropdown" @close="closeDropdown" />
  <div class="toast-region">
    <Transition name="toast" mode="out-in">
      <div v-if="toast" :key="toast.id" class="workspace-toast" :data-tone="toast.tone" @pointerenter="pauseToast" @pointerleave="scheduleToastDismiss" @focusin="pauseToast" @focusout="scheduleToastDismiss">
        <span class="toast-icon"><WorkspaceIcon :name="toast.tone === 'success' ? 'check' : 'info'" /></span>
        <div class="toast-copy" role="status"><strong>{{ toast.title }}</strong><p v-if="toast.detail">{{ toast.detail }}</p></div>
        <button type="button" class="toast-close" aria-label="Dismiss notification" @click="dismissToast"><WorkspaceIcon name="close" /></button>
      </div>
    </Transition>
  </div>
</template>
