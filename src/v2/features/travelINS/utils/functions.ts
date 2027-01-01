import type {
  TakafulTravelConfig,
  TakafulTravelPlan,
} from 'src/util/types.remote-config.ts';
import { Util } from 'src/util';

import type { TravelINSDuration } from '../routes/types';
import moment from 'moment/moment';

type LongTripDuration = Exclude<TravelINSDuration, 'oneTrip'>;

// Ids are per marital status and gender: [male id, female id]
const MARITAL_STATUS_IDS: Record<string, [string, string]> = {
  single: ['1', '2'],
  married: ['3', '4'],
  divorced: ['5', '6'],
  separated: ['7', '8'],
  widowed: ['9', '10'],
  others: ['11', '12'],
};

class Utils {
  GetMaritalStatusId(maritalStatus?: string, gender?: string): string {
    const ids = MARITAL_STATUS_IDS[(maritalStatus ?? '').trim().toLowerCase()];
    if (!ids) return '';

    return gender?.trim().toLowerCase() === 'female' ? ids[1] : ids[0];
  }

  #Config: TakafulTravelConfig | undefined;

  GetConfig(): TakafulTravelConfig | undefined {
    if (!this.#Config) {
      this.#Config = Util.RemoteConfig.getTakafulTravelConfig();
    }
    return this.#Config || {};
  }

  GetPlanConfig(planId: string): TakafulTravelPlan {
    this.GetConfig();
    return this.#Config?.plan?.[planId] || ({} as TakafulTravelPlan);
  }

  GetPolicyEndDate(startDate: Date, duration: LongTripDuration): Date {
    const daysToAdd = duration === 'oneYear' ? 365 : 730;

    return moment(startDate).add(daysToAdd, 'days').subtract(1, 'day').toDate();
  }
}

const TravelINSUtils = new Utils();

export default TravelINSUtils;
