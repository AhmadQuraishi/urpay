// @flow
import * as React from 'react';
import {useMemo} from 'react';
import {
  Animated,
  I18nManager,
  Image,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import _ from 'lodash';
import i18n from 'i18next';
import Text from '../../TextV2';
import {SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import {useTranslation} from 'react-i18next';
import {SelectInput_Searchable} from './searchableList';
import {Util} from 'urpay/utils';
import {ActivityIndicator} from '../../ActivityIndicator';
import Icon from '../../IconsV2';
import {SliderModalV2} from '../../SliderModalV2/sliderModalV2';
import type {SliderRefProps} from '../../../container/transactions.list/accountListDetails/index.type';
import {SelectInput_PageItem} from './item';
import getTestId from 'urpay/utils/getTestId';
import {BottomHint} from '../bottomHint';
import IconV2 from 'src/components/IconsV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export type SelectInputProps = {
  type: 'native' | 'searchable',
  name?: string,
  label: string,
  form?: any,
  field?: any,
  placeholder?: string,
  options: Array<{label: string, value: string, image?: string}>,
  isLoading?: boolean,
  styleType: number,
  style?: any,
  inputFieldStyle?: any,
  inputFieldFontStyle?: any,
  disabled: boolean,
  selectedValue: string,
  onValueChange: (value: string) => void,
  validationText?: string,
  onCancel?: () => void,
  isCountryList?: boolean,
  isFirstAutoSelected?: boolean,
  searchPlaceholder?: string,
  header: string,
  withIcon?: boolean,
  dropDownItemStyle?: any,
  modalHeight?: number,
  withImgInField?: boolean,
  iconType?: 'img' | 'icon' | 'flag',
  sliderSheet?: {
    maxHeight?: number,
    snapPoint?: number,
  },
  withRadio?: boolean,
  selectedValue?: Array<{
    label: string,
    value: Object,
  }>,
  showCountryCode?: boolean,
  searchPlaceholder?: string,
};

export const SelectInput = ({type = 'native', disabled = false, styleType = 1, isCountryList = false, header = i18n.t('general.selectCountry'), isFirstAutoSelected = false, showCountryCode = false, ...props}: SelectInputProps): * => {
  const {AppStylesV2} = useTheme();
  const SharedStyle = useStyle(SharedStyles);
  const [showPicker, setShowPicker] = React.useState(false);
  const moveText = React.useRef(new Animated.Value(0)).current;
  const position = React.useRef<{x: number, y: number}>({x: 0, y: 0});
  const itemRef = React.useRef();
  const {t} = useTranslation();

  const sliderRef = React.useRef<SliderRefProps>(null);

  React.useEffect(() => {
    focusWhenInitialValue();
  }, [props.field?.value, props.initialValue, props.selectedValue]);

  React.useEffect(() => {
    if (props.options?.length === 1 && isFirstAutoSelected) {
      if (props.form) {
        onSelect(props.options[0]?.value);
      }
    }
  }, [props.options]);

  // Add this useEffect to set the initial option value
  React.useEffect(() => {
    if (props?.selectedValue) {
      if (typeof props?.selectedValue == 'object') {
        onSelect(props?.selectedValue);
      } else {
        onSelect(props?.selectedValue?.[0]?.value);
      }
    }
  }, []);

  const getPosition = () => {
    itemRef.current?.measure((x, y, width, height, pageX, pageY) => {
      position.current = {x: pageX, y: pageY};
    });
  };

  const close = () => {
    setShowPicker(false);
    if (props.onCancel) {
      props.onCancel();
    }
  };

  const openPicker = () => {
    if (props.sliderSheet) {
      sliderRef.current?.open();
    }
    setShowPicker(true);
    if (isFieldEditable() === false) {
      return;
    }
    openOptions();
  };

  const onSelect = (value) => {
    if (value === null) {
      moveTextBottom();
    }
    if (typeof props?.onValueChange === 'function') {
      props?.onValueChange?.(value);
    }
    if (props.form) {
      props.form.setFieldTouched(props.field.name, true);
      props.form.setFieldValue(props.field.name, value);
      if (typeof props?.onValueChange === 'function') {
        props?.onValueChange?.(value);
      }
    } else {
      if (value === undefined) {
        return;
      }
    }
    moveTextTop();
    if (props.sliderSheet) {
      sliderRef.current?.close();
    }
    setShowPicker(false);
  };

  const focusWhenInitialValue = () => {
    if (props.field?.value || props.initialValue || props.value) {
      moveTextTop();
    }
  };

  const isFieldEditable = () => {
    if (props.form) {
      return props.form.isSubmitting === false && disabled !== true;
    } else {
      return disabled === false;
    }
  };
  const isInvalid: any =
    props.form &&
    props.form.errors &&
    props.form.errors[props.field.name] &&
    props.form.submitCount > 0;

  /**
   * Style input field
   * @returns {[*]}
   */
  const InputStyle = () => {
    return StyleFieldBasedOnProps(
      showPicker,
      isInvalid,
      disabled === true,
      SharedStyle
    );
  };

  const validationMessage = () => {
    if (
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.submitCount > 0
    ) {
      return (
        <BottomHint
          message={props.form.errors[props.field.name]}
          color={AppStylesV2.content_negative}
          icon={'CircleInfo'}
        />
      );
    } else if (props.validationText) {
      return (
        <BottomHint
          message={props.validationText}
          color={AppStylesV2.content_negative}
          icon={'CircleInfo'}
        />
      );
    } else {
      return null;
    }
  };

  const getSelectedValue = (key) => {
    if (key) {
      const obj = _.find(props.options, {value: key});
      if (obj) {
        if (showCountryCode) {
          return '+' + obj.prefix;
        } else {
          return obj.label;
        }
      }
    } else {
      return (
        <Text
          style={[
            SharedStyle.selectInputField,
            {color: AppStylesV2.content_paragraph},
            props.inputFieldFontStyle,
          ]}
        />
      );
    }
  };

  const getSelectedImage = (key) => {
    if (key) {
      const obj = _.find(props.options, {value: key});
      if (obj) {
        if (props?.isCountryList) {
          return obj.value;
        } else {
          return obj.img;
        }
      }
    }
  };

  /**
   * Color of label
   */
  const textInputLabelColor = () => {
    let labelColor = useMemo(
      () =>
        (labelColor = isInvalid
          ? {color: AppStylesV2.content_negative}
          : labelAnimationColor),
      [isInvalid]
    );
    return labelColor;
  };

  /**
   * animation size and color
   */

  const moveTextTop = () => {
    Animated.timing(moveText, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const moveTextBottom = () => {
    Animated.timing(moveText, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const animStyle = {
    transform: [
      {
        translateY: moveText.interpolate({
          inputRange: [0, 1],
          outputRange: [5, -7],
        }),
      },
    ],
  };
  const labelAnimationColor = {
    color: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [AppStylesV2.content_heading, AppStylesV2.content_paragraph],
    }),
  };
  const labelAnimationSize = {
    fontSize: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 10],
    }),
  };
  const openOptions = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
  };

  const renderField = () => {
    const selectedVal = props.field ? props.field?.value : props.selectedValue;
    return (
      <TouchableWithoutFeedback
        {...getTestId(`multi-select-${props?.field?.name || props?.name}`)}
        disabled={disabled}
        onPress={openPicker}>
        <View
          style={[
            InputStyle(),
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            },
            props.inputFieldStyle,
          ]}>
          <View>
            {props.label && (
              <Animated.Text
                style={[
                  SharedStyle.label,
                  textInputLabelColor(),
                  labelAnimationSize,
                  animStyle,
                ]}>
                {props.label || t('general.pleaseSelect')}
              </Animated.Text>
            )}
            <View
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                },
              ]}>
              {props.isLoading === true ? (
                <ActivityIndicator
                  color={AppStylesV2.content_paragraph}
                  size={'small'}
                />
              ) : (
                <View
                  style={[
                    props.withImgInField || props.withIconInField
                      ? {
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                        }
                      : null,
                    {
                      flexDirection: 'row',
                    },
                  ]}>
                  {props.withImgInField && selectedVal && (
                    <Image
                      source={{
                        uri: getSelectedImage(selectedVal),
                      }}
                      style={{
                        width: 22,
                        height: 22,
                        marginRight: 8,
                        borderRadius: 30,
                      }}
                      resizeMode={'cover'}
                    />
                  )}
                  {props.withIconInField && selectedVal && (
                    <IconV2
                      name={getSelectedImage(selectedVal)}
                      width={22}
                      height={22}
                      style={{marginRight: 8, borderRadius: 30}}
                    />
                  )}
                  <Text
                    weight={'light'}
                    size={'16'}
                    // color={AppStylesV2.content_heading}
                    numberOfLines={1}
                    style={[
                      {
                        marginRight: 10,
                      },
                      props.inputFieldFontStyle,
                    ]}>
                    {props.field
                      ? getSelectedValue(selectedVal)
                      : getSelectedValue(selectedVal)}
                  </Text>
                </View>
              )}
            </View>
          </View>
          {!isInvalid && (
            <Icon
              name={showPicker ? 'UpArrow' : 'DownArrow'}
              width={18}
              height={18}
              fill={AppStylesV2.content_paragraph}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
    );
  };

  let selectedItem =
    getSelectedValue(props.field?.value) ||
    getSelectedValue(props.selectedValue);

  return (
    <View style={props.style}>
      {renderField()}
      {validationMessage()}
      {props.sliderSheet ? (
        <SliderModalV2
          ref={sliderRef}
          onClose={close}
          withTopPadding={false}
          withHeader={true}
          header={header}
          panGestureEnabled={false}
          maxHeight={props.sliderSheet?.maxHeight || 350}
          snapPoint={props.sliderSheet?.snapPoint || 350}
          bgColor={AppStylesV2.background_default}>
          <View style={{padding: 20}}>
            {props.options.map((item, index) => (
              <SelectInput_PageItem
                index={index}
                isSelected={false}
                onSelect={onSelect}
                item={item}
                withIcon={false}
                iconWithBorder={false}
                isCountryList={false}
                withRadio={false}
                isSadadMOI={false}
              />
            ))}
          </View>
        </SliderModalV2>
      ) : (
        <SelectInput_Searchable
          visible={showPicker}
          searchable={type === 'searchable'}
          isCountryList={isCountryList}
          onClose={close}
          list={props.options}
          title={t('general.pleaseSelect')}
          onSelect={onSelect}
          header={header}
          isSelected={selectedItem}
          withIcon={props.withIcon}
          searchPlaceholder={props.searchPlaceholder}
          modalHeight={props.modalHeight}
          iconType={props.iconType}
          withRadio={props.withRadio}
        />
      )}
    </View>
  );
};
