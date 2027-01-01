import type {ConsentDetails} from '../../types';

export type ConsentData = ConsentDetails | null | undefined;

// - request:  consent approval screen - remaining days + expiry warning note.
// - timeline: active connected service - consent-period pill + start/end timeline.
// - history:  revoked/expired connected service - final status tag + its date.
export type ConsentDurationMode = 'request' | 'timeline' | 'history';

// Approval renders the incoming consent request (before the user approves);
// details renders an existing connection, which is either active or history.
export type IConsentDetailsBodyProps =
  | {
      variant: 'approval';
      data: ConsentData;
      isHistory?: never;
    }
  | {
      variant: 'details';
      data: ConsentData;
      isHistory: boolean;
    };
