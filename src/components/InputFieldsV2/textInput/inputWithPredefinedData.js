// @flow
import * as React from 'react';
import {I18nManager, StyleSheet, View} from 'react-native';
import {type TextInputProps} from 'react-native';

import {PageSpace} from 'src/components';
import {SharedStyles} from 'src/components/InputFieldsV2/_sharedStyle';
import {BottomHint} from 'src/components/InputFieldsV2/bottomHint';
import {
  SelectInput,
  type SelectInputProps,
} from 'src/components/InputFieldsV2/SelectInput';
import {Util} from 'src/util';

import {TextInputNoLabel} from './textInputNoLabel';
import Text from '../../TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onChangeText: (value: string) => void,
  leftInputAsDropDown?: boolean,
  placeholder: string,
  fixedText?: string,
  textInputProps?: TextInputProps,
  selectInputProps?: SelectInputProps,
};
export const TextInputPredefinedData = ({withBorder = false, placeholder = 'Please enter', ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const SharedStyle = useStyle(SharedStyles);

  const isTouched =
    Util.Functions.Resolve(props?.field?.name, props?.form?.touched) === true;
  const errors = Util.Functions.Resolve(
    props?.field?.name,
    props?.form?.errors
  );
  const getHintData = () => {
    if (
      props.form &&
      errors &&
      props.showErrorMsg &&
      (isTouched === true || props.form.submitCount > 0)
    ) {
      return {
        message: errors,
        color: AppStylesV2.content_negative,
        icon: 'CircleInfo',
      };
    } else if (props.validationMessage) {
      return {
        message: props.validationMessage,
        color: AppStylesV2.content_negative,
        icon: 'CircleInfo',
      };
    } else {
      return null;
    }
  };

  const returnSelectInput = () => (
    <SelectInput
      options={props.options}
      selectedValue={props.selectedValue}
      initialValue={props.selectedValue}
      onValueChange={props.onSelect}
      {...props.selectInputProps}
    />
  );

  const returnText = () => {
    return (
      <View
        style={[
          SharedStyle.disabledInput,
          style.container,
          {alignItems: 'center'},
        ]}>
        <Text color={AppStylesV2.content_heading} size={'16'} weight={'light'}>
          {props.fixedText}
        </Text>
      </View>
    );
  };
  return (
    <>
      <View style={style.mainContainer}>
        {props.leftInputAsDropDown ? returnSelectInput() : returnText()}
        <PageSpace size={8} isHorizontal={true} />
        <View style={{flex: 4.5}}>
          <TextInputNoLabel
            onChange={props.onChangeText}
            placeholder={placeholder}
            {...props.textInputProps}
          />
        </View>
      </View>
      {getHintData() && (
        <BottomHint
          message={getHintData()?.message}
          color={getHintData()?.color}
          icon={getHintData()?.icon}
        />
      )}
    </>
  );
};const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      height: 62,
      flex: 1,
    },
    inputContainer: {
      ...AppStylesV2.shadow(),
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      flex: 4.5,
    },
    Input: {
      flex: 1,
      height: '100%',
      textAlign: 'left',
      paddingLeft: AppStylesV2.page_padding - 10,
    },
    mainContainer: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      width: '100%',
      justifyContent: 'space-between',
    },
  });
