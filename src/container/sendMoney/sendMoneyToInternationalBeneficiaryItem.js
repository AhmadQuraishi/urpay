// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useNavigation} from '@react-navigation/core';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import Card from '../../components/Card';
import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import SendMoneyToInternationalBeneficiaryMissingFields from './sendMoneyToInternationalBeneficiaryMissingFields';
import {SendMoney_Item} from './sendMoneyItem';
import {ModalRoutes} from '../../routes/RoutesList';

type Props = {
  id: string,
  index: number,
  countryCode: string,
  isDisabled: boolean,
  status: string,
  name: string,
  refreshBeneficiaries: () => Promise<any>,
  openRewards: () => {},
};
export const SendMoneyToInternationalBeneficiaryItem = (
  props: Props
): React.Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const modalRef = React.useRef();
  const missingInfoRef = React.useRef();

  const transfer = () => {
    if (props.isDisabled === true) {
      modalRef.current.open();
      return;
    }
    navigation.navigate(ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
      beneficiaryId: props.id,
      refreshBeneficiaries: props.refreshBeneficiaries,
      openRewards: props.openRewards,
    });
  };

  const activateBeneficiary = () => {
    navigation.navigate(ModalRoutes.TRANSFERS.ACTIVATE_BENEFICIARY, {
      beneficiaryId: props.id,
      refreshBeneficiaries: props.refreshBeneficiaries,
    });
  };

  const closeModal = () => {
    modalRef.current.close();
  };
  const openMissingInfo = () => {
    missingInfoRef.current.open('top');
  };

  return (
    <>
      <SendMoney_Item
        {...getTestId('SendMoney_Item.97173bf6-46a4-4e0a-a237-e0402caa9667')}
        id={props.id}
        index={props.index}
        name={props.name}
        countryCode={props.countryCode}
        type={'INTERNATIONAL'}
        isDisabled={props.status === 'MOREINFONEEDED'}
        onPress={props.status === 'PENDING' ? activateBeneficiary : transfer}
        refreshBeneficiaries={props.refreshBeneficiaries}
        status={props.status}
        withBottomMargin={false}
        // TODO: check missing info flow
        onOptionPress={openMissingInfo}
        withHorizontalPadding={false}
      />
      {/* TODO: check this flow */}
      <SliderModalV2
        {...getTestId('SliderModalV2.b46f1ca6-11c3-436a-8352-a9184e4c50bf')}
        ref={modalRef}
        snapPoint={300}
        maxHeight={300}>
        <Card style={{marginHorizontal: 10, paddingVertical: 30}}>
          <Text
            {...getTestId('Text.3110cb9c-7f9e-4bf8-8c05-5e219e911691')}
            weight={'regular'}
            size={10}
            align={'center'}
            style={{marginBottom: 30}}>
            {t('beneficiaries.messages.20')}
          </Text>
          <Button label={t('general.close')} action={closeModal} />
        </Card>
      </SliderModalV2>
      <SendMoneyToInternationalBeneficiaryMissingFields
        {...getTestId(
          'SendMoneyToInternationalBeneficiaryMissingFields.01a273e0-4c28-4055-a2f1-8857413b34a6'
        )}
        ref={missingInfoRef}
        initialStep={1}
        beneficiaryId={props.id}
        refreshBeneficiaries={props.refreshBeneficiaries}
      />
    </>
  );
};
