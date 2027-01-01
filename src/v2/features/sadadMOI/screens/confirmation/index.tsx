import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';

import Details from './components/details';
import useMOIConfirmationController from './useController';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOIConfirmation'>;

const SadadMOIConfirmation: React.FC<Props> = () => {
  const {total, onConfirm} = useMOIConfirmationController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoC&P.AAmCC.Title1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Confirm'},
          onPress: onConfirm,
          amount: {
            value: total,
            hideAmount: true,
          },
        },
      }}>
      <Details />
    </ScreenWithScroll>
  );
};

export default SadadMOIConfirmation;
