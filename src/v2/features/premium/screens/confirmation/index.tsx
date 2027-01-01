import React from 'react';

import Details from './details';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';
import {usePremiumConfirmController} from './useController';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';

type Props = NativeStackScreenProps<
  PremiumStackParamList,
  'PremiumConfirmation'
>;

const PremiumConfirmation: React.FC<Props> = () => {
  const {onConfirm} = usePremiumConfirmController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoC&P.PremConf.Title1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        acceptancelinks: [
          {
            label: {key: 'Accept.TNC'},
            buttonLabel: {key: 'TNC.Button2'},
            link: TermsAndConditions.PremiumTermsUrl,
          },
        ],
        primaryButton: {
          label: {key: 'General.Confirm'},
          onPress: onConfirm,
          loading: false,
          disabled: false,
        },
      }}>
      <Details />
    </ScreenWithScroll>
  );
};

export default PremiumConfirmation;
