import React, {memo, useCallback, useState} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import Screen from 'src/v2/components/templates/screens/screen';
import Link from 'src/v2/components/atoms/link';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';

const CustomizeDashboard: React.FC<any> = () => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {data, onReset, onSave, handleDragEnd} = useController();
  const [isDradding, setDragging] = useState(true);

  const renderItem = useCallback(
    ({item, drag, isActive}: RenderItemParams<any>) => {
      return (
        <ScaleDecorator activeScale={isActive ? 1 : 0}>
          <Card style={style.itemContainer}>
            <View style={style.iconTextContainer}>
              <TouchableOpacity onPressIn={drag}>
                <Icon
                  name="menuV2"
                  height={25}
                  width={25}
                  fill={AppStylesV2.border_dark}
                />
              </TouchableOpacity>

              <Text label={{key: item.name}} textSize="M" />
            </View>
            <View style={style.skeleton}>
              <Icon name={item.orderIcon} fill={AppStylesV2.border_dark} />
            </View>
          </Card>
        </ScaleDecorator>
      );
    },
    []
  );

  return (
    <Screen
      headerProps={{
        type: 'default',
        headerLabel: {key: 'UrpayDash.Custom.Header'},
        subTitleLabel: {key: 'UrpayDash.Sections.Description'},
        rightComponent: (
          <Link
            label={{key: 'Reset.Button'}}
            onPress={onReset}
            textSize="XS"
          />
        ),
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Save.Button'},
          onPress: onSave,
          disabled: isDradding,
        },
      }}>
      <DraggableFlatList
        showsVerticalScrollIndicator={false}
        data={data}
        onDragBegin={() => setDragging(true)}
        onDragEnd={({data}) => {
          handleDragEnd(data);
          setDragging(false);
        }}
        keyExtractor={(item, index) => item.id + index}
        renderItem={(data) => {
          if (data?.item?.dragable) {
            return renderItem(data);
          }
          return null;
        }}
        scrollEnabled={true}
        style={style.draggableList}
      />
    </Screen>
  );
};

export default memo(CustomizeDashboard);
