export const amounts = ['50', '100', '200', '300'];

export const initSchedule = {
  frequency: '',
  time: '1',
  recurringDate: '',
  recurringDay: '',
};

export const scheduleMapping: Record<
  string,
  {
    frequency: AutoTopupData['durationType'],
    time: AutoTopupData['timeSlot'],
  },
> = {
  1: {
    frequency: 'DAILY',
    time: 'MORNING',
  },
  2: {
    frequency: 'WEEKLY',
    time: 'AFTERNOON',
  },
  3: {
    frequency: 'MONTHLY',
    time: 'NIGHT',
  },
};

export const frequencyMapping: Record<AutoTopupData['durationType'],string> = {
  DAILY: '1',
  WEEKLY: '2',
  MONTHLY: '3',
};

export const timeSlotMapping: Record<AutoTopupData['timeSlot'],string> = {
  MORNING: '1',
  AFTERNOON: '2',
  NIGHT: '3',
};
