import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import {Radio_Button} from '../../../components/InputFieldsV2/RadioButton/radioButton';
import {CircleIconView} from '../../../components/CircleIconView';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/components/TextV2/TextV2';

const ListComponentItem = ({
  data,
  selectedId,
  setSelectedId,
  title,
  desc,
  active,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.f4aa0cb8-5718-4bd3-b0e6-653fadd69c3f')}
      onPress={() => setSelectedId(data)}
      style={styles.touchable}>
      {/* Radio Button */}
      <View {...getTestId('View.64b3d043-83b5-47b3-9560-cc6e366bf6e9')}>
        <Radio_Button
          {...getTestId('Radio_Button.cb6b0fe8-eda4-4cf7-9f8b-f5dbc122e7e1')}
          onPress={() => setSelectedId(data)}
          isSelected={active}
        />
      </View>
      {/* Circle Icon or Avatar */}
      <View
        {...getTestId('View.b29a347b-7ee9-4a8e-98b3-4afcd926fcc4')}
        style={styles.iconContainer}>
        <CircleIconView
          {...getTestId('CircleIconView.d6ba4005-6533-42bf-8522-5265fa8a9e4b')}
          type={'text'}
          withBorder={false}
          size={45}
          bg={AppStylesV2.background_positive}
          label={title}
          icon={{color: AppStylesV2.content_inverted}}
        />
      </View>
      {/* Item Details */}
      <View
        {...getTestId('View.ec476891-767f-46c1-8aaf-6ec25c55e708')}
        style={styles.itemDetails}>
        <View
          {...getTestId('View.6904df60-0c52-40fc-882d-a5b3faa31c59')}
          style={styles.titleContainer}>
          <Text
            {...getTestId('Text.c651deaf-1c43-4a82-945c-42073a701e54')}
            numberOfLines={1}
            style={styles.title}>
            {title}
          </Text>
          <Text
            {...getTestId('Text.50ddd829-7926-41d7-a047-4cb405c54f59')}
            style={styles.date}>
            {desc}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    touchable: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingRight: 5,
    },
    iconContainer: {
      marginLeft: 10,
    },
    itemDetails: {
      flex: 1,
      flexDirection: 'row',
      borderBottomWidth: 0.6,
      borderColor: 'lightgray',
      height: 70,
      alignItems: 'center',
    },
    titleContainer: {
      marginLeft: 10,
      paddingBottom: 5,
    },
    title: {
      width: 200,
      fontSize: 16,
    },
    date: {
      marginTop: 5,
      fontSize: 14,
      color: AppStylesV2.new_color_24,
    },
    amountContainer: {
      flex: 1,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    amount: {
      fontSize: 18,
      color: AppStylesV2.content_heading,
    },
  });

export default ListComponentItem;
