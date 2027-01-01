// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './style';
import API from '../../api';
import type {ContactItemPropsType} from './item';
import {useDispatch} from 'react-redux';
import {ContactDetails_Item} from './contactDetails.item';
import {ActivityIndicator} from '../ActivityIndicator';
import Button from '../ButtonV2';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import Card from '../Card';

import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {close: () => void, delete: () => void} & ContactItemPropsType;
export const ContactDetails = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const [details, setDetails] = React.useState<{
    nickName: string,
    fullName: string,
    iban: string,
    bankName: string,
    bankCode: string,
    status: string,
    relationship: string,
    type: string,
  }>(null);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();

  React.useEffect(() => {
    if (props.type === 'LOCAL' || props.type === 'internationalBenef') {
      getBenDetails();
    }
  }, []);

  const getBenDetails = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: props.id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        props.close();
        return;
      }
      if (props.type === 'LOCAL') {
        setDetails({
          nickName: response.body.nickName,
          fullName: response.body.accountHolderName,
          iban: response.body.iban,
          bankName: response.body.bankName,
          status: response.body.status,
          bankCode: response.body.bankCode,
          type: response.body.type,
          relationship: response.body.relationShip,
        });
      } else {
        setDetails({
          nickName: response.body.nickName,
          fullName: `${response.body.firstName} ${response.body.lastName}`,
          iban: response.body.iban,
          bankName: response.body.branchName,
          status: response.body.status,
          bankCode: '',
          type: response.body.type,
          relationship: response.body.relationShip,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      props.close();
    }
  };

  const navigateToTransfer = () => {
    props.close();
    navigation.navigate(
      PrivateRoutes.DASHBOARD.SEND_MONEY_TO_LOCAL_BENEFICIARY_TRANSFER,
      {beneficiaryId: props.id}
    );
  };

  const onDelete = () => {
    props.delete();
    props.close();
  };

  if (details === null) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.774199e3-4a71-41b1-a241-e96cb19c1460')}
      />
    );
  }

  return (
    <View
      {...getTestId('View.2e39d502-888f-4099-8ae5-8ec4ef59dbd4')}
      style={{paddingHorizontal: 15}}>
      <Card>
        <ContactDetails_Item
          title={t('contacts.contactName')}
          subTitle={details.fullName}
        />
        <ContactDetails_Item
          {...getTestId(
            'ContactDetails_Item.1089aefc-e4cd-4924-bd2f-c4d44d65d21b'
          )}
          title={t('contacts.bankName')}
          subTitle={details.bankName}
        />
        <ContactDetails_Item
          {...getTestId(
            'ContactDetails_Item.aedf7991-bf95-47b2-9f8c-614fd9fa3ff6'
          )}
          title={t('contacts.iban')}
          subTitle={details.iban}
          copyValue={details.iban}
        />
      </Card>

      <Button
        label={t('contacts.sendMoney')}
        action={navigateToTransfer}
        type={'primary'}
        style={{marginBottom: 10, marginTop: 30}}
        disabled={props.status === 'PENDING'}
      />
      <Button
        label={t('contacts.delete')}
        action={onDelete}
        type={'tertiary'}
        fontStyle={{color: AppStylesV2.content_negative}}
        style={style.deleteButton}
      />
    </View>
  );
};
