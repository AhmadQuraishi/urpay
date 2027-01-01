//@flow

import {useNavigation} from '@react-navigation/core';
import {Field} from 'formik';
import React from 'react';
import {useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Avatar} from '../../../../components/Avatar';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {PageSpace} from 'urpay/components';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserPoiNumber} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import API from '../../../../api';
import {AppHeader} from '../../../../components/AppHeaderV2';
import Button from '../../../../components/ButtonV2';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import {InfoCard} from '../../../../components/InfoCard';
import InputField from '../../../../components/InputFieldsV2/textInput';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../../components/TextV2';
import type {Node} from 'react';
import {expiryDateFormatter} from '../../utils/expiryDateFormatter';
import {username} from '../../utils/requestName';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const BIRTH_DATE_LENGTH = 10;

type Props = {
  onRefreshRequest?: (
    value: boolean,
    tabChanged?: boolean
  ) => Promise<void> | void,
  selectedIndex: number,
};

const VerifyChild = ({onRefreshRequest, selectedIndex}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const [withFocus, setWithFocus] = useState(false);
  const poiNumber = useSelector(getUserPoiNumber);
  const idType = Util.Functions.GetIDType(poiNumber);
  const dispatch = useDispatch();
  const state = useContext(MultiStepFlowContext);

  const {requestDetail, setActiveStep, setFamilyMemberConsumerId} = state;

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  useEffect(() => {
    setTimeout(() => setWithFocus(true), 750);
  }, []);

  const DateFormatting = useCallback((value: string) => {
    const year = value.substring(6);
    const month = value.substring(3, 5);
    const day = value.substring(0, 2);
    return `${year}-${month}-${day}`;
  }, []);

  const name = useMemo(() => username(requestDetail), [requestDetail]);

  const navigateToDashboard = useCallback((tabChanged: boolean) => {
    onRefreshRequest?.(selectedIndex === 0, tabChanged);
    navigation.navigate(PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_LIST);
  }, []);

  const onVerifyDateOfBirth = useCallback(
    async (values: {dateOfBirth: string}) => {
      try {
        const response = await API.API_Calls.FamilyRequest.updateFamilyRequest({
          familyMemberDateOfBirth: DateFormatting(values.dateOfBirth),
          familyRequestId: requestDetail?.id,
          action: 'APPROVE',
        });
        if (response.withError === true) {
          if (
            response.errorCode === 'E430234' ||
            response.errorCode === 'E430205'
          ) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            navigateToDashboard(true);
            return;
          } else {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            return;
          }
        } else {
          setFamilyMemberConsumerId(response?.familyMemberConsumerId);
          setActiveStep(1);
        }
      } catch (e) {
        if (
          e?.errorCode &&
          (e.errorCode.startsWith('E6') ||
            e.errorCode === 'E700040' ||
            e.errorCode === 'E700001')
        ) {
          dispatch(SetToast(t('FWRevamp.RequestReject.Description'), 'danger'));
          navigateToDashboard(false);
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
          return;
        }
        return;
      }
    },
    [requestDetail?.id]
  );

  const mapDateOfBirthLabel = useMemo(() => {
    if (idType !== Util.Constants.POI_TYPES.NATION_ID) {
      return t('FWRevamp.Verify.Label1');
    } else {
      return t('FWRevamp.Verify.Label2');
    }
  }, [idType]);

  const fieldFormatter = useCallback(
    (value: string) => expiryDateFormatter(value, '.'),
    []
  );

  const bgColor = useMemo(() => Util.Functions.GetNameBgColor(name), [name]);

  return (
    <View
      {...getTestId('View.6f194b83-1461-4c77-8bd7-0e4ad3dcdcb9')}
      style={styles.container}>
      <AppHeader
        {...getTestId('AppHeader.2668dcf0-bfba-4858-a6e6-662e8f1b6b6b')}
        headerText={t('FWRevamp.Verify.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: goBack,
        }}
        bgColor={AppStylesV2.background_default}
      />
      <PageSpace
        {...getTestId('PageSpace.f3fcca0b-10be-4ee8-adb2-b8d23d5d7102')}
        size={30}
      />
      <View
        {...getTestId('View.25b849be-1063-42fd-aca1-32b7f4a6923b')}
        style={styles.avatarContainer}>
        <Avatar
          {...getTestId('Avatar.a13e1921-8792-4a28-9a04-879d32dcc4bc')}
          color={AppStylesV2.content_inverted}
          name={name}
          type="text"
          size={56}
          bgColor={bgColor}
        />
        <PageSpace
          {...getTestId('PageSpace.5d3b8041-d5c7-4dd8-87b7-e2e49fef07d2')}
          size={25}
        />
        <Text
          {...getTestId('Text.897b7460-7a37-447e-a3a9-f71353e055c5')}
          style={styles.nameText}>
          {name}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.8f7035c1-cd6e-4cd0-bc4b-612dc153aa81')}
          size={10}
        />
        <Text
          {...getTestId('Text.32adf33d-d048-4fb9-9d13-571421957fa0')}
          style={styles.mobileText}>
          {requestDetail?.mobileNumber}
        </Text>
      </View>
      <PageSpace
        {...getTestId('PageSpace.eb0b44c4-ef1f-4290-9e00-a92cc8ced8f7')}
        size={25}
      />
      <View
        {...getTestId('View.a543c097-595f-4f0d-bbcc-18c2401f3a28')}
        style={styles.infoCardContainer}>
        <InfoCard
          {...getTestId('InfoCard.c777d50d-62a9-4f9f-9167-a3b75ee60613')}
          containerStyle={styles.infoCardStyle}
          withIcon
          message={t('FWRevamp.Verify.Hint')}
        />
      </View>
      <PageSpace
        {...getTestId('PageSpace.40b1d525-ff3f-4bc3-b146-9afb64219e64')}
        size={10}
      />
      <Form
        {...getTestId('Form.e94dbd00-950e-4bba-b7d5-538e1647bcab')}
        enableReinitialize={true}
        initialValues={{}}
        onSubmit={onVerifyDateOfBirth}>
        {({handleSubmit, isSubmitting, setFieldValue, values, isValid}) => {
          return (
            <FormBody
              {...getTestId('FormBody.d695acb0-9c27-49e1-8baf-e03ce71ec8d2')}
              handleKeyboard={false}
              backgroundColor="transparent"
              withBottomPadding={false}
              withScroll={false}
              containerStyle={styles.formBodyContainer}>
              <Field
                {...getTestId('Field.42f57bdc-2c46-4e6a-a612-d3e72979be62')}
                maxLength={BIRTH_DATE_LENGTH}
                component={InputField}
                placeholder="DD.MM.YYYY"
                name="dateOfBirth"
                label={mapDateOfBirthLabel}
                inputContainerStyle={styles.inputStyle}
                withFocus={withFocus}
                fieldFormatter={fieldFormatter}
                type="number"
                keyboardType="number-pad"
                returnKeyType="done"
              />
              <PageSpace
                {...getTestId('PageSpace.b53eba9f-2f2f-49f3-be29-b6b9cd35e99e')}
                size={25}
              />
              <View style={styles.buttonContainer}>
                <Button
                  {...getTestId('Button.a0ab008e-4b96-40da-aead-b1afdc8c79ff')}
                  label={t('General.Next')}
                  type="primary"
                  loading={isSubmitting}
                  action={handleSubmit}
                  disabled={values?.dateOfBirth?.length !== 10}
                />
              </View>
            </FormBody>
          );
        }}
      </Form>
    </View>
  );
};
export default VerifyChild;

const style = (AppStylesV2) =>
  StyleSheet.create({
    buttonContainer: {flex: 1, justifyContent: 'flex-end', marginBottom: 36},
    container: {
      height: heightPercentageToDP(100),
      backgroundColor: AppStylesV2.background_default,
    },
    avatarContainer: {
      justifyContent: 'center',
    },
    nameText: {
      fontSize: 16,
      fontWeight: 'regular',
      textAlign: 'center',
      color: AppStylesV2.content_heading,
    },
    mobileText: {
      fontSize: 12,
      fontWeight: 'regular',
      textAlign: 'center',
      color: AppStylesV2.content_paragraph,
    },
    infoCardContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    infoCardStyle: {
      alignItems: 'flex-start',
      marginTop: 5,
    },
    formBodyContainer: {
      flexGrow: 1,
      flexShrink: 0,
    },
    inputStyle: {
      paddingVertical: AppStylesV2.page_padding,
    },
  });
