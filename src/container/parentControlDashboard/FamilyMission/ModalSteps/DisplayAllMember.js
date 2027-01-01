// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import Text from '../../../../components/Text';
import {Util} from 'urpay/utils';
import Card from '../../../../components/Card';
import {CircleIconView} from '../../../../components/CircleIconView';
import {CheckBox} from '../../../../components/Checkbox';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {memberItemStyle} from '../styles';
import UnFreezeAccount from '../../UnfreezeAccount';
import {useIsFocused, useNavigation} from '@react-navigation/core';
import styles from '../../../../components/LabelValue/labelValue.style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  item: Object,
  id: string,
  name: string,
  secondRow: string,
  onClick?: (id: string, isURPay: boolean) => void,
};
export const DisplayAllMember = (props: Props) => {
  let {mobileNumber, profilePicture, nameAr, nameEn, consumerId, wallets} =
    props.item;

  const {AppStylesV2} = useTheme();
  const memberItemStyles = useStyle(memberItemStyle);
  const style = useStyle(styles);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();
  const [isSelected, setIsSelected] = useState(false);
  const unFreezeRef = useRef();
  const [count, setCount] = useState(1);
  const name = i18n.language === 'ar' ? nameAr?.fullName : nameEn?.fullName;

  // Show auto top up status in the thank you page
  const status =
    props.status &&
    multiStepContext?.contextData?.createResponse?.find(
      (w) => w.familyMemberConsumerId === consumerId
    );
  const kidStatus = props.item.freezed
    ? t('family.frozen')
    : props.item.status === 'ACTIVE'
      ? null
      : t('family.inactiveKYC');
  useEffect(() => {
    setIsSelected(
      !!_.find(multiStepContext?.contextData?.familyMembers, {
        consumerId: consumerId,
      })
    );
    multiStepContext?.refreshMembers();
  }, [multiStepContext?.contextData?.familyMembers, props.members, count]);

  const addMember = async () => {
    if (props.status || kidStatus === t('family.inactiveKYC')) {
      return;
    }

    if (props.item.freezed) {
      unFreezeRef.current.open();
      return;
    }
    let members = [...multiStepContext?.contextData?.familyMembers];

    if (isSelected) {
      _.remove(members, {consumerId: consumerId});
    } else {
      members.push(props.item);
    }

    await multiStepContext?.haveSavingMission(
      multiStepContext?.contextData?.missionType === 'Saving',
      props?.item?.consumerId
    );
    multiStepContext.updateContextData({
      familyMembers: [...members],
    });
  };
  const addRefreshListener = async () => {
    await multiStepContext.onRefresh();
    setCount(count + 1);
  };
  return (
    <View {...getTestId('View.4ef5ba6f-60bc-4828-8588-5c94b0aa4385')}>
      <Card
        onPress={addMember}
        isDisabled={!!(kidStatus === t('family.inactiveKYC'))}
        style={memberItemStyles.container}>
        <CircleIconView
          {...getTestId('CircleIconView.ace042a5-1e3c-444e-9217-0846ddce76da')}
          type={profilePicture ? 'img' : 'text'}
          icon={
            profilePicture
              ? {name: profilePicture}
              : {color: AppStylesV2.content_inverted}
          }
          size={props.status ? 35 : 40}
          ratio={0.5}
          size2={20}
          withUrPayLogo={props.status && true}
          bg={Util.Functions.GetNameBgColor(name)}
          label={name}
        />
        <View
          {...getTestId('View.39d61ba5-a70d-4fc8-b6dd-f55931eac382')}
          style={memberItemStyles.rowsContainer}>
          <Text
            {...getTestId('Text.18a6c2fc-6e48-47c7-9cba-ff712fab0409')}
            size={5}
            numberOfLines={1}
            weight={'light'}
            style={{color: AppStylesV2.content_heading}}>
            {name.length > 2
              ? name.split(' ')[0] + ' ' + name.split(' ')[1]
              : name}
          </Text>
          {!props.status ? (
            <Text
              {...getTestId('Text.23a87276-1362-4f07-a1f6-446c75257be4')}
              size={3}
              weight={'light'}
              style={{color: AppStylesV2.content_paragraph}}>
              {mobileNumber}
            </Text>
          ) : null}
        </View>
        <View
          {...getTestId('View.6ba7f915-de64-44fa-bf41-c3b1599bb94c')}
          style={memberItemStyles.checkboxContainer}>
          {props.status ? (
            <Text
              {...getTestId('Text.2c9d2359-d4fd-4658-80d2-5dc3874b7d51')}
              style={{
                color:
                  status?.responseStatusCode === 'SUCCESS'
                    ? AppStylesV2.content_positive
                    : AppStylesV2.content_negative,
              }}>
              {status?.responseStatusCode === 'SUCCESS'
                ? t('FamilyWallets.SuccessDAuto1.Status')
                : t('FamilyWallets.SuccessDAuto2.Status')}
            </Text>
          ) : kidStatus ? (
            <Text
              {...getTestId('Text.645d5d44-a3e2-4677-b80d-fe5dc05da614')}
              size={4}
              style={{marginHorizontal: 15}}
              color={AppStylesV2.content_negative}>
              {kidStatus}
            </Text>
          ) : (
            <CheckBox
              isActive={isSelected}
              color={AppStylesV2.secondary_yellow}
              size={25}
              id={props.id}
              onClick={addMember}
              style={{
                borderRadius: 25 / 2,
                borderColor: AppStylesV2.border_default,
              }}
            />
          )}
        </View>
        <UnFreezeAccount
          {...getTestId('UnFreezeAccount.449ad223-7c26-46da-a0db-82e93837d20b')}
          ref={unFreezeRef}
          member={props.item}
          refreshAction={async () => {
            await addRefreshListener();
          }}
          action={async () => await addRefreshListener()}
        />
      </Card>
      <View
        {...getTestId('View.cb30ea9e-efd8-4d3e-9005-2faf9f8fb11d')}
        style={style.line}
      />
    </View>
  );
};
