// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, Keyboard, Pressable, StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import PageContainer from '../../../../components/PageContainer';
import {SearchableContactList} from '../../../../components/SearchableContactList';
import {AppHeader} from '../../../../components/AppHeaderV2';
import KeyboardAvoidingView from '../../../../components/KeyboardAvoidingView';
import {CircularProgress} from '../../../../components/CircularProgress';
import {TextInputField} from '../../../../components/InputFieldsV2';
import Icon from '../../../../components/IconsV2';
import Button from '../../../../components/ButtonV2';
import Text from '../../../../components/TextV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';

import type {ContactType} from 'urpay/redux/types';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onNext: () => void | Promise<void>,
};

type ModalRefProps = {
  open: () => void,
  close: () => void,
  clear: () => void,
} | null;

const MOBILE_NUMBER_LENGTH = 10;

export const EnterChildNumber = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [showFormatError, setShowFormatError] = React.useState(false);
  const [withFocus, setWithFocus] = React.useState(true);

  const modalRef = React.useRef<ModalRefProps | null>(null);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const state =
    React.useContext<CreateFamilyWalletContext>(MultiStepFlowContext);
  const userMobile = useSelector(getUserMobile);

  const {activeStep, childMobile, setChildMobile, submitting, setActiveStep} =
    state;

  const checkMobileNumber = React.useCallback(() => {
    if (
      childMobile.substring(0, 2) !== '05' ||
      childMobile.length !== MOBILE_NUMBER_LENGTH
    ) {
      dispatch(SetToast(t('family.messages.incorrectMobileNumber'), 'danger'));
      return false;
    }
    return true;
  }, [childMobile, dispatch]);

  const disabled = React.useMemo(
    () =>
      childMobile.length < MOBILE_NUMBER_LENGTH ||
      submitting ||
      childMobile.substring(0, 2) !== '05',
    [childMobile, submitting]
  );

  const onFocusOut = React.useCallback((value: string) => {
    setShowFormatError(
      value.length < MOBILE_NUMBER_LENGTH || value.substring(0, 2) !== '05'
    );
  }, []);

  const leftIcon = React.useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () => setActiveStep(0),
      size: 16,
    }),
    [setActiveStep]
  );

  const onChangeNumber = React.useCallback(
    (value: string) => {
      setChildMobile(value);
    },
    [setChildMobile]
  );

  const showList = React.useCallback(() => {
    Keyboard.dismiss();
    setWithFocus(false);
    setShowFormatError(false);
    modalRef.current?.open?.();
  }, []);

  const hideList = React.useCallback(() => {
    setWithFocus(true);
    modalRef.current?.close?.();
    modalRef.current?.clear?.();
  }, []);

  const onAddContactsSuccess = React.useCallback(
    (results: Record<string, ContactType>) => {
      for (let number in results) {
        if (number === userMobile) {
          return dispatch(SetToast(t('Login.Contacts.ErrorMsg'), 'danger'));
        }
        if (number.startsWith('+966')) {
          number = number.replace('+966', '0');
        }

        setChildMobile(number);
        setShowFormatError(number.length < MOBILE_NUMBER_LENGTH);
        hideList();
        break;
      }
    },
    [userMobile, dispatch, hideList, setChildMobile]
  );

  const listRightIcon = React.useMemo(
    () => [{icon: 'Cancel', action: hideList}],
    [hideList]
  );

  React.useEffect(() => {
    if (!disabled) {
      setShowFormatError(false);
    }
  }, [disabled]);

  const onPress = React.useCallback(() => {
    const check = checkMobileNumber();
    if (check) {
      props.onNext();
    }
  }, [checkMobileNumber]);

  return (
    <Pressable
      {...getTestId('Pressable.02837313-accb-4a75-9e75-ac4e948f0e5f')}
      onPress={Keyboard.dismiss}>
      <PageContainer
        {...getTestId('PageContainer.70aebcc3-e58c-4360-bb00-9a5b048e947c')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={true}
        style={styles.container}>
        <SearchableContactList
          {...getTestId(
            'SearchableContactList.46352832-3c21-4121-b3d4-1171961c2cd6'
          )}
          ref={modalRef}
          singleSelect
          onAddContactsSuccess={onAddContactsSuccess}
          rightIcon={listRightIcon}
        />
        <AppHeader
          leftIcon={leftIcon}
          headerText={t('FamilyWallet.CildId.Header')}
          headerTextStyle={styles.headerTextStyle}
          style={styles.headerStyle}
        />

        <KeyboardAvoidingView
          {...getTestId(
            'KeyboardAvoidingView.2a2d32bf-df57-4510-bad7-4328165a8e52'
          )}
          keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}
          behavior="padding">
          <View
            {...getTestId('View.6315bf5e-03fd-43ec-9ff3-dd76cb22f788')}
            style={styles.mainContainer}>
            <View
              {...getTestId('View.ebfec7ca-3a92-445f-abdd-b78b0c3b85c5')}
              style={styles.row}>
              <Text
                {...getTestId('Text.ac09b4de-236a-4fd3-9ecd-35f173e105bb')}
                size="24"
                weight="regular"
                color={AppStylesV2.content_body}>
                {t('FamilyWallet.ChildNmr.Section')}
              </Text>
              <View
                {...getTestId('View.16ccad50-8aec-446c-abcb-f941d2542149')}
                style={styles.stepperContainer}>
                <Text
                  {...getTestId('Text.fb820baa-2187-4e86-ba56-804b4db48aa9')}
                  size="14"
                  weight="light"
                  color={AppStylesV2.content_body}
                  style={styles.stepperText}>
                  {t('FamilyWallet.ChildId.Hint2')}
                </Text>
                <CircularProgress
                  {...getTestId(
                    'CircularProgress.73f227d0-03a2-4724-949e-0790583c28c0'
                  )}
                  stepNo={activeStep + 1}
                  numOfSteps={3}
                />
              </View>
            </View>

            <Text
              {...getTestId('Text.5cab008a-b9a2-46fa-b43b-c9c77d7a4bca')}
              size="14"
              weight="light"
              color={AppStylesV2.content_heading}
              style={styles.description}>
              {t('FamilyWallet.ChildNmr.Description')}
            </Text>

            <TextInputField
              {...getTestId(
                'TextInputField.28a8af50-e3ff-4144-8552-2e093a9660ce'
              )}
              label={t('FamilyWallet.ChildNmr.Lable')}
              style={styles.inputStyle}
              value={childMobile}
              onChange={onChangeNumber}
              disabled={submitting}
              maxLength={MOBILE_NUMBER_LENGTH}
              type="number"
              keyboardType="number-pad"
              onFocusOut={onFocusOut}
              withFocus={withFocus}
              validationMessage={
                showFormatError
                  ? t('Verification.ParentMN.Placeholder')
                  : undefined
              }
            />

            <Pressable
              {...getTestId('Pressable.6b2af0f6-7046-4774-9b1d-b5845fb19249')}
              style={[styles.row, styles.contactListContainer]}
              onPress={showList}>
              <Icon
                {...getTestId('Icon.110ecd7c-641c-4299-9202-8f41543a23d0')}
                name="groupOfPeopleOutline"
                width={20}
                height={20}
              />
              <Text
                {...getTestId('Text.4669438b-9f5d-416f-8433-14fc23ab5496')}
                size="12"
                weight="regular"
                color={AppStylesV2.primary}
                style={{paddingHorizontal: AppStylesV2.page_padding * 0.5}}>
                {t('W2W.NewNumber.Link')}
              </Text>
            </Pressable>

            <View
              {...getTestId('View.d5cfc4e0-a10a-419b-a291-d63e1477115e')}
              style={styles.bottomContainer}>
              <Button
                label={t('General.Next')}
                loading={submitting}
                disabled={disabled}
                action={onPress}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </PageContainer>
    </Pressable>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    contactListContainer: {
      justifyContent: 'center',
      marginTop: 32,
      alignSelf: 'center',
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerLeftIcon: {paddingVertical: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexGrow: 0,
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    description: {paddingVertical: AppStylesV2.page_padding},
    inputStyle: {marginTop: 10},
    bottomContainer: {flex: 1, justifyContent: 'flex-end'},
  });
