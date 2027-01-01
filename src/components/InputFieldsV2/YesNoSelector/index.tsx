import React, {useCallback, useMemo} from 'react';
import {View, ViewStyle} from 'react-native';
import {useTranslation} from 'react-i18next';
import {TextV2} from 'src/components';
import getTestId from 'src/util/getTestId';
import {AppStylesV2} from 'src/AppV2.style';
import {Tabs} from 'src/components/Tabs/Tabs2';
import {FieldProps} from 'formik';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2';
import {SharedStyles} from 'src/components/InputFieldsV2/_sharedStyle';
import {Util} from 'src/util';

interface YesNoProps extends FieldProps {
  label: string;
  value?: 'YES' | 'NO';
  onValueChange?: (index: number) => void;
  containerStyle?: ViewStyle;
}

const InputField = ({
  label,
  value,
  onValueChange,
  containerStyle,
  ...props
}: YesNoProps) => {
  const {t} = useTranslation();

  const fieldValue = useMemo(() => {
    if (value) {
      return value;
    }
    return props.field ? props.field.value : value;
  }, [props.field, value]);

  const errors = useMemo(
    () =>
      props.form &&
      Util.Functions.Resolve(props?.field?.name, props?.form?.errors),
    [props?.field?.name, props.form],
  );

  const isTouched = useMemo(
    () =>
      props.form &&
      Util.Functions.Resolve(props?.field?.name, props?.form?.touched) === true,
    [props?.field?.name, props.form],
  );

  const onPress = useCallback(
    (index: number) => {
      onValueChange?.(index);
      if (props.form) {
        props.form.handleChange(props.field.name)(index === 0 ? 'YES' : 'NO');
      }
    },
    [onValueChange, props.field.name, props.form],
  );

  return (
    <View style={[containerStyle]}>
      <TextV2 weight={'regular'} size={'16'}>
        {label}
      </TextV2>
      <Tabs
        {...getTestId('Tabs.09c50147-1d44-4d17-a323-1777d3ce90b3')}
        style={{marginTop: 5}}
        items={[t('General.Yes'), t('General.No')]}
        activeTab={fieldValue ? (fieldValue === 'YES' ? 0 : 1) : -1}
        onPress={onPress}
        unActiveFontColor={AppStylesV2.solid_color_8}
        unActiveBgColor={'rgba(106, 116, 131, 0.1)'}
      />
      {errors && isTouched && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Icon
            name={'CircleInfo'}
            fill={AppStylesV2.solid_color_4}
            height={15}
            width={15}
            style={{marginTop: 5}}
          />
          <Text
            weight={'light'}
            size={'12'}
            color={AppStylesV2.solid_color_4}
            style={SharedStyles.errorMessage}>
            {errors}
          </Text>
        </View>
      )}
    </View>
  );
};

export default InputField;
