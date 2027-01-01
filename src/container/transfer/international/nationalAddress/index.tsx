import getTestId from 'src/util/getTestId';
import {MultiStepFlow} from 'src/components';
import React, {useCallback, useEffect, useState} from 'react';
import NationalAddressForm from 'src/container/transfer/international/nationalAddress/NationalAddressForm';
import NationalAddressThankYou from 'src/container/transfer/international/nationalAddress/NationalAddressThankYou';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'src/redux/redux.actions';
import {useNavigation} from '@react-navigation/core';
import NationalAddressMap from 'src/container/transfer/international/nationalAddress/NationalAddressMap';

export default function () {
  const [values, setValues] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const setFlowValues = useCallback(
    (val) => {
      setValues({...values, ...val});
    },
    [values]
  );

  useEffect(() => {
    // dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  return (
    <MultiStepFlow
      {...getTestId('MultiStepFlow.37237d35-92cd-4f1e-94fe-4d29091531d8')}
      unmountComp={false}
      keepComponentIndex={[0]}
      activeStep={activeStep}
      states={{
        setActiveStep: setActiveStep,
        values: values,
        setValues: setFlowValues,
        close: navigation.goBack,
      }}>
      <NationalAddressForm />
      <NationalAddressThankYou />
      <NationalAddressMap />
    </MultiStepFlow>
  );
}
