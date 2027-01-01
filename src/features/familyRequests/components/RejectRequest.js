// @flow

import type {GetFamilyRequestItemType} from '../../../api/family.types';

import API from '../../../api';
import Button from '../../../components/ButtonV2';
import {Form} from '../../../components/Form';
import InputField from '../../../components/InputFieldsV2/textInput';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../../components/SuccessNewContainer';

import {Field} from 'formik';
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {PageSpace} from 'urpay/components';
import {SetToast, setFamilyCount} from 'urpay/redux/redux.actions';
import {getUserPendingLinkToFamilyRequestsCount} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Cell from './cell/cell';
import {isDelinkOrMobileChange} from '../utils/isDelinkOrMobileChange';

type Props = {
  selectedItem: GetFamilyRequestItemType | null,
  updateStatuses: () => void,
  closeResult: () => void,
  onRefresh: () => void,
};

export const RejectFamilyRequest: React$AbstractComponent<Props, Object> =
  forwardRef((props: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const modalRef = useRef();
    const keyboardAwareScrollRef = useRef();
    const [selectedIndex, setSelectedIndex] = useState(0);

    const pendingLinkToFamilyRequestsCount = useSelector(
      getUserPendingLinkToFamilyRequestsCount
    );

    const showOriginalView = useMemo(
      () => isDelinkOrMobileChange(props.selectedItem?.type),
      [props.selectedItem?.type]
    );

    useEffect(() => {
      if (showOriginalView) setSelectedIndex(3);
    }, [showOriginalView]);

    const open = () => {
      modalRef.current?.open('top');
    };

    const close = () => {
      modalRef.current?.close();
    };

    useImperativeHandle(ref, () => ({
      open,
      close: () => {
        close();
        props?.closeResult?.();
      },
    }));

    const rejectFamilyRequest = useCallback(
      async (values: {reason?: string}) => {
        try {
          // Map selected index to API reasonCode according to Swagger specification
          const reasonCodeMap = {
            1: '1', // Don't know that person
            2: '2', // Wrong mobile number
            3: '3', // Other reason
          };

          const response =
            await API.API_Calls.FamilyRequest.updateFamilyRequest({
              reason: values.reason ? values.reason : undefined,
              reasonCode: reasonCodeMap[selectedIndex],
              familyRequestId: props.selectedItem?.id,
              action: 'REJECT',
            });
          if (response.withError === true) {
            close();
            return dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          }
          if (pendingLinkToFamilyRequestsCount) {
            dispatch(
              setFamilyCount(pendingLinkToFamilyRequestsCount.count - 1)
            );
          }

          dispatch(SetToast(t('FWRevamp.RejectSuccess.SuccessMsg'), 'success'));

          props.updateStatuses();
          close();
        } catch (e) {
          close();
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      },
      [props.selectedItem?.id, dispatch, t, props.updateStatuses, selectedIndex]
    );

    const handleInputFocus = () => {
      // KeyboardAwareScrollView handles this automatically
      // Optional: Add any additional logic when input is focused
    };

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.8be73c7a-a37c-4cc4-b05f-eea5cc69a0cc')}
        ref={modalRef}
        autoCalculateHeight={false}
        scrollEnabled={false} // Disable modal's internal scrolling
        withPaddingBottom={false}
        maxHeight={showOriginalView ? 650 : 800}
        snapPoint={650} // Increased to accommodate KeyboardAwareScrollView
        headerLineWidth={80}
        bgColor={AppStylesV2.background_default}
        style={styles.modalStyle}>
        <KeyboardAwareScrollView
          ref={keyboardAwareScrollRef}
          style={styles.keyboardAwareScrollView}
          contentContainerStyle={styles.scrollContentContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          enableOnAndroid={true}
          enableAutomaticScroll={true}
          extraHeight={120} // Extra space above keyboard
          extraScrollHeight={100} // Additional scroll space
          keyboardOpeningTime={250}
          viewIsInsideTabBar={false}
          resetScrollToCoords={{x: 0, y: 0}}
          scrollEnabled={true}
          bounces={false}>
          <PageSpace size={15} />
          <SuccessNewContainer
            {...getTestId(
              'SliderModalTitle.d3299311-e99a-4df5-a90e-610f81053c04'
            )}
            title={t('FWRevamp.Reject.Title')}
            message={t('FWRevamp.Reject.Description')}
            iconName="CircleCross3"
            height={85}
            width={80}
            iconSize={{width: 80, height: 80}}
          />

          <Form
            {...getTestId('Form.9f03a18f-b0ba-4349-bca9-c3a2dc219e80')}
            initialValues={{reason: ''}}
            onSubmit={rejectFamilyRequest}>
            {({handleSubmit, isSubmitting, values}) => {
              const isSubmitDisabled = useMemo(() => {
                return (
                  !selectedIndex ||
                  (selectedIndex === 3 && !values.reason?.trim())
                );
              }, [selectedIndex, values.reason]);

              return (
                <View
                  {...getTestId('View.54c8e4d1-1c6d-409b-aabc-e64114deb831')}
                  style={styles.form}>
                  <View style={styles.optionsContainer}>
                    {showOriginalView ? null : (
                      <>
                        <Cell
                          key={1}
                          item={{
                            titleKey: t('HelpSupport.RejectionReason.Option1'),
                          }}
                          index={1}
                          onPress={() => {
                            setSelectedIndex(1);
                          }}
                          isSelected={selectedIndex === 1}
                        />
                        <Cell
                          key={2}
                          item={{
                            titleKey: t('HelpSupport.RejectionReason.Option2'),
                          }}
                          index={2}
                          onPress={() => {
                            setSelectedIndex(2);
                          }}
                          isSelected={selectedIndex === 2}
                        />
                      </>
                    )}

                    {selectedIndex === 3 || showOriginalView ? (
                      <View style={styles.inputWrapper}>
                        <Field
                          {...getTestId(
                            'Field.e903785a-0599-4fdd-aed2-9ec52ec15681'
                          )}
                          component={InputField}
                          name="reason"
                          maxLength={200}
                          label={t('EnterReson.Placeholder')}
                          placeholder={t('EnterReson.Placeholder')}
                          style={styles.inputField}
                          multiline={true}
                          numberOfLines={3}
                          labelColor={AppStylesV2.content_paragraph}
                          inputFieldStyle={styles.inputFieldStyle}
                          textAlignVertical="top"
                          returnKeyType="done"
                          blurOnSubmit={true}
                          onFocus={handleInputFocus}
                        />
                      </View>
                    ) : (
                      <Cell
                        key={3}
                        item={{
                          titleKey: t('HelpSupport.RejectionReason.Option3'),
                        }}
                        index={3}
                        onPress={() => {
                          setSelectedIndex(3);
                        }}
                        isSelected={selectedIndex === 3}
                      />
                    )}
                  </View>

                  {/* Spacer to push buttons to bottom */}
                  <View style={styles.spacer} />

                  <View
                    {...getTestId('View.43a42875-8425-4849-b12f-33987b62c3b4')}
                    style={styles.buttonContainer}>
                    <Button
                      label={t('Reject.Button')}
                      action={handleSubmit}
                      disabled={isSubmitDisabled}
                      type="primary"
                      loading={isSubmitting}
                    />
                    <PageSpace size={13} />
                    <Button
                      label={t('Back.Button')}
                      action={close}
                      type="secondary"
                    />
                  </View>
                </View>
              );
            }}
          </Form>
        </KeyboardAwareScrollView>
      </SliderModalV2>
    );
  });

const styles = StyleSheet.create({
  modalStyle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  keyboardAwareScrollView: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  form: {
    marginHorizontal: 30,
    flex: 1,
  },
  optionsContainer: {
    // Container for options and input
  },
  inputWrapper: {
    marginVertical: 10,
  },
  spacer: {
    flex: 1,
    minHeight: 40, // Minimum space to separate content from buttons
  },
  buttonContainer: {
    paddingBottom: 20,
    paddingTop: 20,
  },
  inputField: {
    height: 82,
  },
  inputFieldStyle: {
    height: 55,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
});
