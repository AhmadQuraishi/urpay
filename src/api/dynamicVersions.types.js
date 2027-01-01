import type {APIResponseType} from '../util/types';

export interface DynamicVersionsInterface {
  dynamicVersions(
    req: DynamicVersionsReqType,
  ): Promise<{body: DynamicVersionsResType} & APIResponseType>;
}

export type DynamicVersionsReqType = {
  channelId: string,
  lang: string,
  localization?: {id: string, version: string},
  persona?: {
    age: string,
    poiNumber: string,
    lightTheme?: {
      id: string,
      version: string,
    },
    darkTheme?: {
      id: string,
      version: string,
    },
  },
};

export type DynamicVersionsResType = {};
