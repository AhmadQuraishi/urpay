// @flow

import type {GetFamilyRequestDetailsResType} from '../../../api/family.types';

import Button from '../../../components/ButtonV2';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../../components/SuccessNewContainer';
import {approveRequestContent} from '../utils/approveRequestContent';
import {username} from '../utils/requestName';

import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';
import {PageSpace} from 'urpay/components';
import {getUserPendingLinkToFamilyRequestsCount} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
type Props = {
  selectedItem: GetFamilyRequestDetailsResType | null,
  updateStatuses: (status: boolean) => void,
  closeResult: () => void,
  onRefresh: () => void,
  onConfirm: (item: GetFamilyRequestDetailsResType | null) => void,
};

export const ApproveFamilyRequest: React$AbstractComponent<Props, Object> =
  forwardRef((props: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const dispatch = useDispatch();
    const {t, i18n} = useTranslation();
    const modalRef = useRef();
    const {selectedItem} = props;
    const pendingLinkToFamilyRequestsCount = useSelector(
      getUserPendingLinkToFamilyRequestsCount
    );

    const openModal = useCallback(() => modalRef.current?.open('top'), []);
    const closeModal = useCallback(() => modalRef.current?.close(), []);

    useImperativeHandle(ref, () => ({
      open: openModal,
      close: () => {
        closeModal();
        props?.closeResult?.();
      },
    }));

    const name = useMemo(() => username(selectedItem), [selectedItem]);

    const {title, message, icon} = useMemo(() => {
      return approveRequestContent(
        selectedItem?.type,
        selectedItem?.mobileNumber,
        name
      );
    }, [selectedItem?.type, selectedItem?.mobileNumber, name]);

    const handleConfirm = useCallback(() => {
      props?.onConfirm(selectedItem);
    }, [props?.onConfirm, selectedItem]);

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.8be73c7a-a37c-4cc4-b05f-eea5cc69a0cc')}
        ref={modalRef}
        autoCalculateHeight={false}
        scrollEnabled={false}
        withPaddingBottom={false}
        maxHeight={460}
        snapPoint={460}
        headerLineWidth={80}
        bgColor={AppStylesV2.background_default}
        style={styles.modalContainer}>
        <PageSpace size={15} />
        <SuccessNewContainer
          {...getTestId(
            'SliderModalTitle.d3299311-e99a-4df5-a90e-610f81053c04'
          )}
          title={title}
          message={message}
          iconName={icon}
          height={85}
          width={80}
          iconSize={{width: 80, height: 80}}
        />
        <View
          {...getTestId('View.43a42875-8425-4849-b12f-33987b62c3b4')}
          style={styles.buttonContainer}>
          <Button
            label={t('Confirm.Button')}
            action={handleConfirm}
            disabled={false}
            type="primary"
          />
          <PageSpace size={13} />
          <Button
            label={t('Back.Button')}
            action={closeModal}
            type="secondary"
          />
        </View>
      </SliderModalV2>
    );
  });

const styles = StyleSheet.create({
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  buttonContainer: {
    paddingHorizontal: 30,
  },
});
