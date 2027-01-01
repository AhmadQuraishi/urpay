// @flow

export const statusColor = {
  '1': {background: '#EAF8F3', textColor: '#2BB784'},
  '2': {background: '#0055961A', textColor: '#005596'},
  '3': {background: '#F054541A', textColor: '#F05454'},
};

export const dependentProspectMapping = {
  ACTIVE: {
    label: 'Pending.Status',
    color: statusColor['2'],
    description: 'FWProspect.Pending.Description',
  },
  EXPIRED: {
    label: 'ExpiredRequest.Status',
    color: statusColor['3'],
    description: 'FWProspect.ExpiredRequest.Description',
  },
  LINKED_ANOTHER_HEAD: {
    label: 'AlreadyLinked.Status',
    color: statusColor['3'],
    description: 'FWProspect.Linked.Description',
  },
  NOT_APPLICABLE_AGE_LIMIT: {
    label: 'NotEligible.Status',
    color: statusColor['3'],
    description: 'FWProspect.NotEligible.Description',
  },
  NOT_APPLICABLE_ID_EXPIRED: {
    label: 'IdExpired.Status',
    color: statusColor['3'],
    description: 'FWProspect.IdExpired.Description',
  },
  FROZEN: {
    label: 'family.frozen',
    color: statusColor['2'],
    description: '',
  },
  INACTIVE: {
    label: 'family.inactiveKYC',
    color: statusColor['3'],
    description: '',
  },
  BLOCKED: {
    label: 'family.inactiveKYC',
    color: statusColor['3'],
    description: '',
  },
};

export const familyMemberMapping = {
  ...dependentProspectMapping,
  ACTIVE: {
    label: 'Active.Status',
    color: statusColor['1'],
    description: '',
  },
};
