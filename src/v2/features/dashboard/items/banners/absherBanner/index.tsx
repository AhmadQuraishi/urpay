import React, {memo, useCallback} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

import {useTheme} from 'src/Theme/useTheme';
import {getUserUpgradeConsumerRules} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {isAbsherEligible} from 'src/v2/features/verification/utils/handleNafathPurpose';
import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import Disclaimer from 'src/v2/components/molecules/disclaimer';

const AbsherBanner = () => {
  const navigation = useNavigation<any>();
  const {AppStylesV2} = useTheme();

  const rules = useSelector(getUserUpgradeConsumerRules);

  const isEntitled =
    Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.ABSHER)
      ?.entitled === true;

  const handlePress = useCallback(() => {
    navigation.navigate(PrivateRoutes.ABSHER.CONSENT);
  }, [navigation]);

  if (!isEntitled || !isAbsherEligible(rules)) {
    return null;
  }

  return (
    <DashboardItemView>
      <View style={{paddingHorizontal: AppStylesV2.page_padding}}>
        <Disclaimer
          message={'neopLog&Reg.AbsherCon.Hint'}
          type={'warning'}
          actionLabel={{key: 'GiveConsent.Button'}}
          onActionPress={handlePress}
          showCloseButton={false}
        />
      </View>
    </DashboardItemView>
  );
};
export default memo(AbsherBanner);
