export const NOT_COMPLETED_SET = new Set([
  'IVR_WAITING',
  'DOCUMENT_SIGNING',
  'OFFSER_SENT',
  'INITIATED',
  'AWAITING_DISBURSEMENT',
  'PENDING_DECISION',
]);

export const INELIGIBILITY_BY_ERROR_CODE: Record<
  string,
  {title: {key: string}; description: {key: string}; icon: {name: string}}
> = {
  E742000: {
    title: {key: 'Emkan.SalElig.Title1'},
    description: {key: 'Emkan.SalElig.Description1'},
    icon: {name: 'sandWatch'},
  },
  E742004: {
    title: {key: 'Emkan.SalElig.Title3'},
    description: {key: 'Emkan.SalElig.Des3'},
    icon: {name: 'LockOpened'},
  },
  E742039: {
    title: {key: 'Emkan.NotElig.Title'},
    description: {key: 'Emkan.NotElig.Description'},
    icon: {name: 'LockOpened'},
  },
  E742080: {
    title: {key: 'Emkan.NotElig.Title'},
    description: {key: 'urpay.advance.salary.id.expired'},
    icon: {name: 'LockOpened'},
  },
  E742081: {
    title: {key: 'Emkan.NotElig.Title'},
    description: {key: 'urpay.advance.salary.employment.ineligible'},
    icon: {name: 'LockOpened'},
  },
};

export const COMPLETED_SET = new Set([
  'CLAIMED',
  'COLLECTED',
  'CANCELLED',
  'ERROR',
  'EXPIRED',
  'REJECTED',
]);
