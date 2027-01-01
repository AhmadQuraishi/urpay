import type {IEmptyViewProps} from 'src/v2/components/molecules/emptyView';
import type {ConsentsFilters} from '../types';

// Keycloak host for SIT bundles, which get no KEYCLOAK_HOST from .env.
export const KEYCLOAK_HOST = 'public-ob-test.neoleap.com.sa';

// Authorization action sent to the update consent API when the user approves.
export const CONSENT_ACTION_APPROVE = 'Approve';

// Authorization action sent to the update consent API when the user rejects.
export const CONSENT_ACTION_REJECT = 'Reject';

// Which consent action (approve/reject) is in flight on the consent terms screen.
export const CONSENT_ACTION_LOADING = {
  APPROVE: 'approve',
  REJECT: 'reject',
} as const;

// MMKV key for the last consent request_uri the bridge flow was started with.
export const HANDLED_REQUEST_URI_KEY = 'open-banking-handled-request-uri';

// Delay before redirecting back to the TPP from the transferring screen.
export const TRANSFERRING_REDIRECT_DELAY_MS = 3000;

// Page size for the connected services (consents) list.
export const CONSENTS_RECORDS_PER_PAGE = 10;

export const DEFAULT_CONSENTS_FILTERS: ConsentsFilters = {
  status: [],
  fromDate: undefined,
  toDate: undefined,
  provider: undefined,
};

// Raw status strings as returned by the API — used for query filters (tab -> status mapping).
export const OPEN_BANKING_DASHBOARD_STATUS_API = {
  AUTHORIZED: 'Authorized',
  REJECTED: 'Rejected',
  REVOKED: 'Revoked',
  EXPIRED: 'Expired',
  ACTIVE: 'Active',
  AWAITING_AUTHORIZATION: 'AwaitingAuthorization',
};

// Comma-joined Status query param for the history tab.
export const OPEN_BANKING_HISTORY_STATUS = `${OPEN_BANKING_DASHBOARD_STATUS_API.REJECTED},${OPEN_BANKING_DASHBOARD_STATUS_API.EXPIRED},${OPEN_BANKING_DASHBOARD_STATUS_API.REVOKED}`;

// Options for the "Filter by status" checkbox group on the consents filter screen.
// `id` is sent as-is (comma-joined) in the Status query param.
export const OPEN_BANKING_FILTER_STATUS_OPTIONS = [
  {
    id: OPEN_BANKING_DASHBOARD_STATUS_API.AUTHORIZED,
    label: { key: 'Active.Status' },
  },
  {
    id: OPEN_BANKING_DASHBOARD_STATUS_API.REVOKED,
    label: { key: 'OpenBanking.UrpayDash.Status3' },
  },
  // {id: OPEN_BANKING_DASHBOARD_STATUS_API.AWAITING_AUTHORIZATION, label: {key: 'Pending.Status'}},
  {
    id: OPEN_BANKING_DASHBOARD_STATUS_API.EXPIRED,
    label: { key: 'Expired.Status' },
  },
];

// Options for the "Filter by provider/sponsors" chip group - DISABLED FOR NOW.
// These should be the TPP names already returned by the consents list
// (current/history tabs), not a static bank list. Re-enable once that's wired
// up in the filter screen controller.
// export const OPEN_BANKING_FILTER_PROVIDER_OPTIONS = [
//   {value: 'Albilad', label: {key: 'OB.Bank.Albilad'}},
//   {value: 'ARB', label: {key: 'OB.Bank.ARB'}},
//   {value: 'Alima', label: {key: 'OB.Bank.Alima'}},
//   {value: 'AJB', label: {key: 'OB.Bank.AJB'}},
//   {value: 'ANB', label: {key: 'OB.Bank.ANB'}},
//   {value: 'BSF', label: {key: 'OB.Bank.BSF'}},
//   {value: 'SABB', label: {key: 'OB.Bank.SABB'}},
//   {value: 'SAIB', label: {key: 'OB.Bank.SAIB'}},
//   {value: 'SNB', label: {key: 'OB.Bank.SNB'}},
// ];

// Raw API status -> localized status key. This localized key is also used throughout the UI
// as the de-facto "status enum" (e.g. item.status === OPEN_BANKING_DASHBOARD_STATUS.AUTHORIZED).
export const OPEN_BANKING_DASHBOARD_STATUS = {
  ACTIVE: 'OpenBanking.UrpayDash.Status',
  AUTHORIZED: 'OpenBanking.UrpayDash.Status',
  REJECTED: 'OpenBanking.UrpayDash.Status2',
  REVOKED: 'OpenBanking.UrpayDash.Status3',
  CANCELED: 'OpenBanking.UrpayDash.Status4',
  EXPIRED: 'OpenBanking.UrpayDash.Status5',
  ACTIVATED: 'OpenBanking.UrpayDash.Status3',
};

//history cards
export const OPEN_BANKING_DASHBOARD_LABEL: Record<string, string> = {
  'OpenBanking.UrpayDash.Status2': 'OpenBanking.UrpayDash.Label3',
  'OpenBanking.UrpayDash.Status4': 'OpenBanking.UrpayDash.Label4',
  'OpenBanking.UrpayDash.Status5': 'OpenBanking.UrpayDash.Label5',
  'OpenBanking.UrpayDash.Status3': 'OpenBanking.UrpayDash.Label6',
};

// History consent status -> "<status> on {{date}}" label key for the duration row.
export const OPEN_BANKING_HISTORY_DATE_LABEL: Record<string, string> = {
  'OpenBanking.UrpayDash.Status5': 'ExpiredOn.Label',
  'OpenBanking.UrpayDash.Status3': 'neopWallet&Vas.RevokeDate.Label',
  'OpenBanking.UrpayDash.Status4': 'CancelledOn.Label',
};

// Raw "RevokedBy" value returned by the API -> localized label key, shown as a
// tag next to the status on the connected service details screen.
export const OPEN_BANKING_REVOKED_BY_LABEL: Record<string, string> = {
  'KSAOB.PASP.InitiatedByPSU': 'RevokedBy.Label1',
  'KSAOB.PASP': 'RevokedBy.Label2',
  'KSAOB.TPP': 'RevokedBy.Label3',
  'KSAOB.TPP.InitiatedByPSU': 'RevokedBy.Label4',
};

// Passed directly as ScreenWithListView's `emptyViewProps` (see connectedServices screen).
export const EMPTY_CONNECTED_SERVICES_PROPS: IEmptyViewProps = {
  iconName: 'infoCircle#Revamp',
  titleKey: {key: 'OB.AISEmpty.Title'},
  subTitleKey: {key: 'OB.AISEmpty.Description'},
};

// Shown instead of the above when the consents filter is active and it returns
// no results, so the user is pointed at their filter entries rather than being
// told they have no connections at all.
export const EMPTY_CONNECTED_SERVICES_FILTERED_PROPS: IEmptyViewProps = {
  iconName: 'infoCircle#Revamp',
  titleKey: {key: 'neopWallet&Vas.EmptyFilter.Title'},
  subTitleKey: {key: 'neopWallet&Vas.EmptyFilter.Description'},
};
