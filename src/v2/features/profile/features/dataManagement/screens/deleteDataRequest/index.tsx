import React from 'react';

import { useStyle } from 'src/Theme/useStyle';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Screen from 'src/v2/components/templates/screens/screen';

import styles from './styles';

const DataDeletionRequestScreen: React.FC = () => {
  const viewStyle = useStyle(styles);

  return (
    <Screen
      headerProps={{
        headerLabel: { key: 'neopProfile&Settings.DeleteReq.Header' },
        closeIndicator: 'POP',
      }}
    >
      <View style={viewStyle.content}>
        <View style={viewStyle.illustration}>
          <Image
            name="DrahimRejected"
            width={262.4}
            height={262.4}
            resizeMode="contain"
            style={viewStyle.image}
          />
        </View>
        <View style={viewStyle.message}>
          <Text
            label={{ key: 'neopProfile&Settings.DeleteReq.Title' }}
            textSize="XXL"
            weight="bold"
            align="center"
          />
          <Text
            label={{ key: 'neopProfile&Settings.DeleteReq.Description' }}
            textSize="M"
            align="center"
            color={viewStyle.description.color}
            style={viewStyle.description}
          />
        </View>
      </View>
    </Screen>
  );
};

export default React.memo(DataDeletionRequestScreen);
