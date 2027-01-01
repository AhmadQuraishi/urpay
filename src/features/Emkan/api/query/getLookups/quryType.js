//@flow

export type GetLookupsReqType = {
  lookupType: string,
};

export type GetLookupsResType = {
  lookups: {
    WorkingStatus: {},
    EmployerSector: {},
    ResidentialStatus: {},
    MilitaryRankLevels: {},
    ApplicationStatus: {},
    MaritalStatus: {},
    LoanPurpose: {},
    DepartmentID: {},
    occupation: {},
  },
};
