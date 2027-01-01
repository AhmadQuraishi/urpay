const EmployeeType = {
    URPAY: 'urpay',
    NON_URPAY: 'non-urpay',
} as const;

const EmployeeSalaryScreens = {
    EMPLOYEE_SALARY: 'EmployeeSalary',
    CONFIRMATION: 'Confirmation',
    VERIFICATION_CODE: 'VerificationCode',
    SUCCESS: 'Success',
} as const;

const SalaryType = {
    FULL: 'full',
    ADVANCED: 'advanced',
    DEDUCTED: 'deducted',
    OTHERS: 'others',
} as const;

const BulkFullSalaryScreens = {
    EMPLOYEES_LIST: 'EmployeesList',
    CONFIRMATION: 'Confirmation',
    ADD_SALARIES: 'AddSalaries',
    VERIFICATION_CODE: 'VerificationCode',
    SUCCESS: 'Success',
    PAYMENT_SUMMARY: 'PaymentSummary'
}

const ScheduleSalaryScreens = {
    SCHEDULE_SALARY: 'ScheduleSalary',
    CONFIRMATION: 'Confirmation',
    VERIFICATION_CODE: 'VerificationCode',
    SUCCESS: 'Success',
} as const;

const SalaryTransactionStatus = {
    SUCCESS: 'success',
    FAILED: 'failed',
};

const MUSANED_SALARY_TYPES = {
    DEDUCTED_SALARY: 'DEDUCTED',
    FULL_SALARY: 'FULL',
    ADVANCED_SALARY: 'ADVANCED',
    OTHER_SALARY: 'OTHERS',
};

const PAYMENT_STATUS = {
    COMPLETED: 'Completed',
    INCOMPLETED: 'InCompleted',
}
const SalaryHistoryType = {
    TRANSACTIONS: 'Transactions',
    SCHEDULED: 'Scheduled',
};

const MUSANED_PAYMENT_STATUS = {
    ACTIVE: 'ACTIVE',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED',
} as const;

const MusanedPaymentStatusMapping = {
  ACTIVE: 'RESUME',
  PAUSED: 'PAUSE',
  CANCELLED: 'CANCEL',
};

const OTHER_REASON = {
    OVERTIME : 'overtime',
    BONUS: 'bonus',
    GIFT: 'gift',
    OTHER: 'other'
}

const DEDUCTION_REASON = {
    ADVANCE_SALARY : 'advanceSalary',
    RENT_HOUSING : 'rentHousing',
    LOAN: 'loan',
    OTHERS: 'others',
}

const CreateDelegationScreens = {
    SELECT_EMPLOYEES: 'CreateDelegationSelectEmployees',
    SELECT_CONTACT: 'CreateDelegationSelectContact',
    ADD_NEW_NUMBER: 'CreateDelegationAddNewNumber',
    SET_DURATION: 'CreateDelegationSetDuration',
    CONFIRMATION: 'CreateDelegationConfirmation',
    SUCCESS: 'CreateDelegationSuccess',
} as const;

const MUSAND_DELEGATION_MODE = {
    TO_ME: 'toMe',
    FROM_ME: 'fromMe',
} as const;

const DateFormats = {
  DDMMYY: 'DD.MM.YYYY',
  YYMMDDHHMMSS: 'YYYY-MM-DDTHH:mm:ss',
  DDMMYYYY: 'DD-MM-YYYY',
  MMYYYY: 'MM.YYYY',
  DD: 'DD',
};

const MUSAND_DELEGATED_LABORER_STATUS = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
} as const;

export {
    EmployeeType,
    EmployeeSalaryScreens,
    ScheduleSalaryScreens,
    SalaryType,
    BulkFullSalaryScreens,
    SalaryTransactionStatus,
    MUSANED_SALARY_TYPES,
    PAYMENT_STATUS,
    SalaryHistoryType,
    MUSANED_PAYMENT_STATUS,
    MusanedPaymentStatusMapping,
    OTHER_REASON,
    DEDUCTION_REASON,
    CreateDelegationScreens,
    MUSAND_DELEGATION_MODE,
    MUSAND_DELEGATED_LABORER_STATUS,
    DateFormats,
}