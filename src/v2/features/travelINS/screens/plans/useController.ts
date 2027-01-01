import { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { RatedProduct } from 'src/v2/features/travelINS/api/types';
import type { TravelINSNavProp } from 'src/v2/features/travelINS/routes/types';

export type TravelINSPlan = RatedProduct;

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<TravelINSNavProp>();
  const userWallets = useSelector(getUserWallets);
  const { policyId, plans, rateCode, setQuote } = useTravelINSFlow();
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(-1);
  const [expandedPlanIndex, setExpandedPlanIndex] = useState<number | null>();
  const [isGeneratingQuotation, setIsGeneratingQuotation] = useState(false);
  const walletNumber = userWallets?.[0]?.id ?? '';

  const onSelectPlan = useCallback((planIndex: number) => {
    setSelectedPlanIndex(planIndex);
  }, []);

  const onToggleBenefits = useCallback((planIndex: number) => {
    setExpandedPlanIndex((currentIndex) =>
      currentIndex === planIndex ? null : planIndex
    );
  }, []);

  const selectedPlan = useMemo(
    () => (selectedPlanIndex >= 0 ? plans[selectedPlanIndex] : undefined),
    [plans, selectedPlanIndex]
  );

  const onNextPress = useCallback(async () => {
    if (!selectedPlan || !policyId || isGeneratingQuotation) {
      return;
    }

    setIsGeneratingQuotation(true);
    try {
      const coverages = (selectedPlan.Coverages || []).map((coverage) => ({
        CoverageID: coverage.CoverageID
          ? Number(coverage.CoverageID)
          : undefined,
        IsSelected: coverage.IsSelected,
        CoverPremium: coverage.CoverPremium,
      }));

      const response = await API.API_Calls.TravelINS.generateQuotation(
        policyId,
        {
          PlanType: selectedPlan.PlanType,
          PlanTypeId: selectedPlan.PlanTypeId,
          TotalPremium: selectedPlan.TotalPremium,
          RateCode: rateCode,
          Coverages: coverages,
          walletNumber,
        }
      );

      if (response.withError) {
        throw response;
      }

      // pass the quotation response and selected plan to confirmation screen
      navigation.navigate(PrivateRoutes.TRAVEL_INS.CONFIRMATION, {
        quote: response.body,
        selectedPlan: selectedPlan,
      });
      setQuote(response.body);
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
    } finally {
      setIsGeneratingQuotation(false);
    }
  }, [
    selectedPlan,
    policyId,
    dispatch,
    isGeneratingQuotation,
    navigation,
    rateCode,
    walletNumber,
  ]);

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'General.Next' },
        amount: selectedPlan
          ? { value: selectedPlan.TotalPremium || 0, currency: 'SAR' }
          : undefined,
        disabled: !selectedPlan || isGeneratingQuotation,
        onPress: onNextPress,
      },
    }),
    [onNextPress, selectedPlan, isGeneratingQuotation]
  );

  return {
    expandedPlanIndex,
    footerProps,
    onSelectPlan,
    onToggleBenefits,
    plans,
    selectedPlanIndex,
    isLoadingPlans: false,
  };
};

export default useController;
