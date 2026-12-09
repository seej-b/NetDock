/* NetDock — Demo dataset for frontend fallback (Vercel cold start)
 * Mirrors backend/seed.js PORTALS but for instant UI even if API sleeps.
 * Used by core.js and landing.html when fetch fails and DEMO_MODE is active.
 */
window.DEMO_PORTALS = [
  {
    slug: 'asesor',
    titulo: 'NetDock · Asesor',
    subtitulo: 'Workspace del Asesor · CRM, ventas y atención',
    badge_text: 'ASESOR',
    badge_class: 'badge-asesor',
    theme: { '--azul': '#0A99FF', '--azul-oscuro': '#0779CC', '--morado': '#5B00B8', '--morado-2': '#7B2FF7', '--fondo': '#F4F6FB', '--texto': '#161A26' },
    apps: [
      { id: 'crm-hub', nombre: 'CRM Hub', descripcion: 'Gestión centralizada de clientes, pipeline y oportunidades.', url: '/preview.html?name=CRM%20Hub&role=Asesor&desc=Gesti%C3%B3n%20centralizada%20de%20clientes%2C%20pipeline%20y%20oportunidades.&target=https%3A%2F%2Fcrm.netdock.internal%2Flogin', categoria: 'CRM & Ventas', destacado: true, orden: 0 },
      { id: 'leads-pipeline', nombre: 'Leads Pipeline', descripcion: 'Captación y seguimiento de prospectos en tiempo real.', url: '/preview.html?name=Leads%20Pipeline&role=Asesor&desc=Captaci%C3%B3n%20y%20seguimiento%20de%20prospectos%20en%20tiempo%20real.&target=https%3A%2F%2Fleads.netdock.internal%2Fdashboard', categoria: 'CRM & Ventas', destacado: true, orden: 1 },
      { id: 'sales-academy', nombre: 'Sales Academy', descripcion: 'Formación continua y playbooks de venta.', url: '/preview.html?name=Sales%20Academy&role=Asesor&desc=Formaci%C3%B3n%20continua%20y%20playbooks%20de%20venta.&target=https%3A%2F%2Facademy.netdock.internal%2Fcourses', categoria: 'Formación', destacado: false, orden: 2 },
      { id: 'portability-check', nombre: 'Portability Check', descripcion: 'Consulta de portabilidad y estado de solicitudes.', url: '/preview.html?name=Portability%20Check&role=Asesor&desc=Consulta%20de%20portabilidad%20y%20estado%20de%20solicitudes.&target=https%3A%2F%2Fportability.netdock.internal%2Fcheck', categoria: 'Operación', destacado: true, orden: 3 },
      { id: 'financing-hub', nombre: 'Financing Hub', descripcion: 'Evaluación crediticia y financiamiento.', url: '/preview.html?name=Financing%20Hub&role=Asesor&desc=Evaluaci%C3%B3n%20crediticia%20y%20financiamiento.&target=https%3A%2F%2Ffinancing.netdock.internal%2Fmerchant', categoria: 'Financiación', destacado: false, orden: 4 },
      { id: 'forms-vault', nombre: 'Forms Vault', descripcion: 'Formularios operativos y registro de novedades.', url: '/preview.html?name=Forms%20Vault&role=Asesor&desc=Formularios%20operativos%20y%20registro%20de%20novedades.&target=https%3A%2F%2Fforms.netdock.internal%2Fworkspace', categoria: 'Operación', destacado: false, orden: 5 },
      { id: 'knowledge-asesor', nombre: 'Base de Conocimiento', descripcion: 'Guías y FAQ para el asesor.', url: '/preview.html?name=Base%20de%20Conocimiento&role=Asesor&desc=Gu%C3%ADas%20y%20FAQ%20para%20el%20asesor.&target=https%3A%2F%2Fwiki.netdock.internal%2Fasesor', categoria: 'Soporte', destacado: false, orden: 6 }
    ]
  },
  {
    slug: 'backoffice',
    titulo: 'NetDock · BackOffice',
    subtitulo: 'Workspace BackOffice · ERP, logística y calidad',
    badge_text: 'BACKOFFICE',
    badge_class: 'badge-backoffice',
    theme: { '--morado': '#4F46E5', '--morado-light': '#EEF2FF' },
    apps: [
      { id: 'erp-central', nombre: 'ERP Central', descripcion: 'Gestión integral de pedidos y facturación.', url: '/preview.html?name=ERP%20Central&role=BackOffice&desc=Gesti%C3%B3n%20integral%20de%20pedidos%20y%20facturaci%C3%B3n.&target=https%3A%2F%2Ferp.netdock.internal%2Flogin', categoria: 'ERP', destacado: true, orden: 0 },
      { id: 'order-manager', nombre: 'Order Manager', descripcion: 'Seguimiento de órdenes y escalamientos.', url: '/preview.html?name=Order%20Manager&role=BackOffice&desc=Seguimiento%20de%20%C3%B3rdenes%20y%20escalamientos.&target=https%3A%2F%2Forders.netdock.internal%2Ftracking', categoria: 'Logística', destacado: true, orden: 1 },
      { id: 'logistics-portal', nombre: 'Logistics Portal', descripcion: 'Despachos y control de entregas.', url: '/preview.html?name=Logistics%20Portal&role=BackOffice&desc=Despachos%20y%20control%20de%20entregas.&target=https%3A%2F%2Flogistics.netdock.internal%2Fdashboard', categoria: 'Logística', destacado: true, orden: 2 },
      { id: 'document-vault', nombre: 'Document Vault', descripcion: 'Repositorio de plantillas y matriz de accesos.', url: '/preview.html?name=Document%20Vault&role=BackOffice&desc=Repositorio%20de%20plantillas%20y%20matriz%20de%20accesos.&target=https%3A%2F%2Fdocs.netdock.internal%2Fvault', categoria: 'Documentación', destacado: false, orden: 3 },
      { id: 'quality-review', nombre: 'Quality Review', descripcion: 'Auditoría de calidad y VOC.', url: '/preview.html?name=Quality%20Review&role=BackOffice&desc=Auditor%C3%ADa%20de%20calidad%20y%20VOC.&target=https%3A%2F%2Fquality.netdock.internal%2Freviews', categoria: 'Calidad', destacado: true, orden: 4 },
      { id: 'access-directory', nombre: 'Access Directory', descripcion: 'Directorio de accesos y permisos.', url: '/preview.html?name=Access%20Directory&role=BackOffice&desc=Directorio%20de%20accesos%20y%20permisos.&target=https%3A%2F%2Faccess.netdock.internal%2Fdirectory', categoria: 'Accesos', destacado: false, orden: 5 },
      { id: 'headcount-bo', nombre: 'Headcount Overview', descripcion: 'Vista de personal activo.', url: '/preview.html?name=Headcount%20Overview&role=BackOffice&desc=Vista%20de%20personal%20activo.&target=https%3A%2F%2Fpeople.netdock.internal%2Fheadcount', categoria: 'Calidad', destacado: false, orden: 6 }
    ]
  },
  {
    slug: 'soporte',
    titulo: 'NetDock · Soporte IT',
    subtitulo: 'Workspace Soporte IT · Monitoreo, mesa de ayuda y base de conocimiento',
    badge_text: 'SOPORTE IT',
    badge_class: 'badge-soporte',
    theme: { '--morado': '#0F172A', '--morado-light': '#E2E8F0' },
    apps: [
      { id: 'helpdesk', nombre: 'Mesa de Ayuda', descripcion: 'Gestión de tickets e incidentes.', url: '/preview.html?name=Mesa%20de%20Ayuda&role=Soporte%20IT&desc=Gesti%C3%B3n%20de%20tickets%20e%20incidentes.&target=https%3A%2F%2Fhelpdesk.netdock.internal%2Ftickets', categoria: 'Mesa de Ayuda', destacado: true, orden: 0 },
      { id: 'monitoring', nombre: 'Monitoreo IT', descripcion: 'Salud de servidores y red.', url: '/preview.html?name=Monitoreo%20IT&role=Soporte%20IT&desc=Salud%20de%20servidores%20y%20red.&target=https%3A%2F%2Fmonitoring.netdock.internal%2Fstatus', categoria: 'Infraestructura', destacado: true, orden: 1 },
      { id: 'knowledge-base', nombre: 'Base de Conocimiento', descripcion: 'Manuales y runbooks.', url: '/preview.html?name=Base%20de%20Conocimiento&role=Soporte%20IT&desc=Manuales%20y%20runbooks.&target=https%3A%2F%2Fwiki.netdock.internal%2Fit', categoria: 'Documentación', destacado: true, orden: 2 },
      { id: 'asset-inventory', nombre: 'Asset Inventory', descripcion: 'Inventario de equipos.', url: '/preview.html?name=Asset%20Inventory&role=Soporte%20IT&desc=Inventario%20de%20equipos.&target=https%3A%2F%2Fassets.netdock.internal%2Finventory', categoria: 'Infraestructura', destacado: true, orden: 3 },
      { id: 'status-dashboard', nombre: 'Status Dashboard', descripcion: 'Estado operativo y mantenimientos.', url: '/preview.html?name=Status%20Dashboard&role=Soporte%20IT&desc=Estado%20operativo%20y%20mantenimientos.&target=https%3A%2F%2Fstatus.netdock.internal%2Fdashboard', categoria: 'Infraestructura', destacado: false, orden: 4 },
      { id: 'dev-portal', nombre: 'Dev Portal', descripcion: 'Repositorios y pipelines.', url: '/preview.html?name=Dev%20Portal&role=Soporte%20IT&desc=Repositorios%20y%20pipelines.&target=https%3A%2F%2Fdev.netdock.internal%2Fportal', categoria: 'Desarrollo', destacado: false, orden: 5 }
    ]
  },
  {
    slug: 'administracion',
    titulo: 'NetDock · Administración',
    subtitulo: 'Workspace Administración · Nómina, permisos y RRHH',
    badge_text: 'ADMIN',
    badge_class: 'badge-admin',
    theme: { '--morado': '#0E7490', '--morado-light': '#ECFEFF' },
    apps: [
      { id: 'payroll-portal', nombre: 'Portal de Nómina', descripcion: 'Consulta de nómina y certificados.', url: '/preview.html?name=Portal%20de%20N%C3%B3mina&role=Administraci%C3%B3n&desc=Consulta%20de%20n%C3%B3mina%20y%20certificados.&target=https%3A%2F%2Fpayroll.netdock.internal%2Flogin', categoria: 'Nómina & RRHH', destacado: true, orden: 0 },
      { id: 'permits-request', nombre: 'Gestión de Permisos', descripcion: 'Solicitud y aprobación de permisos.', url: '/preview.html?name=Gesti%C3%B3n%20de%20Permisos&role=Administraci%C3%B3n&desc=Solicitud%20y%20aprobaci%C3%B3n%20de%20permisos.&target=https%3A%2F%2Fpermits.netdock.internal%2Frequests', categoria: 'Permisos', destacado: true, orden: 1 },
      { id: 'permits-tracking', nombre: 'Seguimiento de Permisos', descripcion: 'Matriz de control de permisos.', url: '/preview.html?name=Seguimiento%20de%20Permisos&role=Administraci%C3%B3n&desc=Matriz%20de%20control%20de%20permisos.&target=https%3A%2F%2Fpermits.netdock.internal%2Ftracking', categoria: 'Permisos', destacado: false, orden: 2 },
      { id: 'people-analytics', nombre: 'People Analytics', descripcion: 'Indicadores de clima y desempeño.', url: '/preview.html?name=People%20Analytics&role=Administraci%C3%B3n&desc=Indicadores%20de%20clima%20y%20desempe%C3%B1o.&target=https%3A%2F%2Fpeople.netdock.internal%2Fanalytics', categoria: 'Nómina & RRHH', destacado: false, orden: 3 },
      { id: 'incident-tracker', nombre: 'Incidentes & Seguimiento', descripcion: 'Reporte de incidencias.', url: '/preview.html?name=Incidentes%20%26%20Seguimiento&role=Administraci%C3%B3n&desc=Reporte%20de%20incidencias.&target=https%3A%2F%2Fincidents.netdock.internal%2Ftracker', categoria: 'Soporte', destacado: true, orden: 4 },
      { id: 'training-hub', nombre: 'Training Hub', descripcion: 'Onboarding y evaluación.', url: '/preview.html?name=Training%20Hub&role=Administraci%C3%B3n&desc=Onboarding%20y%20evaluaci%C3%B3n.&target=https%3A%2F%2Ftraining.netdock.internal%2Fhub', categoria: 'Formación', destacado: true, orden: 5 }
    ]
  }
];
window.DEMO_PORTALS_INDEX = (function(){
  var map={}; window.DEMO_PORTALS.forEach(function(p){ map[p.slug]=p; }); return map;
})();
