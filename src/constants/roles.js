// User roles — keys shared with the backend · Alia
export const ROLE_LABELS = {
  citizen: 'مواطن',
  officer: 'مسؤول مختص',
  admin: 'مدير النظام',
}

// Account types for login and register
export const ROLE_OPTIONS = Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }))