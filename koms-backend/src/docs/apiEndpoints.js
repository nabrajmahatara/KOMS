/**
 * KOMS API Endpoint Documentation
 *
 * Auto-generated reference of all REST endpoints, their methods,
 * authentication requirements, and expected request/response shapes.
 * Serves as living documentation for frontend developers and testers.
 */

const endpoints = [
  // ── Auth ──────────────────────────────────────────────
  {
    method: 'POST',
    path: '/api/auth/register',
    auth: false,
    description: 'Register a new user account',
    body: { name: 'string', email: 'string', password: 'string', role: 'string' },
    response: { success: true, data: { user: {}, token: 'string' } },
  },
  {
    method: 'POST',
    path: '/api/auth/login',
    auth: false,
    description: 'Authenticate and receive JWT token',
    body: { email: 'string', password: 'string' },
    response: { success: true, data: { user: {}, token: 'string' } },
  },
  {
    method: 'GET',
    path: '/api/auth/me',
    auth: true,
    description: 'Get current authenticated user profile',
    response: { success: true, data: { user: {} } },
  },

  // ── Menu ──────────────────────────────────────────────
  {
    method: 'GET',
    path: '/api/menu',
    auth: false,
    description: 'List all menu items with optional category filter',
    query: { category: 'string?', page: 'number?', limit: 'number?' },
    response: { success: true, data: { items: [], pagination: {} } },
  },
  {
    method: 'POST',
    path: '/api/menu',
    auth: true,
    roles: ['owner', 'manager'],
    description: 'Create a new menu item',
    body: { name: 'string', price: 'number', category: 'string', description: 'string?' },
    response: { success: true, data: { item: {} } },
  },
  {
    method: 'PUT',
    path: '/api/menu/:id',
    auth: true,
    roles: ['owner', 'manager'],
    description: 'Update an existing menu item',
    body: { name: 'string?', price: 'number?', category: 'string?', isAvailable: 'boolean?' },
    response: { success: true, data: { item: {} } },
  },
  {
    method: 'DELETE',
    path: '/api/menu/:id',
    auth: true,
    roles: ['owner'],
    description: 'Remove a menu item permanently',
    response: { success: true, message: 'Menu item deleted' },
  },

  // ── Orders ────────────────────────────────────────────
  {
    method: 'GET',
    path: '/api/orders',
    auth: true,
    description: 'List orders with status filter and pagination',
    query: { status: 'string?', page: 'number?', limit: 'number?' },
    response: { success: true, data: { orders: [], pagination: {} } },
  },
  {
    method: 'POST',
    path: '/api/orders',
    auth: true,
    description: 'Create a new order for a table',
    body: { table: 'ObjectId', items: [{ menuItem: 'ObjectId', quantity: 'number' }] },
    response: { success: true, data: { order: {} } },
  },
  {
    method: 'PATCH',
    path: '/api/orders/:id/status',
    auth: true,
    description: 'Update order status (pending → preparing → ready → served → paid)',
    body: { status: 'string' },
    response: { success: true, data: { order: {} } },
  },

  // ── Tables ────────────────────────────────────────────
  {
    method: 'GET',
    path: '/api/tables',
    auth: true,
    description: 'List all tables with current occupancy status',
    response: { success: true, data: { tables: [] } },
  },
  {
    method: 'PATCH',
    path: '/api/tables/:id/status',
    auth: true,
    description: 'Update table status (available, occupied, reserved)',
    body: { status: 'string' },
    response: { success: true, data: { table: {} } },
  },

  // ── Feedback ──────────────────────────────────────────
  {
    method: 'GET',
    path: '/api/feedback',
    auth: true,
    description: 'List all customer feedback entries',
    response: { success: true, data: { feedbacks: [] } },
  },
  {
    method: 'POST',
    path: '/api/feedback',
    auth: false,
    description: 'Submit customer feedback for a completed order',
    body: { order: 'ObjectId', rating: 'number (1-5)', comment: 'string?' },
    response: { success: true, data: { feedback: {} } },
  },

  // ── Reports ───────────────────────────────────────────
  {
    method: 'GET',
    path: '/api/reports/date-range',
    auth: true,
    roles: ['owner', 'manager'],
    description: 'Get order statistics for a date range',
    query: { startDate: 'ISO date', endDate: 'ISO date' },
    response: { success: true, data: { totalOrders: 0, totalRevenue: 0, avgOrderValue: 0 } },
  },
  {
    method: 'GET',
    path: '/api/reports/table-occupancy',
    auth: true,
    roles: ['owner', 'manager'],
    description: 'Get current table occupancy summary',
    response: { success: true, data: { tables: [], occupancyRate: 0 } },
  },

  // ── Notifications ─────────────────────────────────────
  {
    method: 'GET',
    path: '/api/notifications',
    auth: true,
    description: 'Get notifications for authenticated user',
    response: { success: true, data: { notifications: [] } },
  },
  {
    method: 'PATCH',
    path: '/api/notifications/:id/read',
    auth: true,
    description: 'Mark a notification as read',
    response: { success: true, data: { notification: {} } },
  },

  // ── Health ────────────────────────────────────────────
  {
    method: 'GET',
    path: '/health',
    auth: false,
    description: 'Health check — returns uptime, timestamp, environment',
    response: { success: true, uptime: 0, timestamp: 'ISO date', environment: 'string' },
  },
];

/**
 * Format all endpoints as a readable markdown string.
 * Used by the /api/docs route to serve documentation.
 */
export function generateMarkdownDocs() {
  let md = '# KOMS API Documentation\n\n';
  md += `Generated: ${new Date().toISOString()}\n\n`;

  let currentGroup = '';
  for (const ep of endpoints) {
    const group = ep.path.split('/')[2] || 'root';
    if (group !== currentGroup) {
      currentGroup = group;
      md += `## ${group.charAt(0).toUpperCase() + group.slice(1)}\n\n`;
    }

    md += `### \`${ep.method} ${ep.path}\`\n`;
    md += `${ep.description}\n\n`;
    md += `- **Auth:** ${ep.auth ? 'Required' : 'Public'}`;
    if (ep.roles) md += ` (${ep.roles.join(', ')})`;
    md += '\n';

    if (ep.body) {
      md += `- **Body:** \`${JSON.stringify(ep.body)}\`\n`;
    }
    if (ep.query) {
      md += `- **Query:** \`${JSON.stringify(ep.query)}\`\n`;
    }
    md += '\n';
  }

  return md;
}

export default endpoints;
