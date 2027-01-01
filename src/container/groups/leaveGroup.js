// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useDispatch} from 'react-redux';
import {View} from 'react-native';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import Button from '../../components/ButtonV2';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isSettled: boolean,
  groupName: string,
  groupId: string,
  refreshGroups: () => {},
};

export const LeaveGroup = React.forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const modalRef = React.useRef();
  React.useEffect(() => {}, []);

  React.useImperativeHandle(ref, () => ({
    open: open,
    close: close,
  }));

  const open = () => {
    modalRef.current.open();
  };

  const close = () => {
    modalRef.current.close();
  };

  const leaveGroup = async () => {
    try {
      const response = await API.API_Calls.Splitwise.leaveGroup({
        groupId: props.groupId,
        confirmLeave: true,
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      dispatch(SetToast(t('expenses.messages.leaveSuccess'), 'success'));
      props.refreshGroups(1);
      close();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.b3c396c4-29ed-4966-8c2e-5129da6c4277')}
      ref={modalRef}
      header={t('expenses.leaveGroupTitle')}
      biggerHeader={true}
      autoCalculateHeight={true}
      scrollEnabled={false}
      withPaddingBottom={false}
      bgColor={AppStylesV2.background_light}
      maxHeight={450}>
      <View
        {...getTestId('View.24a6258a-cc14-46e4-9db2-abd6384dd6db')}
        style={{
          marginHorizontal: 30,
          flex: 1,
          justifyContent: props.isSettled ? 'space-between' : 'space-around',
        }}>
        {props.isSettled && (
          <View {...getTestId('View.ba776bb1-d77c-4247-aae9-3e4b1e568852')}>
            <Text
              {...getTestId('Text.e142bd66-307d-476c-9826-7f7e155fb0f5')}
              size={7}
              style={{textAlign: 'center'}}
              color={AppStylesV2.content_paragraph}>
              {t('expenses.messages.leaveAlert1', {
                groupName: props.groupName,
              })}
            </Text>
          </View>
        )}
        <View {...getTestId('View.af5658e7-3274-4be2-a42b-3c973203975e')}>
          <Text
            {...getTestId('Text.f1ae9e5f-cb3a-406c-8fd6-34f52ecad65d')}
            size={7}
            style={{textAlign: 'center'}}
            weight={'bold'}>
            {props.isSettled
              ? t('expenses.messages.leaveAlert2')
              : t('expenses.messages.leaveAlert3')}
          </Text>
        </View>
        <View
          {...getTestId('View.aa003f58-6bf1-4701-9285-cb65a6e5dfe1')}
          style={{marginBottom: 50}}>
          <Button
            label={props.isSettled ? t('expenses.yes') : t('expenses.ok')}
            action={props.isSettled ? leaveGroup : close}
            disabled={false}
            type={props.isSettled ? 'cancel' : 'primary'}
          />
          {props.isSettled && (
            <>
              <PageSpace
                {...getTestId('PageSpace.885f5b30-3a01-40e2-83c2-76245f614bf6')}
              />
              <Button
                label={t('expenses.noThanks')}
                action={close}
                disabled={false}
                type={'danger'}
              />
            </>
          )}
        </View>
      </View>
    </SliderModalV2>
  );
});
