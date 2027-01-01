//@flow
import * as React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import {LanguageT} from 'urpay/utils/types.remote-config';
import Text from '../../../components/TextV2';
import {Radio_Button} from 'src/components/InputFieldsV2/RadioButton/radioButton';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  language: LanguageT,
  selectedLanguage: LanguageT,
  selectedTab: Number,
  onPress: (lang: LanguageT, tab: Number) => void,
};
const LanguageCell = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const onPress = React.useCallback(() => {
    props.onPress?.(props.language, props.selectedTab);
  }, [props.selectedTab, props.language]);

  const isSelected = props.selectedLanguage?.code == props.language?.code;

  return (
    <TouchableOpacity
      onPress={onPress}
      {...getTestId(
        'TouchableOpacity.0dcc4988-1f23-491f-a755-b365298f5555-' +
          props.language.code
      )}>
      <View
        style={[
          styles.container,
          isSelected && {borderColor: AppStylesV2.primary, borderWidth: 2},
        ]}
        onPress={onPress}>
        <FastImage
          source={{uri: props.language.iconUrl}}
          style={styles.icon}
          resizeMode={'cover'}
        />
        <Text
          size="14"
          style={[
            styles.label,
            isSelected
              ? {color: AppStylesV2.content_heading}
              : {color: AppStylesV2.content_heading},
          ]}
          weight={'light'}>
          {props.language.name}
        </Text>
        <Radio_Button
          {...getTestId(
            'Radio_Button.0dcc4988-1f23-491f-a755-b365298f5555-' +
              props.language.code
          )}
          color={AppStylesV2.secondary_yellow}
          type="outlined"
          size={16}
          isSelected={isSelected}
          onPress={onPress}
        />
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(LanguageCell);

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      height: 64,
      backgroundColor: AppStylesV2.background_light,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginBottom: 24,
      borderRadius: AppStylesV2.border_radius,
      borderColor: AppStylesV2.border_default,
      overflow: 'hidden',
    },
    icon: {
      width: 24,
      height: 24,
    },
    label: {
      flex: 1,
      marginStart: 8,
    },
  });
