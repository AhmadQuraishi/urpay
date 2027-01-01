import React from 'react';
import View from 'src/v2/components/atoms/view';
import Image from 'src/v2/components/atoms/media/image';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface ICardFrontProps {
  coverUrl: string;
}

const CardFront: React.FC<ICardFrontProps> = ({coverUrl}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={viewStyle.rewardCard}>
      {coverUrl ? (
        <Image
          name={coverUrl}
          style={viewStyle.rewardsCoverImage}
          resizeMode="cover"
        />
      ) : null}
    </View>
  );
};

export default React.memo(CardFront);
