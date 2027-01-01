//@flow

import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import {SetToast, setUserUpgradeConsumerRules} from 'urpay/redux/redux.actions';
import getTestId from 'urpay/utils/getTestId';
import API from '../../../api';
import Button from '../../../components/ButtonV2';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../../components/SuccessNewContainer';
import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';
import {
  isChangeMobileType,
  isDelinkType,
} from '../utils/isDelinkOrMobileChange';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  selectedItem: GetFamilyRequestDetailsResType | null,
  updateStatuses: () => Promise<void> | void,
};

export const CancelFamilyRequest: React$AbstractComponent<Props, Object> =
  forwardRef(({selectedItem, updateStatuses}, ref) => {
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);
    const dispatch = useDispatch();
    const {t} = useTranslation();

    const [isCanceling, setIsCanceling] = useState(false);

    const modalRef = useRef();

    const open = useCallback(() => {
      modalRef.current?.open();
    }, []);

    const close = useCallback(() => {
      modalRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({open, close}));

    const getRules = useCallback(async () => {
      const response = await API.API_Calls.ConsumerMng.upgradeConsumerRules();
      dispatch(setUserUpgradeConsumerRules(response.body));
    }, [dispatch]);

    const cancelFamilyRequest = useCallback(async () => {
      setIsCanceling(true);
      try {
        const response = await API.API_Calls.FamilyRequest.updateFamilyRequest({
          familyRequestId: selectedItem?.id,
          action: 'CANCEL',
        });
        if (response.withError === true) {
          setIsCanceling(false);
          close();
          return dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        } else {
          setIsCanceling(false);

          close();
          if (isChangeMobileType(selectedItem?.type)) {
            dispatch(SetToast(t('FWRevamp.NewRequest.SuccessMsg'), 'success'));
          } else if (isDelinkType(selectedItem?.type)) {
            dispatch(
              SetToast(t('FWRevamp.DelinkRequest.SuccessMsg'), 'success')
            );
          } else {
            dispatch(SetToast(t('FWRevamp.LinkRequest.SuccessMsg'), 'success'));
          }
          updateStatuses();
        }
      } catch (e) {
        setIsCanceling(false);
        close();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        await getRules();
        close();
      }
    }, [
      dispatch,
      t,
      selectedItem?.type,
      updateStatuses,
      selectedItem?.id,
      getRules,
      close,
    ]);

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.fa44564c-9661-4c0c-9642-c2c94665ae7b')}
        ref={modalRef}
        biggerHeader={true}
        autoCalculateHeight={true}
        scrollEnabled={false}
        withPaddingBottom={false}
        maxHeight={350}
        headerLineWidth={80}
        bgColor={AppStylesV2.background_default}
        style={styles.modalContainer}>
        <SuccessNewContainer
          hideIcon
          {...getTestId(
            'SuccessNewContainer.8af921e6-a5f1-4106-ab3a-c8475d9d472b'
          )}
          title={t('FWRevamp.CancelReq.Title')}
          message={t('FWRevamp.CancelReq.Decription')}
          height={85}
          width={80}
        />
        <PageSpace
          size={20}
          {...getTestId('PageSpace.3c3ebb39-e8bf-4fca-abed-79316e4caf9b')}
        />
        <View
          {...getTestId('View.e5c6f8dc-da90-4019-bb09-0373750c7b50')}
          style={styles.buttonContainer}>
          <Button
            label={t('NoThanks.Button')}
            action={close}
            type={'secondary'}
          />

          <PageSpace
            {...getTestId('PageSpace.0cf4f9cc-a65a-4dae-8553-914054bc0b8e')}
          />
          <Button
            label={t('CancelRequest.Button')}
            action={cancelFamilyRequest}
            disabled={false}
            loading={isCanceling}
          />
        </View>
      </SliderModalV2>
    );
  });

const style = (AppStylesV2) =>
  StyleSheet.create({
    modalContainer: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    buttonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
