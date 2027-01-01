import * as React from 'react';
import {useCallback, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import languageUtil from 'src/util/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {formatDateLocalized} from 'src/util/dateUtil';
import Button from 'src/v2/components/atoms/button';
import {View} from 'react-native';
import DaysUntilNextPayment from 'src/v2/features/musand/components/scheduleDetailsPaymentState';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import Card from 'src/v2/components/atoms/card';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {useFlatBenefits} from 'src/v2/features/premium/hooks/useFlatBenefits';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumSettings'>;

const PremiumSettings: React.FC<Props> = () => {
  const navigation = useNavigation<PremiumNavigationProp>();
  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumSettings'>>();
  const {premiumInfo} = route.params || {};

  const [loading, setLoading] = useState(false);
  const [isAutoRenewalEnabled, setIsAutoRenewalEnabled] = useState(
    !!premiumInfo?.autoRenewal
  );

  const modalRef = useRef<any>();

  const {t} = useTranslation();
  const dispatch = useDispatch();

  const {NextCycleDate, descriptionEN, descriptionAR, amount} =
    premiumInfo || {};

  const daysLeft = useMemo(() => {
    if (!NextCycleDate) return 0;
    const now = new Date();
    const end = new Date(NextCycleDate);
    const diffMs = end.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }, [NextCycleDate]);

  const onToggleRenewal = useCallback(async () => {
    try {
      modalRef.current?.close();
      setLoading(true);
      const response = await API.API_Calls.PremiumV2.updatePremiumStatus({
        enabledFlag: !isAutoRenewalEnabled,
      });
      if (response.withError) {
        throw response;
      }
      if (isAutoRenewalEnabled) {
        dispatch(SetToast(t('UrpayTi.Disabled.SuccessMsg'), 'success'));
      }
      setIsAutoRenewalEnabled(!isAutoRenewalEnabled);
    } catch (e: any) {
      console.error({getPeriodsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch, isAutoRenewalEnabled, t]);

  const onPressAutoSwitch = useCallback(() => {
    modalRef.current.open();
  }, []);

  const {AppStylesV2} = useTheme();

  const benefitsData = useFlatBenefits(3);

  const details : IKeyValViewProps[] = useMemo(() => {
    return [
      {
        id: '1',
        title: {key: 'neopPrem.SubDet.Label2'},
        subtitle: languageUtil.GetVariableTranslation({
          en: descriptionEN,
          ar: descriptionAR,
        }),
      },
      {
        id: '2',
        title: {key: 'neopPrem.SubDet.Label3'},
        subtitle: NextCycleDate ? formatDateLocalized(NextCycleDate) : '',
      },
      {
        id: '3',
        title: {key: 'neopPrem.SubDet.Label4'},
        amount: String(amount?.value),
      },
    ];
  }, [NextCycleDate, amount, descriptionAR, descriptionEN]);

  return (
    <ScreenWithScroll
      isRefresh={false}
      screenLoader={loading}
      headerProps={{
        headerLabel: {key: 'neoC&P.PremConf.Section2'},
        subTitleLabel: {key: 'neopPrem.SubDet.Description'},
        closeIndicator: 'BOTH',
      }}>
      <View style={{rowGap: AppStylesV2.page_padding}}>
        <Card>
          <DaysUntilNextPayment daysLeft={daysLeft} key={'1'} />
        </Card>
        <CardDetails
          header={{
            label: {key: 'neoC&P.PremConf.Section2'},
          }}
          data={details}
          cellType='keyValCellView'
        />
        <CardDetails
          header={{
            label: {key: 'neopPrem.SubDet.Section2'},
            onPress: () =>
              navigation.navigate(PrivateRoutes.PREMIUM.BENEFITS_FLAT),
          }}
          cellType={CellType.CELL_VIEW}
          data={benefitsData}
        />
        {isAutoRenewalEnabled ? (
          <Button
            onPress={onPressAutoSwitch}
            label={{key: 'Cancel Plan'}}
            appearance={'button_large'}
            type={'negative_state'}
          />
        ) : (
          <Button
            onPress={onToggleRenewal}
            label={{key: 'Renew Plan'}}
            appearance={'button_large'}
            type={'secondary_default'}
          />
        )}
      </View>
      <InfoModal
        ref={modalRef}
        isOpen={false}
        titleLabel={{key: 'neopC&P.CanSub.Title'}}
        messageLabel={{key: 'neopC&P.CanSub.Description'}}
        icon={{
          name: 'warningIcon',
          color: AppStylesV2.content_action,
          backgroundColor: AppStylesV2.content_action_light,
        }}
        primaryButton={{
          label: {key: 'Delete.Button'},
          action: onToggleRenewal,
          type: 'primary_default',
        }}
        secondaryButton={{
          type: 'secondary_default',
          label: {key: 'Back.Button'},
          action: () => modalRef.current?.close(),
        }}
      />
    </ScreenWithScroll>
  );
};
export default PremiumSettings;
