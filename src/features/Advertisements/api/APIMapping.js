//@flow

import getTestId from 'urpay/utils/getTestId';
import type {APIResponseStructureType} from 'src/util/types';
import type {GetAdsReqType} from './APIType';
import _ from 'lodash';

class APIMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getAdsRes(res: any) {
    if (_.isEmpty(res)) return {withError: true};
    return {
      withError: res.type === 'banner' && !!res.img_url,
      body: res,
    };
  }
  getAdsReq(req: GetAdsReqType) {
    return {
      sn: req.screenName,
      w: Number.parseInt(req?.width),
      h: Number.parseInt(req.height),
      lat: req.latitude,
      lng: req.longitude,
      age: req.age,
      l: req.language,
      os: req.operationSystem,
      osv: req.operationSystemVersion,
      g: req.gender,
      ml: req.deviceModel,
      sc: req.scale,
      tr: req.tier,
      limit: req.limit || 1,
      nat: req.nationality,
      ir: req.incomeRange,
      jc: req.jobCategory,
      es: req.userEmploymentStatus,
      bis: req.salarySource,
      tm: req.theme,
      crds: req.cards,
      fl: req.isFirstTime,
    };
  }
}

export default APIMapping;
