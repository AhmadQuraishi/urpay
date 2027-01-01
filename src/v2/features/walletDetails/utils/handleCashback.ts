import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import { MonthlyCashback, YearlyCashback } from '../apis/types';


export const handleCashbackResponse = (
  monthly: YearlyCashback,
  AppStylesV2: any
): IKeyValViewProps[] => {
  const months: IKeyValViewProps[] = [];

  for (const year in monthly) {
    if (Object.prototype.hasOwnProperty.call(monthly, year)) {
      const monthsObj = monthly[year];

      for (const month in monthsObj) {
        if (Object.prototype.hasOwnProperty.call(monthsObj, month)) {
          const value = monthsObj[month as keyof MonthlyCashback];

          months.push({
            id: `${month} ${year}`,
            title: `${month} ${year}`,
            amount: value,
            amountColor: AppStylesV2.content_positive,
          });
        }
      }
    }
  }

  return months.reverse();
};
