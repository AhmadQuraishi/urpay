import * as React from 'react';

import { useTheme } from 'src/Theme/useTheme';
import IconButton from 'src/v2/components/atoms/iconButton';
import useController from './controller';
import View from 'src/v2/components/atoms/view';
import CardDetailsModal from './cardDetailsModal';

export const ShowCardDetails = (): React.ReactElement | null => {
  const { AppStylesV2 } = useTheme();

  const { checkCanViewCardDetails, loading } = useController();

  return (
    <>
      <View
        style={{ position: 'relative', alignSelf: 'center' }}
        skeleton={loading}
      >
        <IconButton
          iconName="EyeOpen"
          label={{ key: 'ShowDetails.Button' }}
          type="secondary_default"
          textColor={AppStylesV2.content_action_light}
          onPress={checkCanViewCardDetails}
        />
      </View>
      <CardDetailsModal />
    </>
  );
};
