// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SplitContactCard} from '../expensesAddExpense/splitContactCard';
import {useRef} from 'react';
import {ManageExpenseManualSettlement} from './manageExpenseManualSettlement';
import {useTheme} from 'src/Theme/useTheme';

type Props = {share: Object};
export const ManageExpenseShareDetails = ({
  share,
  splitOption,
  index,
}): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);
  const dispatch = useDispatch();
  const settelRef = useRef();
  const getStatus = (settled) => {
    if (settled) {
      return {
        text: t('expenses.settled'),
        color: AppStylesV2.content_positive,
        action: '',
      };
    } else {
      if (multiStepContext.data.paidByMe) {
        return {
          text: t('expenses.messages.markAsSettled'),
          color: AppStylesV2.secondary_yellow,
          action: openManualSettle,
        };
      } else {
        return {
          text: t('expenses.pending'),
          color: AppStylesV2.content_paragraph,
          action: '',
        };
      }
    }
  };

  const openManualSettle = () => {
    settelRef.current.open();
  };

  return (
    <View
      {...getTestId('View.00684bff-62fc-45ce-8c35-5d70a61c5349' + index)}
      style={{width: '100%'}}>
      <SplitContactCard
        {...getTestId('SplitContactCard.ca9e4faf-a508-4f8e-a070-28902b427a38')}
        key={`contact-${share.shareId}`}
        type={'confirm'}
        name={share.sharePartyNickname}
        mobile={share.sharePartyMobile}
        id={share.shareId}
        index={share.shareId}
        currency={'SAR'}
        amount={
          share.shareAmount || share.sharePercentage || share.shareSharesNumber
        }
        sharePartyId={share.sharePartyId}
        splitOption={splitOption}
        sharValue={
          share.shareSharesNumber === undefined
            ? share.sharePercentage
            : share.shareSharesNumber
        }
        status={getStatus(share.shareSettled)}
      />
      <ManageExpenseManualSettlement
        {...getTestId(
          'ManageExpenseManualSettlement.c5e85650-8dbb-4bf8-b9b3-fda3587fdd05'
        )}
        shareId={share.shareId}
        sharePartyId={share.sharePartyId}
        shareMobile={share.sharePartyMobile}
        shareName={share.sharePartyNickname}
        ref={settelRef}
      />
    </View>
  );
};
