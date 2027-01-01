import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'src/util';

export const INTERNATIONAL_CURRENCY_FLOW = {
  PRICE_ESTIMATOR: 'priceEstimator',
  NEW_BENEFICIARY: 'newBeneficiary',
};

const NEW_BENEFICIARY_DYNAMIC_RESET = {
  requiredDynamicFields: [],
  dynamicFieldsLabels: [],
  dynamicFormValues: [],
  dynamicFieldsLabelValue: [],
  nextStep: null,
};

/**
 * Currency selection UI: loads options and submits next step (no API calls in the screen).
 * @param {string} flow
 */
export function useInternationalCurrencyStep(flow, multiStepContext) {
  const dispatch = useDispatch();
  const isBeneficiary = flow === INTERNATIONAL_CURRENCY_FLOW.NEW_BENEFICIARY;
  const bag = isBeneficiary ? multiStepContext.values : multiStepContext.state;
  const countryCode = bag.country?.countryCode;
  const deliveryOption = bag.deliveryOption;
  const setValues = multiStepContext.setValues;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [countryCurrencies, setCountryCurrencies] = useState([]);
  const [selectedItem, setSelectedItem] = useState(() => bag.currency);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!countryCode || !deliveryOption) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const {ok, list} = await fetchCurrenciesByCountryAndDeliveryOption(
        countryCode,
        deliveryOption,
        dispatch
      );
      if (cancelled) {
        return;
      }
      if (ok) {
        setCountryCurrencies(list);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [countryCode, deliveryOption, dispatch]);

  const submit = useCallback(async () => {
    if (!selectedItem) {
      return;
    }
    if (flow === INTERNATIONAL_CURRENCY_FLOW.PRICE_ESTIMATOR) {
      setValues({
        currency: selectedItem,
        activeStep: 3,
        skippedCurrencyStep: false,
      });
      return;
    }
    setSubmitting(true);
    const v = multiStepContext.values;
    await submitNewBeneficiaryCurrency({
      dispatch,
      countryCode: v.country.countryCode,
      deliveryOption: v.deliveryOption,
      selectedItem,
      countryCurrencies,
      setValues,
      activeStep: v.activeStep,
      nextStep: v.nextStep,
    });
    setSubmitting(false);
  }, [
    flow,
    dispatch,
    multiStepContext.values,
    selectedItem,
    countryCurrencies,
    setValues,
  ]);

  return {
    loading,
    submitting,
    countryCurrencies,
    selectedItem,
    setSelectedItem,
    submit,
  };
}

/**
 * After delivery option is chosen: loads currencies; if exactly one, resolves MTO (add-beneficiary
 * only) and skips the currency step; otherwise advances to the currency screen.
 */
export function useResolveCurrencyAfterDelivery() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const resolveAfterDeliveryForPriceEstimator = useCallback(
    async ({
      countryCode,
      deliveryOption,
      deliveryOptionsCount,
      setValues,
    }) => {
      const currenciesResponse = await API.API_Calls.ManageMTO.getCurrencies({
        deliveryOptionCode: deliveryOption,
        countryIso3Code: countryCode,
      });
      if (currenciesResponse.withError) {
        dispatch(
          SetToast(API.getErrorMessage(currenciesResponse.errorCode), 'danger')
        );
        return;
      }
      const list = currenciesResponse.body || [];

      if (list.length === 1) {
        const currency = list[0].value;
        setValues({
          deliveryOption,
          deliveryOptionsCount,
          currency,
          activeStep: 3,
          skippedCurrencyStep: true,
        });
        return;
      }

      setValues({
        deliveryOption,
        deliveryOptionsCount,
        activeStep: 2,
        skippedCurrencyStep: false,
      });
    },
    [dispatch]
  );

  const resolveAfterDeliveryForNewBeneficiary = useCallback(
    async ({
      countryCode,
      deliveryOption,
      deliveryOptionsCount,
      setValues,
      currentActiveStep,
    }) => {
      const currenciesResponse = await API.API_Calls.ManageMTO.getCurrencies({
        deliveryOptionCode: deliveryOption,
        countryIso3Code: countryCode,
      });
      if (currenciesResponse.withError) {
        dispatch(
          SetToast(API.getErrorMessage(currenciesResponse.errorCode), 'danger')
        );
        return;
      }
      const list = currenciesResponse.body || [];

      if (list.length === 1) {
        const currency = list[0].value;
        const mtoResponse = await API.API_Calls.Beneficiaries.getSupportedMTOs({
          countryCode,
          deliveryOption,
          currency: currency.currencyIso3Code,
          journeyType: Util.Constants.TRANSFER_JOURNEY.ADD_BENEFICIARY,
        });
        if (mtoResponse.withError === true) {
          dispatch(SetToast(API.getErrorMessage(mtoResponse.errorCode), 'danger'));
          return;
        }
        const selectedMTO = pickDefaultMto(mtoResponse.body);
        setValues({
          ...NEW_BENEFICIARY_DYNAMIC_RESET,
          selectedMTO,
          currency,
          numOfCurrencies: 1,
          currenciesList: list,
          numOfDeliveryOptions: deliveryOptionsCount,
          activeStep: currentActiveStep + 2,
          skippedCurrencyStep: true,
        });
        return;
      }

      setValues({
        ...NEW_BENEFICIARY_DYNAMIC_RESET,
        numOfDeliveryOptions: deliveryOptionsCount,
        activeStep: currentActiveStep + 1,
        skippedCurrencyStep: false,
      });
    },
    [dispatch]
  );

  const proceedAfterDeliverySelection = useCallback(
    async ({
      flow,
      countryCode,
      deliveryOption,
      deliveryOptionsCount,
      setValues,
      currentActiveStep,
    }) => {
      if (!countryCode || !deliveryOption) {
        return;
      }
      setLoading(true);
      try {
        if (flow === INTERNATIONAL_CURRENCY_FLOW.PRICE_ESTIMATOR) {
          await resolveAfterDeliveryForPriceEstimator({
            countryCode,
            deliveryOption,
            deliveryOptionsCount,
            setValues,
          });
        } else {
          await resolveAfterDeliveryForNewBeneficiary({
            countryCode,
            deliveryOption,
            deliveryOptionsCount,
            setValues,
            currentActiveStep,
          });
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, resolveAfterDeliveryForPriceEstimator, resolveAfterDeliveryForNewBeneficiary]
  );

  return {proceedAfterDeliverySelection, loading};
}

/**
 * Back navigation for the international currency flows: if currency was skipped after delivery,
 * step 3 should return to delivery (1), not currency (2).
 */
export function getPrevActiveStepForCurrencyFlow(
  activeStep,
  skippedCurrencyStep
) {
  if (activeStep === 3 && skippedCurrencyStep === true) {
    return 1;
  }
  return activeStep - 1;
}

// -----------------------------
// Helpers (kept at end of file)
// -----------------------------

function pickDefaultMto(body) {
  let selectedMTO = Util.Constants.TRANSFER_OPTIONS.MONEYGRAM;
  if (body.defaultMto) {
    selectedMTO = body.defaultMto;
  } else if (
    body.mtos?.find((mto) => mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM)
  ) {
    selectedMTO = Util.Constants.TRANSFER_OPTIONS.MONEYGRAM;
  } else if (
    body.mtos?.find((mto) => mto === Util.Constants.TRANSFER_OPTIONS.TRANSFAST)
  ) {
    selectedMTO = Util.Constants.TRANSFER_OPTIONS.TRANSFAST;
  } else if (
    body.mtos?.find((mto) => mto === Util.Constants.TRANSFER_OPTIONS.H2H)
  ) {
    selectedMTO = Util.Constants.TRANSFER_OPTIONS.H2H;
  } else if (
    body.mtos?.find((mto) => mto === Util.Constants.TRANSFER_OPTIONS.WU)
  ) {
    selectedMTO = Util.Constants.TRANSFER_OPTIONS.WU;
  } else if (
    body.mtos?.find((mto) => mto === Util.Constants.TRANSFER_OPTIONS.RIA)
  ) {
    selectedMTO = Util.Constants.TRANSFER_OPTIONS.RIA;
  }
  return selectedMTO;
}

async function fetchCurrenciesByCountryAndDeliveryOption(
  countryCode,
  deliveryOption,
  dispatch
) {
  try {
    const currenciesResponse = await API.API_Calls.ManageMTO.getCurrencies({
      deliveryOptionCode: deliveryOption,
      countryIso3Code: countryCode,
    });
    if (currenciesResponse.withError) {
      dispatch(
        SetToast(API.getErrorMessage(currenciesResponse.errorCode), 'danger')
      );
      return {ok: false, list: []};
    }
    return {ok: true, list: currenciesResponse.body || []};
  } catch (e) {
    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    return {ok: false, list: []};
  }
}

async function submitNewBeneficiaryCurrency({
  dispatch,
  countryCode,
  deliveryOption,
  selectedItem,
  countryCurrencies,
  setValues,
  activeStep,
  nextStep,
}) {
  try {
    const response = await API.API_Calls.Beneficiaries.getSupportedMTOs({
      countryCode,
      deliveryOption,
      currency: selectedItem.currencyIso3Code,
      journeyType: Util.Constants.TRANSFER_JOURNEY.ADD_BENEFICIARY,
    });
    if (response.withError === true) {
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      return false;
    }
    const selectedMTO = pickDefaultMto(response.body);
    setValues({
      selectedMTO: selectedMTO,
      currency: selectedItem,
      numOfCurrencies: countryCurrencies.length,
      currenciesList: countryCurrencies,
      activeStep: nextStep ?? activeStep + 1,
      nextStep: null,
      skippedCurrencyStep: false,
    });
    return true;
  } catch (e) {
    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    return false;
  }
}
