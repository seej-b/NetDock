'use strict';
/* NetDock — Role-Based Corporate Workspace Launcher · Seed
 * Generic demo dataset (no internal domains, no real credentials).
 * Portals segmented by role: Asesor, BackOffice, Soporte IT, Administración.
 * All URLs use preview simulation (/preview.html) with netdock.internal placeholders.
 */
const bcrypt = require('bcryptjs');

const THEMES = {
  asesor: { '--azul': '#0A99FF', '--azul-oscuro': '#0779CC', '--morado': '#5B00B8', '--morado-2': '#7B2FF7', '--fondo': '#F4F6FB', '--texto': '#161A26' },
  backoffice: { '--morado': '#4F46E5', '--morado-light': '#EEF2FF' },
  soporte: { '--morado': '#0F172A', '--morado-light': '#E2E8F0' },
  administracion: { '--morado': '#0E7490', '--morado-light': '#ECFEFF' }
};

const PORTALS = [
  {
    slug: 'asesor',
    titulo: 'NetDock · Asesor',
    subtitulo: 'Workspace del Asesor · CRM, ventas y atención',
    badge_text: 'ASESOR',
    badge_class: 'badge-asesor',
    theme: THEMES.asesor,
    apps: [
      { id: 'crm-hub', nombre: 'CRM Hub', descripcion: 'Gestión centralizada de clientes, pipeline y oportunidades comerciales.', url: '/preview.html?name=CRM%20Hub&role=Asesor&desc=Gesti%C3%B3n%20centralizada%20de%20clientes%2C%20pipeline%20y%20oportunidades%20comerciales.&target=https%3A%2F%2Fcrm.netdock.internal%2Flogin', categoria: 'CRM & Ventas', destacado: true, orden: 0 },
      { id: 'leads-pipeline', nombre: 'Leads Pipeline', descripcion: 'Captación, calificación y seguimiento de prospectos en tiempo real.', url: '/preview.html?name=Leads%20Pipeline&role=Asesor&desc=Captaci%C3%B3n%2C%20calificaci%C3%B3n%20y%20seguimiento%20de%20prospectos%20en%20tiempo%20real.&target=https%3A%2F%2Fleads.netdock.internal%2Fdashboard', categoria: 'CRM & Ventas', destacado: true, orden: 1 },
      { id: 'sales-academy', nombre: 'Sales Academy', descripcion: 'Formación continua, certificaciones y playbooks de venta.', url: '/preview.html?name=Sales%20Academy&role=Asesor&desc=Formaci%C3%B3n%20continua%2C%20certificaciones%20y%20playbooks%20de%20venta.&target=https%3A%2F%2Facademy.netdock.internal%2Fcourses', categoria: 'Formación', destacado: false, orden: 2 },
      { id: 'portability-check', nombre: 'Portability Check', descripcion: 'Consulta de portabilidad numérica y estado de solicitudes.', url: '/preview.html?name=Portability%20Check&role=Asesor&desc=Consulta%20de%20portabilidad%20num%C3%A9rica%20y%20estado%20de%20solicitudes.&target=https%3A%2F%2Fportability.netdock.internal%2Fcheck', categoria: 'Operación', destacado: true, orden: 3 },
      { id: 'financing-hub', nombre: 'Financing Hub', descripcion: 'Evaluación crediticia y financiamiento de equipos para clientes.', url: '/preview.html?name=Financing%20Hub&role=Asesor&desc=Evaluaci%C3%B3n%20crediticia%20y%20financiamiento%20de%20equipos%20para%20clientes.&target=https%3A%2F%2Ffinancing.netdock.internal%2Fmerchant', categoria: 'Financiación', destacado: false, orden: 4 },
      { id: 'forms-vault', nombre: 'Forms Vault', descripcion: 'Formularios operativos, encuestas y registro de novedades.', url: '/preview.html?name=Forms%20Vault&role=Asesor&desc=Formularios%20operativos%2C%20encuestas%20y%20registro%20de%20novedades.&target=https%3A%2F%2Fforms.netdock.internal%2Fworkspace', categoria: 'Operación', destacado: false, orden: 5 },
      { id: 'knowledge-asesor', nombre: 'Base de Conocimiento', descripcion: 'Guías, scripts y FAQ para la operación del asesor.', url: '/preview.html?name=Base%20de%20Conocimiento&role=Asesor&desc=Gu%C3%ADas%2C%20scripts%20y%20FAQ%20para%20la%20operaci%C3%B3n%20del%20asesor.&target=https%3A%2F%2Fwiki.netdock.internal%2Fasesor', categoria: 'Soporte', destacado: false, orden: 6 }
    ]
  },
  {
    slug: 'backoffice',
    titulo: 'NetDock · BackOffice',
    subtitulo: 'Workspace BackOffice · ERP, logística y calidad',
    badge_text: 'BACKOFFICE',
    badge_class: 'badge-backoffice',
    theme: THEMES.backoffice,
    apps: [
      { id: 'erp-central', nombre: 'ERP Central', descripcion: 'Gestión integral de pedidos, facturación y operaciones.', url: '/preview.html?name=ERP%20Central&role=BackOffice&desc=Gesti%C3%B3n%20integral%20de%20pedidos%2C%20facturaci%C3%B3n%20y%20operaciones.&target=https%3A%2F%2Ferp.netdock.internal%2Flogin', categoria: 'ERP', destacado: true, orden: 0 },
      { id: 'order-manager', nombre: 'Order Manager', descripcion: 'Seguimiento de órdenes, estados y escalamientos a logística.', url: '/preview.html?name=Order%20Manager&role=BackOffice&desc=Seguimiento%20de%20%C3%B3rdenes%2C%20estados%20y%20escalamientos%20a%20log%C3%ADstica.&target=https%3A%2F%2Forders.netdock.internal%2Ftracking', categoria: 'Logística', destacado: true, orden: 1 },
      { id: 'logistics-portal', nombre: 'Logistics Portal', descripcion: 'Despachos, devoluciones y control de entregas.', url: '/preview.html?name=Logistics%20Portal&role=BackOffice&desc=Despachos%2C%20devoluciones%20y%20control%20de%20entregas.&target=https%3A%2F%2Flogistics.netdock.internal%2Fdashboard', categoria: 'Logística', destacado: true, orden: 2 },
      { id: 'document-vault', nombre: 'Document Vault', descripcion: 'Repositorio de plantillas, contratos y matriz de accesos.', url: '/preview.html?name=Document%20Vault&role=BackOffice&desc=Repositorio%20de%20plantillas%2C%20contratos%20y%20matriz%20de%20accesos.&target=https%3A%2F%2Fdocs.netdock.internal%2Fvault', categoria: 'Documentación', destacado: false, orden: 3 },
      { id: 'quality-review', nombre: 'Quality Review', descripcion: 'Auditoría de calidad, rechazos y retroalimentación VOC.', url: '/preview.html?name=Quality%20Review&role=BackOffice&desc=Auditor%C3%ADa%20de%20calidad%2C%20rechazos%20y%20retroalimentaci%C3%B3n%20VOC.&target=https%3A%2F%2Fquality.netdock.internal%2Freviews', categoria: 'Calidad', destacado: true, orden: 4 },
      { id: 'access-directory', nombre: 'Access Directory', descripcion: 'Directorio de accesos, credenciales y permisos por rol.', url: '/preview.html?name=Access%20Directory&role=BackOffice&desc=Directorio%20de%20accesos%2C%20credenciales%20y%20permisos%20por%20rol.&target=https%3A%2F%2Faccess.netdock.internal%2Fdirectory', categoria: 'Accesos', destacado: false, orden: 5 },
      { id: 'headcount-bo', nombre: 'Headcount Overview', descripcion: 'Vista de personal activo y asignación por operación.', url: '/preview.html?name=Headcount%20Overview&role=BackOffice&desc=Vista%20de%20personal%20activo%20y%20asignaci%C3%B3n%20por%20operaci%C3%B3n.&target=https%3A%2F%2Fpeople.netdock.internal%2Fheadcount', categoria: 'Calidad', destacado: false, orden: 6 }
    ]
  },
  {
    slug: 'soporte',
    titulo: 'NetDock · Soporte IT',
    subtitulo: 'Workspace Soporte IT · Monitoreo, mesa de ayuda y base de conocimiento',
    badge_text: 'SOPORTE IT',
    badge_class: 'badge-soporte',
    theme: THEMES.soporte,
    apps: [
      { id: 'helpdesk', nombre: 'Mesa de Ayuda', descripcion: 'Gestión de tickets, incidentes y solicitudes de soporte.', url: '/preview.html?name=Mesa%20de%20Ayuda&role=Soporte%20IT&desc=Gesti%C3%B3n%20de%20tickets%2C%20incidentes%20y%20solicitudes%20de%20soporte.&target=https%3A%2F%2Fhelpdesk.netdock.internal%2Ftickets', categoria: 'Mesa de Ayuda', destacado: true, orden: 0 },
      { id: 'monitoring', nombre: 'Monitoreo IT', descripcion: 'Tablero de salud de servidores, red y servicios críticos.', url: '/preview.html?name=Monitoreo%20IT&role=Soporte%20IT&desc=Tablero%20de%20salud%20de%20servidores%2C%20red%20y%20servicios%20cr%C3%ADticos.&target=https%3A%2F%2Fmonitoring.netdock.internal%2Fstatus', categoria: 'Infraestructura', destacado: true, orden: 1 },
      { id: 'knowledge-base', nombre: 'Base de Conocimiento', descripcion: 'Manuales técnicos, runbooks y procedimientos de soporte.', url: '/preview.html?name=Base%20de%20Conocimiento&role=Soporte%20IT&desc=Manuales%20t%C3%A9cnicos%2C%20runbooks%20y%20procedimientos%20de%20soporte.&target=https%3A%2F%2Fwiki.netdock.internal%2Fit', categoria: 'Documentación', destacado: true, orden: 2 },
      { id: 'asset-inventory', nombre: 'Asset Inventory', descripcion: 'Inventario de equipos, asignaciones e historial.', url: '/preview.html?name=Asset%20Inventory&role=Soporte%20IT&desc=Inventario%20de%20equipos%2C%20asignaciones%20e%20historial.&target=https%3A%2F%2Fassets.netdock.internal%2Finventory', categoria: 'Infraestructura', destacado: true, orden: 3 },
      { id: 'status-dashboard', nombre: 'Status Dashboard', descripcion: 'Estado operativo y ventana de mantenimiento programada.', url: '/preview.html?name=Status%20Dashboard&role=Soporte%20IT&desc=Estado%20operativo%20y%20ventana%20de%20mantenimiento%20programada.&target=https%3A%2F%2Fstatus.netdock.internal%2Fdashboard', categoria: 'Infraestructura', destacado: false, orden: 4 },
      { id: 'dev-portal', nombre: 'Dev Portal', descripcion: 'Repositorios, pipelines y documentación de despliegues.', url: '/preview.html?name=Dev%20Portal&role=Soporte%20IT&desc=Repositorios%2C%20pipelines%20y%20documentaci%C3%B3n%20de%20despliegues.&target=https%3A%2F%2Fdev.netdock.internal%2Fportal', categoria: 'Desarrollo', destacado: false, orden: 5 }
    ]
  },
  {
    slug: 'administracion',
    titulo: 'NetDock · Administración',
    subtitulo: 'Workspace Administración · Nómina, permisos y RRHH',
    badge_text: 'ADMIN',
    badge_class: 'badge-admin',
    theme: THEMES.administracion,
    apps: [
      { id: 'payroll-portal', nombre: 'Portal de Nómina', descripcion: 'Consulta de nómina, certificados y comprobantes de pago.', url: '/preview.html?name=Portal%20de%20N%C3%B3mina&role=Administraci%C3%B3n&desc=Consulta%20de%20n%C3%B3mina%2C%20certificados%20y%20comprobantes%20de%20pago.&target=https%3A%2F%2Fpayroll.netdock.internal%2Flogin', categoria: 'Nómina & RRHH', destacado: true, orden: 0 },
      { id: 'permits-request', nombre: 'Gestión de Permisos', descripcion: 'Solicitud y aprobación de permisos laborales.', url: '/preview.html?name=Gesti%C3%B3n%20de%20Permisos&role=Administraci%C3%B3n&desc=Solicitud%20y%20aprobaci%C3%B3n%20de%20permisos%20laborales.&target=https%3A%2F%2Fpermits.netdock.internal%2Frequests', categoria: 'Permisos', destacado: true, orden: 1 },
      { id: 'permits-tracking', nombre: 'Seguimiento de Permisos', descripcion: 'Matriz de control y estado de permisos pendientes.', url: '/preview.html?name=Seguimiento%20de%20Permisos&role=Administraci%C3%B3n&desc=Matriz%20de%20control%20y%20estado%20de%20permisos%20pendientes.&target=https%3A%2F%2Fpermits.netdock.internal%2Ftracking', categoria: 'Permisos', destacado: false, orden: 2 },
      { id: 'people-analytics', nombre: 'People Analytics', descripcion: 'Indicadores de clima, rotación y desempeño.', url: '/preview.html?name=People%20Analytics&role=Administraci%C3%B3n&desc=Indicadores%20de%20clima%2C%20rotaci%C3%B3n%20y%20desempe%C3%B1o.&target=https%3A%2F%2Fpeople.netdock.internal%2Fanalytics', categoria: 'Nómina & RRHH', destacado: false, orden: 3 },
      { id: 'incident-tracker', nombre: 'Incidentes & Seguimiento', descripcion: 'Reporte y seguimiento de incidencias internas.', url: '/preview.html?name=Incidentes%20%26%20Seguimiento&role=Administraci%C3%B3n&desc=Reporte%20y%20seguimiento%20de%20incidencias%20internas.&target=https%3A%2F%2Fincidents.netdock.internal%2Ftracker', categoria: 'Soporte', destacado: true, orden: 4 },
      { id: 'training-hub', nombre: 'Training Hub', descripcion: 'Onboarding, cursos y evaluación de desempeño.', url: '/preview.html?name=Training%20Hub&role=Administraci%C3%B3n&desc=Onboarding%2C%20cursos%20y%20evaluaci%C3%B3n%20de%20desempe%C3%B1o.&target=https%3A%2F%2Ftraining.netdock.internal%2Fhub', categoria: 'Formación', destacado: true, orden: 5 }
    ]
  }
];

function seedDatabase(db) {
  const insertPortal = db.prepare(
    'INSERT INTO portals (slug, titulo, subtitulo, badge_text, badge_class, theme_json) VALUES (?,?,?,?,?,?)'
  );
  const insertApp = db.prepare(
    'INSERT INTO apps (portal_id, app_id, nombre, descripcion, url, categoria, destacado, orden) VALUES (?,?,?,?,?,?,?,?)'
  );

  const seedTx = db.transaction(() => {
    for (const p of PORTALS) {
      const res = insertPortal.run(p.slug, p.titulo, p.subtitulo, p.badge_text, p.badge_class, JSON.stringify(p.theme));
      const pid = res.lastInsertRowid;
      let orden = 0;
      for (const a of p.apps) {
        if (!a.nombre || !a.url || !a.categoria) continue;
        const appOrden = Number.isInteger(a.orden) ? a.orden : orden;
        insertApp.run(pid, String(a.id).toLowerCase().replace(/[^a-z0-9]+/g, '-'), a.nombre, a.descripcion || '', a.url, a.categoria, a.destacado ? 1 : 0, appOrden);
        orden = appOrden + 1;
      }
    }
    const username = process.env.ADMIN_USER || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'Admin*2026';
    const hash = bcrypt.hashSync(password, 10);
    db.prepare('INSERT OR IGNORE INTO users (username, password_hash, role) VALUES (?,?,?)').run(username, hash, 'admin');
    // Demo user for Vercel preview
    db.prepare('INSERT OR IGNORE INTO users (username, password_hash, role) VALUES (?,?,?)')
      .run('demo', bcrypt.hashSync('demo1234', 10), 'editor');
  });

  seedTx();
  console.log('[seed] Portals seeded: ' + PORTALS.map(p => p.slug).join(', '));
}

function ensureDemoPortals(db) {
  // Idempotent: ensure all demo portals exist on every boot (for upgrades)
  for (const p of PORTALS) {
    const exists = db.prepare('SELECT id FROM portals WHERE slug = ?').get(p.slug);
    if (exists) continue;
    const tx = db.transaction(() => {
      const pid = db.prepare(
        'INSERT INTO portals (slug, titulo, subtitulo, badge_text, badge_class, theme_json) VALUES (?,?,?,?,?,?)'
      ).run(p.slug, p.titulo, p.subtitulo, p.badge_text, p.badge_class, JSON.stringify(p.theme)).lastInsertRowid;
      const ins = db.prepare('INSERT INTO apps (portal_id, app_id, nombre, descripcion, url, categoria, destacado, orden) VALUES (?,?,?,?,?,?,?,?)');
      p.apps.forEach((a) => ins.run(pid, a.id, a.nombre, a.descripcion, a.url, a.categoria, a.destacado ? 1 : 0, a.orden));
    });
    tx();
    console.log('[seed] Portal ensured: ' + p.slug);
  }
}

function seedAdminUsers(db) {
  const ins = db.prepare('INSERT OR IGNORE INTO users (username, password_hash, role) VALUES (?,?,?)');
  const admin = String(process.env.ADMIN_USER || 'admin').trim().toLowerCase();
  const pass = String(process.env.ADMIN_PASSWORD || 'Admin*2026');
  try { ins.run(admin, bcrypt.hashSync(pass, 10), 'admin'); } catch (_) {}
  try { ins.run('demo', bcrypt.hashSync('demo1234', 10), 'editor'); } catch (_) {}
}

if (require.main === module) {
  const { openDb } = require('./db');
  const db = openDb();
  const n = db.prepare('SELECT COUNT(*) AS n FROM portals').get().n;
  if (n === 0) seedDatabase(db);
  else console.log('[seed] Portals already exist, skipping full seed. Ensuring demo portals...');
  ensureDemoPortals(db);
  seedAdminUsers(db);
  db.close();
}

module.exports = { seedDatabase, seedAdminUsers, ensureDemoPortals, PORTALS, THEMES };
