import React, {useMemo} from 'react';
import {useDispatch} from 'react-redux';

import Screen from 'src/v2/components/templates/screens/screen';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';

import useController from '../useController';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import {BeneficiaryScreens} from '../../../../types';

export default function ConfirmScreen() {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const dispatch = useDispatch();

  const beneficiaryData = multiStepFlow?.states?.beneficiaryData || {};
  const {
    fullName = '',
    nickname = '',
    bankName = '',
    iban = '',
  } = beneficiaryData;

  const {validateLocalBeneficiary, loading} = useController();

  const ibanPrefix = iban.slice(0, 2);
  const ibanRest = iban.slice(2);

  const handleConfirm = async () => {
    try {
      const res = await validateLocalBeneficiary({fullName, nickname, iban});
      if (!res?.ok) {
        dispatch(
          SetToast('Validation failed. Please review your details.', 'danger')
        );
        return;
      }
      multiStepFlow?.goToScreen(BeneficiaryScreens.OTP);
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
    }
  };

  const handleBack = () => multiStepFlow?.goToScreen(BeneficiaryScreens.ADD);

  const handleCancel = () => {};
  const beneficiaryDetailsData = useMemo(
    () => [
      {
        id: 'name',
        title: {key: 'LocalTransfer.NewBeneficiary.Label4'},
        subtitle: fullName,
        trailingIconProps: {name: 'pen', onPress: handleBack},
      },
      {
        id: 'nickname',
        title: {key: 'LocalTransfer.NewBeneficiary.Label5'},
        subtitle: nickname,
        trailingIconProps: {name: 'pen', onPress: handleBack},
      },
    ],
    [fullName, nickname]
  );

  const bankDetailsData = useMemo(
    () => [
      {
        id: 'bankName',
        title: {key: 'LocalTransfer.NewBeneficiary.Label2'},
        subtitle: bankName,
      },
      {
        id: 'iban',
        title: {key: 'LocalTransfer.NewBeneficiary.Label1'},
        subtitle: `${ibanPrefix} ${ibanRest}`.trim(),
        trailingIconProps: {name: 'pen', onPress: handleBack},
      },
    ],
    [bankName, ibanPrefix, ibanRest]
  );
  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'Confirmation.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Confirm.Button'},
          onPress: handleConfirm,
          disabled: loading,
        },
      }}>
      <CardDetails
        header={{label: {key: 'BeneficiaryDetails.Header'}}}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={beneficiaryDetailsData}
      />

      <PageSpace />

      <CardDetails
        header={{label: {key: 'BankDetails.Button'}}}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={bankDetailsData}
      />
    </Screen>
  );
}
