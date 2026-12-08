const field = (name, label, type = 'text', options = {}) => ({ name, label, type, ...options });
const client = field('client', 'Client', 'client');

export const forms = {
  project: {
    title: 'New project', submit: 'Create project', route: 'projects',
    detail: 'Add the client, due date, and next milestone.',
    fields: [
      field('name', 'Project name', 'text', { placeholder: 'e.g. Website redesign', wide: true }),
      client, field('due', 'Due date', 'date'),
      field('milestone', 'Next milestone', 'text', { placeholder: 'e.g. Kickoff and discovery', wide: true }),
      field('description', 'Project brief', 'textarea', { optional: true, wide: true }),
    ],
  },
  client: {
    title: 'Add client', submit: 'Add client', route: 'clients',
    detail: 'Add a company and its primary contact to your directory.',
    fields: [
      field('name', 'Company name', 'text', { placeholder: 'e.g. Northstar Labs', wide: true }),
      field('contact', 'Primary contact'), field('email', 'Email address', 'email'),
      field('status', 'Status', 'select', { options: ['Active', 'Pending'] }),
    ],
  },
  event: {
    title: 'New event', submit: 'Create event', route: 'calendar',
    detail: 'Schedule a meeting, deadline, or focus session.',
    fields: [
      field('name', 'Event title', 'text', { wide: true }),
      field('date', 'Date', 'date'), field('time', 'Start time', 'time'),
      field('category', 'Category', 'select', { options: ['Client meeting', 'Deadline', 'Focus time', 'Personal'] }),
      field('description', 'Notes', 'textarea', { optional: true, wide: true }),
    ],
  },
  file: {
    title: 'Upload files', submit: 'Add files', route: 'files',
    detail: 'Choose files from your device and set their access label for this demo.',
    fields: [
      field('files', 'Files', 'file', { wide: true }),
      field('project', 'Project', 'project'),
      field('access', 'Access', 'select', { options: ['Private', 'Shared'] }),
    ],
  },
  message: {
    title: 'New message', submit: 'Save draft', route: 'messages',
    detail: 'Compose a message and save it as a local draft.',
    fields: [
      field('client', 'Recipient', 'client', { wide: true }),
      field('name', 'Subject', 'text', { wide: true }),
      field('body', 'Message', 'textarea', { wide: true }),
    ],
  },
  invoice: {
    title: 'New invoice', submit: 'Save draft', route: 'invoices',
    detail: 'Prepare an invoice draft for a client.',
    fields: [
      client, field('due', 'Due date', 'date'),
      field('name', 'Description', 'text', { placeholder: 'e.g. Design milestone', wide: true }),
      field('amount', 'Amount (USD)', 'number'),
    ],
  },
};

export const sampleClients = ['Medilink', 'Aura Studio', 'Lumino Tech', 'Rejuvera', 'Northstar Labs'];
export const sampleProjects = ['Medilink Website Redesign', 'Brand Identity System', 'Mobile App UI Design', 'Rejuvera Landing Page', 'Northstar Product Portal', 'Design System Audit'];

export function recordSummary(record) {
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  switch (record.kind) {
    case 'project': return [record.client, record.milestone, record.due && 'Due ' + record.due].filter(Boolean).join(' · ');
    case 'client': return [record.contact, record.email, record.status].join(' · ');
    case 'event': return [record.date, record.time, record.category].join(' · ');
    case 'file': return [record.project, record.access].join(' · ');
    case 'message': return 'To ' + record.client + ' · Draft';
    case 'invoice': return [record.client, money.format(Number(record.amount)), 'Due ' + record.due, 'Draft'].join(' · ');
    default: return '';
  }
}
