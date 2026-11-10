// The three kinds of accounts the admin manages: list title, one-account word, list link

import { ADMIN_LINKS } from './navigation'

export const ACCOUNT_PAGES = {
  citizen: { title: 'المواطنون', single: 'مواطن', to: ADMIN_LINKS.citizens },
  officer: { title: 'الموظفون', single: 'موظف', to: ADMIN_LINKS.officers },
  admin: { title: 'المديرون', single: 'مدير', to: ADMIN_LINKS.admins },
}
