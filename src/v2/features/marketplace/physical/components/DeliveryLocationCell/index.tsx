import React from 'react';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {type DeliveryLocationCellTypes} from './type';
import Button from 'src/v2/components/atoms/button';
import {useTranslation} from 'react-i18next';
import Divider from 'src/v2/components/atoms/divider';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Tags from 'src/v2/components/atoms/tags';
import Avatar from 'src/v2/components/atoms/avatar';
import View from 'src/v2/components/atoms/view';
import {getLocationNameLabel} from 'src/v2/features/marketplace/util';

const DeliveryLocationCell = (props: DeliveryLocationCellTypes) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {
    onEditPressed,
    onDeletePressed,
    iconName = 'mpLocationV2',
    title = '',
    subTitle = '',
    onSelect,
    isSelected = false,
  } = props;
  const {t} = useTranslation();
  return (
    <Card
      style={[styles.card, isSelected && styles.selectedCard]}
      onPress={onSelect}>
      <View style={styles.container}>
        <Avatar
          iconName={iconName}
          size={'small'}
          style={styles.avatar}
          backgroundColor={AppStylesV2.content_tertiary}
        />
        <View style={styles.contentContainer}>
          <View style={styles.titleContainer}>
            <Text
              label={getLocationNameLabel(title)}
              textSize="S"
              style={styles.titleText}
              numberOfLines={1}
            />
            {props?.isDefault && (
              <Tags
                type={'ACTIVE'}
                size="S"
                label={{key: 'neopStore.Saved.Label'}}
              />
            )}
          </View>
          <Text
            label={subTitle}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
          />
          <Divider type={'cell_divider'} />
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label={{key:"Delete.Button"}}
          type="tertiary_disabled"
          iconName="Trash"
          style={styles.button}
          onPress={onDeletePressed}
        />
        <PageSpace size={8} isHorizontal={true} />
        <Button
          label={{key:'Edit.Button'}}
          type="tertiary_default"
          iconName="Edit"
          style={styles.button}
          onPress={onEditPressed}
        />
      </View>
    </Card>
  );
};

export default DeliveryLocationCell;
