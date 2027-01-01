// @flow

import getTestId from 'urpay/utils/getTestId';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {StyleSheet, View} from 'react-native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import type {FamilyMemberType} from '../../api/family.types';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Button from '../../components/ButtonV2';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
export type UnFreeze = {
  member: FamilyMemberType,
  refreshAction: () => Promise<void> | void,
  action?: () => Promise<void> | void,
};

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

const UnFreezeAccount: React.AbstractComponent<UnFreeze, Object> =
  React.forwardRef((props, ref) => {
    const {AppStylesV2} = useTheme();
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false);

    const modalRef = React.useRef<ModalProps>(null);

    const closeModal = () => modalRef.current?.close();
    const openModal = () => modalRef.current?.open();

    const unFreezeAccount = async () => {
      try {
        setLoading(true);
        const response = await API.API_Calls.Family.updateFamilyStatusMember({
          familyMemberConsumerId: props.member?.consumerId,
          action: 'UNFREEZE',
        });
        if (response.withError === true) {
          return dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        }
        dispatch(SetToast(t('FamilyW.Unfreeze.SuccessMsg'), 'success'));
        await props.refreshAction();
      } catch (e) {
        return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
      } finally {
        setLoading(false);
        closeModal();
        props.refreshAction();
      }
    };

    React.useImperativeHandle(ref, () => ({
      close: closeModal,
      open: openModal,
    }));

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.a450969a-3092-4845-9f91-9a8c07da381e')}
        ref={modalRef}
        onClose={() => (props?.action !== undefined ? props?.action() : {})}
        bgColor={AppStylesV2.background_default}
        maxHeight={400}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.7268c3b8-f9da-4eae-85e5-be9dc4ebd152')}
          style={styles.container}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.f32fb376-6fa4-427c-a1cb-f2a003f1885f'
            )}
            title={t('FamilyW.Unfreeze.Title')}
            message={t('FamilyW.Unfreeze.Description')}
            hideIcon
          />
          <PageSpace
            {...getTestId('PageSpace.bae5cd85-25d0-4575-857d-b43b5c5ea9a8')}
            size={10}
          />
          <Button
            label={t('Back.Button')}
            type="secondary"
            action={closeModal}
            disabled={loading}
          />
          <PageSpace
            {...getTestId('PageSpace.ca483e0d-7251-4785-a1fb-36495f01d85a')}
            size={10}
          />
          <Button
            label={t('UnfreezeWallet.Button')}
            type="primary"
            action={unFreezeAccount}
            disabled={loading}
          />
        </View>
      </SliderModalV2>
    );
  });

export default UnFreezeAccount;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    justifyContent: 'flex-start',
    height: Util.Functions.GetDeviceDimensions().height / 1.68,
    width: '100%',
  },
});
