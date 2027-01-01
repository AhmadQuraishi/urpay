import { memo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import styles from '../style';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import Button from 'src/v2/components/atoms/button';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { Util } from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';

interface IEmptyViewProps {
  onPress: () => void;
  headerLabel?: LabelTranslationType;
}

const EmptyView: React.FC<IEmptyViewProps> = ({
  onPress,
  headerLabel = { key: 'Urpay Cards' },
}) => {
  const style = useStyle(styles);
  const isKid = Util.Functions.isKidAccount();

  return (
    <Card
      onPress={onPress}
      style={[style.emptyCardContainer, isKid && style.emptyCardContainerKid]}
    >
      <View style={style.emptyCardImageContainer}>
        <Image
          name={
            languageUtil.isRTL() && !isKid
              ? 'emptyCards_Revamp#RTL'
              : 'emptyCards_Revamp'
          }
          resizeMode="cover"
          style={style.emptyCardImage}
        />
      </View>

      <View style={style.emptyCardContent}>
        <View style={style.emptyCardTexts}>
          <Title
            label={{ key: 'neopDashboard.GetCard.Label' }}
            textSize="XS"
            weight="bold"
          />
          <Title
            label={{ key: 'neopDashboard.GetCard.Title' }}
            textSize="XXL"
            weight="bold"
            numberOfLines={2}
            style={style.emptyCardTitle}
          />
        </View>
        <Button
          appearance="button_medium"
          type="primary_default"
          label={{ key: 'ApplyNow.Button' }}
          onPress={onPress}
          style={style.emptyCardButton}
        />
      </View>
    </Card>
  );
};

export default memo(EmptyView);
