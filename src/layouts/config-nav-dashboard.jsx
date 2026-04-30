import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/${name}.svg`} />;

const ICONS = {
  job: icon('ic-job'),
  blog: icon('ic-blog'),
  chat: icon('ic-chat'),
  mail: icon('ic-mail'),
  user: icon('ic-user'),
  file: icon('ic-file'),
  lock: icon('ic-lock'),
  tour: icon('ic-tour'),
  order: icon('ic-order'),
  label: icon('ic-label'),
  blank: icon('ic-blank'),
  kanban: icon('ic-kanban'),
  folder: icon('ic-folder'),
  course: icon('ic-course'),
  banking: icon('ic-banking'),
  booking: icon('ic-booking'),
  invoice: icon('ic-invoice'),
  product: icon('ic-product'),
  calendar: icon('ic-calendar'),
  disabled: icon('ic-disabled'),
  external: icon('ic-external'),
  menuItem: icon('ic-menu-item'),
  ecommerce: icon('ic-ecommerce'),
  analytics: icon('ic-analytics'),
  dashboard: icon('ic-dashboard'),
  parameter: icon('ic-parameter'),
};

// ----------------------------------------------------------------------

export const navData = [
  /**
   * Main
   */
  {
    subheader: 'Main',
    items: [
      { title: 'Dashboard', path: paths.dashboard.root, icon: ICONS.dashboard },
      { title: 'Assigned Grievances', path: paths.dashboard.grievance.pending, icon: ICONS.user },
      { title: 'In-Progress Grievances', path: paths.dashboard.grievance.inProgress, icon: ICONS.job },
      { title: 'Closed Grievances', path: paths.dashboard.grievance.closed, icon: ICONS.invoice },
      { title: 'Disposed Grievances', path: paths.dashboard.grievance.disposed, icon: ICONS.tour },
      { title: 'Lodged Grievances', path: paths.dashboard.grievance.lodged, icon: ICONS.file },
    ],
  },
  /**
   * System
   */
  {
    subheader: 'System',
    items: [
      { title: 'Reports', path: '/dashboard/reports', icon: ICONS.analytics },
      { title: 'Support', path: '/dashboard/support', icon: ICONS.chat },
      { title: 'Logout', path: '/auth/logout', icon: ICONS.lock },
    ],
  },
];
