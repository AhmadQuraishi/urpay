// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const ManageExpenseAction = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);
  const dispatch = useDispatch();

  const takeAction = async () => {
    switch (multiStepContext.actionType) {
      case 'SendReminders':
        try {
          setSubmitting(true);
          const response = await API.API_Calls.Splitwise.settleExpenseShare({
            expenseId: multiStepContext.expenseId,
            groupId: multiStepContext.groupId,
            shareId: multiStepContext.expenseDetails.shareId,
            sharePartyId: multiStepContext.expenseDetails.sharePartyId,
          });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            setSubmitting(false);
            return;
          }
          //multiStepContext.setActiveStep(4);
        } catch (e) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        setSubmitting(false);
        break;
      case 'ManualSettlement':
        try {
          setSubmitting(true);
          const response = await API.API_Calls.Splitwise.settleExpenseShare({
            expenseId: multiStepContext.expenseId,
            groupId: multiStepContext.groupId,
            shareId: multiStepContext.expenseDetails.shareId,
            sharePartyId: multiStepContext.expenseDetails.sharePartyId,
          });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            setSubmitting(false);
            return;
          }
          //multiStepContext.setActiveStep(4);
        } catch (e) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        setSubmitting(false);
        break;
    }
  };

  return (
    <View {...getTestId('View.6233dcdc-80e7-4fa5-9144-5ca21a0e8bfa')}>
      <Text
        {...getTestId('Text.47f18d8e-2770-46ea-9d2e-52515eb0a3f7')}
        color={AppStylesV2.content_paragraph}
        size={6}
        weight={'bold'}>
        EXPENSE DETAILS
      </Text>
      <PageSpace
        {...getTestId('PageSpace.7563ad64-8462-4d0d-be7c-de4a767a71b1')}
      />
      {/*<LabelValue data={multiStepContext.values?.details} /> */}
      <PageSpace
        {...getTestId('PageSpace.b8890cd6-0133-4a23-ba3e-dd64e7e6c071')}
      />
      <Text
        {...getTestId('Text.21ade524-c331-4873-8be4-b3384c74658d')}
        color={AppStylesV2.content_paragraph}
        size={6}
        weight={'bold'}>
        EXPENSE DETAILS
      </Text>
      <PageSpace
        {...getTestId('PageSpace.b936c0a0-86d8-4bc8-b9b0-4995c70a10fc')}
      />
      {/*<LabelValue data={multiStepContext.values?.details} /> */}
      <PageSpace
        {...getTestId('PageSpace.59edd5f4-2115-4775-bf18-1fe011845ada')}
      />
      <ConfirmSlider
        {...getTestId('ConfirmSlider.bfeec70d-8ac7-4a3d-85eb-df1042d4b6c0')}
        isModel={true}
        isDisabled={submitting}
        loading={submitting}
        placeHolder={t('transfer.confirm')}
        onConfirm={props.onConfirm}
      />
    </View>
  );
};
