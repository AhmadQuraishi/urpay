import {useMemo} from 'react';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {SadadSavedBillType} from 'src/v2/features/sadad/api/types';
import SadadUtils, {MergedBillT} from 'src/v2/features/sadad/util';

import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';

export const useSadadBillsData = (
  bills: ((SadadSavedBillType | MergedBillT) & {priceWithVat?: string})[],
  search?: string
) => {
  const {AppStylesV2} = useTheme();

  return useMemo(() => {
    return languageUtil
      .SearchItems(
        bills,
        search!,
        {
          en: 'billerNameAr',
          ar: 'billerNameEn',
        },
        ['alias', 'billNumber', 'billingAccount'],
        false
      )
      .map((bill) => {
        const {
          billId,
          alias,
          billerNameAr,
          billerNameEn,
          billerId,
          priceWithVat,
          billAmount,
          billStatusCode,
          typeOfPayment,
        } = bill || {};
        return {
          id: billId,
          item: bill,
          title: SadadUtils.GetBillName({alias, billerNameAr, billerNameEn}),
          subtitle: bill.billNumber || bill.billingAccount,
          amount: String(priceWithVat || billAmount || 0),
          ...SadadUtils.GetBillStatusText(
            billStatusCode,
            typeOfPayment!,
            AppStylesV2
          ),
          avatar: {
            size: AVATAR_SIZES.SMALL,
            imageName: SadadUtils.GetBillIcon(billerId),
            backgroundColor: 'transparent',
            borderWidth: 1.2,
            withBorder: true,
          },
        };
      }) as ICellViewProps[];
  }, [AppStylesV2, bills, search]);
};
