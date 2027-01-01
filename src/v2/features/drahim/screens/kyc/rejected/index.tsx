import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';
import ScreenWithScroll from '../../../../../components/templates/screens/screenWithScroll';
import View from '../../../../../components/atoms/view';
import Image from '../../../../../components/atoms/media/image';
import Title from '../../../../../components/atoms/title';
import Text from '../../../../../components/atoms/text';
import useRejectedController from './controller';
import styles from './styles';

const DrahimRejected: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { headerProps } = useRejectedController();

  return (
    <ScreenWithScroll headerProps={headerProps}>
      <View style={viewStyle.container}>
        <Image
          name="DrahimRejected"
          width={getScaleSize(262)}
          height={getScaleSize(262)}
          style={viewStyle.image}
          resizeMode="cover"
        />
        <View style={viewStyle.textContainer}>
          <Title
            label={{ key: 'neopWallet&Vas.NotApproved.Title' }}
            textSize="XXL"
            style={viewStyle.title}
          />
          <Text
            label={{ key: 'neopWallet&Vas.NotApproved.Description' }}
            textSize="S"
            style={viewStyle.description}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(DrahimRejected);
