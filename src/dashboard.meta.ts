import type { DashboardLinkConfig } from '@openmrs/esm-patient-common-lib';
import { dashboardPath, dashboardSlot } from './constants';

export const dashboardMeta: DashboardLinkConfig & { slot: string } = {
  slot: dashboardSlot,
  path: dashboardPath,
  title: 'Treatment Sheet',
  icon: 'omrs-icon-medication',
};
