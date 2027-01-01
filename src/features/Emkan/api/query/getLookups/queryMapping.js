//@flow

import type {GetLookupsReqType, GetLookupsResType} from './quryType';
import {EmkanLookups} from './quryType';
import type {APIResponseType} from 'src/util/types';
import _ from 'lodash';

export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getLookupsReq(req: GetLookupsReqType) {
    return {
      lookupType: req.lookupType,
    };
  }
  getLookupsRes(
    res: GetLookupsResType,
  ): {body: EmkanLookups | null} & APIResponseType {
    const body = res.body;
    const validate = null;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const mapKeys = (obj) => {
      if (!obj) {
        return [];
      }
      return Object.keys(obj).map((k) => {
        return {value: k, label: obj[k]};
      });
    };
    const listOfNumber10 = _.reduce(
      _.range(11),
      (numbers, elem) => {
        numbers[elem] = elem;
        return numbers;
      },
      {},
    );
    const listOfNumber20 = _.reduce(
      _.range(1, 21),
      (numbers, elem) => {
        numbers[elem] = elem;
        return numbers;
      },
      {},
    );
    return {
      withError: false,
      body: {
        workingStatus: mapKeys(body.lookups?.WorkingStatus),
        sectorId: mapKeys(body.lookups?.EmployerSector),
        martialStatus: mapKeys(body.lookups?.MaritalStatus),
        housingType: mapKeys(body.lookups?.ResidentialStatus),
        militaryRank: mapKeys(body.lookups?.MilitaryRankLevels),
        ApplicationStatus: body.lookups?.ApplicationStatus,
        purposeOfFinance: mapKeys(body.lookups?.LoanPurpose),
        departmentID: mapKeys(body.lookups?.DepartmentID),
        occupationId: mapKeys(body.lookups?.occupation),
        familySize: mapKeys(listOfNumber20),
        numberDependentsWithEducationalFees: mapKeys(listOfNumber10),
      },
    };
  }
}
