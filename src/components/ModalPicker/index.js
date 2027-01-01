import getTestId from 'urpay/utils/getTestId';
import React, { useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableWithoutFeedback,
  Modal,
  TouchableOpacity,
  ScrollView,
  TouchableHighlight,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import Text from '../TextV2/TextV2';
import Icon from '../IconsV2';
import CardV2 from '../CardV2';
import {PageDivider} from '../PageDivider';
import {PageSpace} from '../PageSpace/pageSpace';
import Button from '../ButtonV2';
import {Util} from 'urpay/utils';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  options?: Array<{label: string, value: string}>,
  style?: *,
  disabled?: boolean,
  activeValue?: any,
  selectedValue?: () => void,
  labelProps?: LabelProps,
  primaryLabel?: String,
  secondaryLabel?: String,
};

type LabelProps = {
  size: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10',
  weight: 'bold' | 'light' | 'regular',
  align: 'center' | 'left' | 'right',
  color: string,
  numberOfLines?: number,
  style: *,
  children: *,
};

const ModalPicker = (props: Props) => {

  const { AppStylesV2 } = useTheme()
  const styles = useStyle(style)
  const scrollRef = useRef();
  const [showPicker, setShowPicker] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(null);
  const [tempValue, setTempValue] = React.useState(null);
  const {labelProps, options, activeValue} = props;

  React.useEffect(() => {
    setSelectedValue(activeValue || options[options?.length - 1]?.value);
  }, [options, activeValue]);

  const showPickerModal = () => {
    setShowPicker(!showPicker);
  };

  const onCancel = () => {
    setTempValue(null);
    showPickerModal();
  };

  const onValueSelect = (value) => {
    // setSelectedValue(value);
    setTempValue(value);
  };

  const onSelect = async () => {
    setSelectedValue(tempValue);
    props?.selectedValue(tempValue);
    showPickerModal();
  };

  return (
    <TouchableWithoutFeedback
      {...getTestId('TouchableWithoutFeedback.1aa64e24-c340-4774-8502-b86c59b025a3')}
      disabled={props.disabled}
      onPress={showPickerModal}>
      <View
        {...getTestId('View.aca6c4f7-b87f-4c93-bf72-26f0a9591f3a')}
      >
        <View
          {...getTestId('View.98321e8f-41ae-4310-9abb-dc15f5308b15')}
          style={[styles.container, props.style]}>
          <Text
            {...getTestId('Text.0d860f5d-601e-4ef3-920b-7229270be7e2')}
            size={'14'} {...labelProps}>
            {selectedValue?.toString() || 'Modal Picker'}
          </Text>
          <Icon
            {...getTestId('Icon.9c2b9a18-a40d-4662-911b-5cfdb9766f62')}
            name={'DownArrow'}
            fill={AppStylesV2.content_heading}
            height={22}
            width={22}
            style={{marginHorizontal: 8}}
          />
        </View>
        {Util.Functions.IsIOS() === true ? (
          <Modal
            {...getTestId('Modal.cbd09201-a38b-4e45-8889-7432faedb6f8')}
            visible={showPicker} transparent={true} animationType={'fade'}>
            <View
              {...getTestId('View.f3fda5fb-cbf2-49ff-aaf5-bf05e6ca6329')}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: AppStylesV2.blur_color_1,
                paddingHorizontal: 32,
              }}>
              <CardV2
                {...getTestId('CardV2.abe146d4-8121-4a92-950f-a782ca8dfba4')}
                style={{
                  alignItems: 'center',
                  justifyContent: 'space-evenly',
                  paddingVertical: 9,
                  paddingHorizontal: 0,
                }}>
                <View
                  {...getTestId('View.0aeaebd7-28df-4a59-a7dc-5849cf505993')}
                  style={{paddingHorizontal: 16, paddingTop: 0}}>
                  <Picker
                    {...getTestId('Picker.90c79d06-8a95-4e47-b97a-8dcecfb53f97')}
                    selectedValue={tempValue || selectedValue}
                    onValueChange={onValueSelect}>
                    {/* {!props.hidePleaseSelect ? (
                          <Picker.Item
                            {...getTestId('Picker.Item.0af27623-89d2-43f6-bee3-96699d13ce54')}
                            label={t('general.pleaseSelect')}
                            value={undefined}
                          />
                        ) : null} */}
                    {props?.options?.map((option, index) => {
                      return (
                        <Picker.Item
                          {...getTestId(`Picker.Item.f3d83ba3-4070-498f-bf67-bceb333b0a08-${option.value}-${index}`)}
                          key={`${option.value}-${index}`}
                          label={option.label}
                          value={option.value}
                        />
                      );
                    })}
                  </Picker>
                  <PageDivider
                    {...getTestId('PageDivider.9a6d5882-a0ae-48a5-acfe-70e2e1ad8243')}
                    style={{borderWidth: 0.5}}
                  />
                  <View
                    {...getTestId('View.532fbad6-dacb-4016-bcbb-8d45bc6dabdf')}
                    style={{
                      flexDirection: 'row',
                      width: '100%',
                      justifyContent: 'space-evenly',
                      marginTop: 16,
                      paddingBottom: 8,
                    }}>
                    <Button
                      size={'medium'}
                      type={'primary'}
                      action={onSelect}
                      label={props?.primaryLabel || 'Select'}
                      style={{minWidth: '49%'}}
                    />
                    <PageSpace
                      {...getTestId('PageSpace.dbf1606e-902d-4355-9834-735c010d32fe')}
                      size={8} isHorizontal={true}
                    />
                    <Button
                      size={'medium'}
                      type={'secondary'}
                      action={onCancel}
                      label={props?.secondaryLabel || 'Cancel'}
                      style={{minWidth: '49%'}}
                    />
                  </View>
                </View>
              </CardV2>
            </View>
          </Modal>
        ) : (
          <Modal
            {...getTestId('Modal.6df0f504-ad69-4987-84e4-2777d7f85a55')}
             visible={showPicker} transparent={true} animationType={'fade'}>
            <TouchableOpacity
              {...getTestId('TouchableOpacity.c4589906-8772-4916-a578-b8559554b20f')}
              activeOpacity={1}
              style={styles.iosPickerModal}
              onPress={() => {
                setShowPicker(false);
              }}
            />
            <View
              {...getTestId('View.fc50716c-25d9-4a0e-9d63-e24db2831e59')}
              style={styles.androidCardContainer}>
              <View
                {...getTestId('View.76f11558-055a-4a85-9cf2-0c386fe79dc9')}
                style={styles.androidPicker}>
                <ScrollView
                  {...getTestId('ScrollView.2eaef8d4-3bca-41ce-8300-8d94b91f8efb')}
                  ref={scrollRef}
                  contentContainerStyle={styles.androidScroll}
                  onContentSizeChange={() => {
                    scrollRef?.current?.scrollToEnd({ animated: true });
                  }}
                >
                  {props.options.map((option, index) => {
                    return (
                      <TouchableHighlight
                        {...getTestId(`TouchableHighlight.fcb01e6c-a55e-4c81-a16b-a920eaa99586-${option.value}-${index}`)}
                        key={`${option.value}-${index}`}
                        hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
                        activeOpacity={0.5}
                        underlayColor={AppStylesV2.new_color_36}
                        style={{
                          backgroundColor:
                            (tempValue || selectedValue) === option?.value ? AppStylesV2.new_color_36 : null,
                        }}
                        onPress={() => onValueSelect(option?.value)}>
                        <View
                          {...getTestId('View.5a944fd4-1b7a-47db-a6c0-04cbd7eb5d8d')}
                          style={styles.androidPickerText}>
                          <Text
                            {...getTestId('Text.d1e82398-48a4-4c8c-bb42-880b936aff06')}
                            size={'18'} {...labelProps}>
                            {option.label}
                          </Text>
                        </View>
                      </TouchableHighlight>
                    );
                  })}
                </ScrollView>
                <PageDivider
                  {...getTestId('PageDivider.d50d729d-39f4-48d2-bc1e-15302942d84b')}
                  style={{borderWidth: 0.5}}
                />
                <View
                  {...getTestId('View.a68f2416-8915-41c1-8b9d-aa78c37aba81')}
                  style={{
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'space-evenly',
                    marginTop: 16,
                    paddingBottom: 8,
                  }}>
                  <Button
                    size={'medium'}
                    type={'primary'}
                    action={onSelect}
                    label={props?.primaryLabel || 'Select'}
                    style={{minWidth: '49%'}}
                  />
                  <PageSpace
                    {...getTestId('PageSpace.6a7096b8-9f58-4a69-9e5b-447e4c37dbf2')}
                    size={8} isHorizontal={true}
                  />
                  <Button
                    size={'medium'}
                    type={'secondary'}
                    action={onCancel}
                    label={props?.secondaryLabel || 'Cancel'}
                    style={{minWidth: '49%'}}
                  />
                </View>
              </View>
            </View>
          </Modal>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ModalPicker;

const style = AppStylesV2 => StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 16,
  },
  iosPickerModal: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: AppStylesV2.background_dark_50,
  },
  androidCardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  androidPicker: {
    maxHeight: '80%',
    width: '95%',
    backgroundColor: AppStylesV2.background_light,
    borderRadius: 16,
    padding: 16,
  },
  androidScroll: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  androidPickerText: {
    alignItems: 'flex-start',
    padding: 10,
  },
});
