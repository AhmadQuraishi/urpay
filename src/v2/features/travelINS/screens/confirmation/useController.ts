import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { TravelINSNavProp } from 'src/v2/features/travelINS/routes/types';
import { dateFormatter } from 'src/util/dateUtil';
import TravelINSUtils from 'src/v2/features/travelINS/utils/functions.ts';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import { useTheme } from 'src/Theme/useTheme';

const useTravelINSConfirmController = () => {
  const navigation = useNavigation<TravelINSNavProp>();
  const route = useRoute();

  const {
    policyId,
    formValues,
    quote: contextQuote,
    selectedPlan: contextSelectedPlan,
  } = useTravelINSFlow();

  const params = (route.params || {}) as any;
  const selectedPlan = params.selectedPlan || contextSelectedPlan;
  const { AppStylesV2 } = useTheme();

  const onConfirm = useCallback(() => {
    if (!policyId) {
      return;
    }

    navigation.navigate(PrivateRoutes.TRAVEL_INS.OTP);
  }, [policyId, navigation]);

  const travelerDetails = useMemo<IKeyValViewProps[]>(() => {
    const fv = formValues;
    if (!fv) return [];
    return [
      {
        id: 'poi',
        title: { key: 'neopC&P.TravelDets.Label1' },
        subtitle: fv.poi || '-',
      },
      {
        id: 'poi-expiry',
        title: { key: 'neopC&P.TravelDets.Label2' },
        subtitle: dateFormatter(fv.idExpiry, false) || '-',
      },
      {
        id: 'english-name',
        title: { key: 'neopC&P.TravelDets.Label3' },
        subtitle: fv.name || '-',
      },
      {
        id: 'dob',
        title: { key: 'neopC&P.TravelDets.Label10' },
        subtitle: dateFormatter(fv.dob, false) || '-',
      },
      {
        id: 'passport',
        title: { key: 'neopC&P.TravelDets.Label11' },
        subtitle: fv.passport || '-',
      },
      // {
      //   id: 'passport-expiry',
      //   title: { key: 'neopC&P.TravelDets.Label12' },
      //   subtitle: dateFormatter(fv.passportExpiry, false) || '-',
      // },
      {
        id: 'mobile',
        title: { key: 'neopC&P.TravelDets.Label13' },
        subtitle: fv.mobile || '-',
      },
      {
        id: 'email',
        title: { key: 'neopC&P.TravelDets.Label14' },
        subtitle: fv.email || '-',
      },
    ];
  }, [formValues]);

  const insuranceDetails = useMemo<IKeyValViewProps[]>(() => {
    const plan = selectedPlan;
    const config = TravelINSUtils.GetPlanConfig(plan.PlanTypeId!);
    return [
      {
        id: 'plan-category',
        title: { key: 'neopC&P.TravelDets.Label4' },
        subtitle: { key: 'neopC&P.TripType.Label1' },
      },
      {
        id: 'plan-type',
        title: { key: 'neopC&P.ConfDets.Label6' },
        subtitle: (config.title ? { key: config.title } : plan.PlanType) || '-',
      },
      {
        id: 'travelers',
        title: { key: 'neopC&P.TravelDets.Label6' },
        subtitle: '1',
      },
    ];
  }, [selectedPlan, contextQuote]);

  const amountDetails = useMemo<IKeyValViewProps[]>(() => {
    const q = contextQuote || {};
    return [
      {
        id: 'amount',
        title: { key: 'neopC&P.TravelDets.Label7' },
        amount:
          q.NetPremium ?? q.TotalPremium ?? selectedPlan?.TotalPremium ?? 0,
        currency: 'SAR',
      },
      {
        id: 'discount',
        title: { key: 'neopC&P.TravelDets.Label8' },
        amount: Math.abs(q.OptionalDiscountAmount ?? 0),
        currency: 'SAR',
        amountProps: { textColor: AppStylesV2.content_positive },
      },
      {
        id: 'total',
        title: { key: 'neopC&P.TravelDets.Label9' },
        amount: q.TotalPremium ?? selectedPlan?.TotalPremium ?? 0,
        currency: 'SAR',
      },
    ];
  }, [contextQuote, selectedPlan]);

  return {
    onConfirm,
    policyId,
    travelerDetails,
    insuranceDetails,
    amountDetails,
  } as const;
};

export default useTravelINSConfirmController;
