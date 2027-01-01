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
import Text from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Button from '../../components/ButtonV2';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
export type Freeze = {
  member: FamilyMemberType,
  refreshAction: () => void,
  action?: () => Promise<void> | void,
};

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

const FreezeAccount: React.AbstractComponent<Freeze, Object> = React.forwardRef(
  (props, ref) => {
    const {AppStylesV2} = useTheme();
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false);

    const modalRef = React.useRef<ModalProps>(null);

    const closeModal = () => modalRef.current?.close();
    const openModal = () => modalRef.current?.open();

    const freezeAccount = async () => {
      try {
        setLoading(true);
        const response = await API.API_Calls.Family.updateFamilyStatusMember({
          familyMemberConsumerId: props.member?.consumerId,
          action: 'FREEZE',
        });
        if (response.withError === true) {
          return dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        }
        dispatch(SetToast(t('FamilyW.Freeze.SuccessMsg'), 'success'));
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
        {...getTestId('SliderModalV2.98b540ee-670a-4bc1-bac3-b096525997ae')}
        ref={modalRef}
        onClose={() => (props?.action !== undefined ? props?.action() : {})}
        bgColor={AppStylesV2.background_default}
        maxHeight={400}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.f56f681e-b642-454b-ae01-00dc8c602836')}
          style={styles.container}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.aecfcab4-f8c6-4160-946f-1aadd264230a'
            )}
            title={t('FamilyW.Freeze.Title')}
            message={t('FamilyW.Freeze.Description')}
            hideIcon
          />
          <PageSpace
            {...getTestId('PageSpace.8c7e7555-fae5-495c-b8fd-81f353d3d757')}
            size={10}
          />
          <Button
            label={t('Back.Button')}
            type="secondary"
            action={closeModal}
            disabled={loading}
          />
          <PageSpace
            {...getTestId('PageSpace.ffe56540-320a-45cc-bb70-8c9a61c1f422')}
            size={10}
          />
          <Button
            label={t('FreezeWallet.Button')}
            type="primary"
            action={freezeAccount}
            disabled={loading}
          />
        </View>
      </SliderModalV2>
    );
  }
);

export default FreezeAccount;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    justifyContent: 'flex-start',
    height: Util.Functions.GetDeviceDimensions().height / 1.68,
    width: '100%',
  },
});
