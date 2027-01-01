import React from 'react';
import {I18nManager} from 'react-native';
import styles from './style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

type Props = {
  onPress?: () => void;
  title: LabelTranslationType;
  description?: LabelTranslationType;
  skeleton?: boolean;
};

const CheckoutInfoCard = ({onPress, title, description, skeleton}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <Card onPress={onPress} skeleton={skeleton}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text label={title} />
        <Icon
          name="mpArrowDownV2"
          style={{transform: [{rotate: I18nManager.isRTL ? '90deg' : '-90deg'}]}}
          fill={AppStylesV2.content_body}
          height={16}
          width={16}
        />
      </View>
      {description && (
        <>
          <PageSpace size={16} />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              label={description}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <Icon
              name="mpEditV2"
              fill={AppStylesV2.primary}
              height={16}
              width={16}
            />
          </View>
        </>
      )}
    </Card>
  );
};

export default CheckoutInfoCard;
