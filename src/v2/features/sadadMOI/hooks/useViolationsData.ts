import {useMemo} from 'react';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {SadadMOIFeeItem} from 'src/v2/features/sadadMOI/api/moi.types';
import {BILLERS_META, MOI_BILLERS} from 'src/v2/features/sadadMOI/util';

import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';

export const useViolationsData = (
  violations: SadadMOIFeeItem[],
  search?: string
) => {
  const {AppStylesV2} = useTheme();

  return useMemo(
    () =>
      languageUtil
        .SearchItems(violations, search!, {}, ['violationNumber'])
        .map((item) => {
          const {violationNumber, violationAmount} = item || {};
          return {
            id: violationNumber,
            item,
            title: {
              key: 'SadadN.Violation.Label',
              interpolationMap: {number: violationNumber},
            },
            amount: violationAmount,
            status: {key: 'Unpaid.Status'},
            statusColor: AppStylesV2.content_negative,
            subtitle: '',
            avatar: {
              size: AVATAR_SIZES.SMALL,
              ...BILLERS_META[MOI_BILLERS.TRAFFIC_VIOLATION],
            },
          };
        }) as ICellViewProps[],
    [AppStylesV2, search, violations]
  );
};
