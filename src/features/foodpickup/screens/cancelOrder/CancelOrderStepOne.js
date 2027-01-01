// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import ButtonV2 from 'src/components/ButtonV2';
import {SelectInput} from 'src/components/InputFieldsV2/SelectInput';
import InputField from 'src/components/InputFieldsV2/textInput';
import TextV2 from 'src/components/TextV2';
import {style} from './style';

const CancelOrderStepOne = ({onCancel, order, rejectionReasons}) => {
  const {t, i18n} = useTranslation();
  const [reasons, setReasons] = React.useState({});
  const [selected, setSelected] = React.useState({});
  const [otherReason, setOtherReason] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const dispatch = useDispatch();

  React.useEffect(() => {
    setReasons(transformArray(rejectionReasons));
  }, [rejectionReasons]);

  function transformArray(inputArray) {
    return inputArray.map((arrayItem) => ({
      label: i18n.language === 'ar' ? arrayItem.title_ar : arrayItem.title_en,
      showInput: false,
      value: arrayItem.title_en.toLowerCase().replace(/\s+/g, '-'),
    }));
  }

  const submitCancel = async () => {
    setIsSubmitting(true);

    try {
      const response = await API.API_Calls.NGO.CancelUserOrder({
        orderId: order.id,
        cancelReason: selected?.label + ' ' + otherReason,
      });
      onCancel();
      setTimeout(() => {
        dispatch(SetToast(t('Cancelation.Canceled.SuccessMsg'), 'success'));
      }, 300);
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const dropDownChange = (value) => {
    reasons?.forEach((item) => {
      if (item?.value === value) {
        setSelected(item);
        return;
      }
    });
  };

  const onChangeReason = (userInput) => setOtherReason(userInput);

  return (
    <View
      {...getTestId('View.680c7081-3daf-4c5c-a5fa-675527562f63')}
      style={{
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
      <View
        {...getTestId('View.d9155c2b-d365-41ce-955e-46193a88a230')}
        style={{justifyContent: 'center', alignItems: 'center'}}>
        <TextV2
          {...getTestId('TextV2.084d3f25-2e83-46f8-a741-2130b827f202')}
          size={16}
          color={AppStylesV2.content_paragraph}
          style={style.subTitle}>
          {t('Cancelation.Cancel.Description')}
        </TextV2>

        {reasons.length ? (
          <SelectInput
            {...getTestId('SelectInput.4142a117-0e00-49e5-a11e-0bcac1cde0fd')}
            name={'reason'}
            options={reasons}
            onValueChange={dropDownChange}
            header={t('Cancelation.Cancel.Label1')}
            label={t('Cancelation.Cancel.Label1')}
            selectedValue={selected?.value}
            inputFieldFontStyle={
              selected?.label ? {color: AppStylesV2?.content_heading} : null
            }
            style={{
              minWidth: '100%',
              paddingHorizontal: 16,
              marginBottom: 32,
            }}
            modalHeight={300}
          />
        ) : null}

        <InputField
          {...getTestId('InputField.fe3e717c-90cf-4b8c-a5ca-97158cb54599')}
          name={'otherReason'}
          label={t('Cancelation.Cancel.Label2')}
          placeholder={t('Cancelation.Cancel.Label2')}
          keyboardType={'default'}
          value={otherReason}
          multiline={true}
          numberOfLines={10}
          maxLength={60}
          showLength={true}
          style={{height: 110}}
          inputFieldStyle={{height: 85}}
          inputContainerStyle={{marginHorizontal: 20, minWidth: '91%'}}
          onChange={(value) => onChangeReason(value)}
        />
      </View>
      <View
        {...getTestId('View.08ce43b7-ad61-4ed6-a44c-b9114fb0baf9')}
        style={{
          alignItems: 'center',
          justifyContent: 'flex-end',
          flex: 1,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.02398990-26a9-4367-adf7-d10b338cbb6a')}
          action={submitCancel}
          disabled={isSubmitting || !selected?.label}
          type={'primary'}
          cornerRadius={16}
          label={t('foodPickup.cancelOrder.header')}
          fontStyle={{fontSize: 16}}
          size={'large'}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: 343,
            height: 56,
          }}
        />
      </View>
    </View>
  );
};

export default CancelOrderStepOne;
