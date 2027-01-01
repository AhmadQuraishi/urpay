// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import Text from '../../../components/Text';
import {Util} from 'urpay/utils';
import Card from '../../../components/Card';
import {CircleIconView} from '../../../components/CircleIconView';
import {CheckBox} from '../../../components/Checkbox';
import {useTranslation} from 'react-i18next';
import {AutoTopupModalContext} from './autoTopupModal';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {memberItemStyle} from './style';
import UnFreezeAccount from '../UnfreezeAccount';
import {useGetAutoTopups} from './hooks/useGetAutoTopups';
import EditTopupModal from './editTopupModal';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  item: Object,
  id: string,
  name: string,
  secondRow: string,
  onClick?: (id: string, isURPay: boolean) => void,
};
export const MemberItem = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const memberItemStyles = useStyle(memberItemStyle);
  const {mobileNumber, profilePicture, nameAr, nameEn, consumerId, wallets} =
    props.item;

  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const {getTopupsLoading, getTopups, topupsData} = useGetAutoTopups();
  const {t, i18n} = useTranslation();
  const [isSelected, setIsSelected] = useState(false);
  const unFreezeRef = useRef();
  const topupModalRef = useRef();

  const name = i18n.language === 'ar' ? nameAr?.fullName : nameEn?.fullName;

  // Show auto top up status in the thank you page
  const status =
    props.status &&
    multiStepContext?.topupData.createResponse?.find(
      (w) => w.familyMemberWalletNumber === wallets[0].walletNumber
    );

  const kidStatus = props.item.freezed
    ? t('family.frozen')
    : props.item.status == 'ACTIVE'
      ? null
      : t('family.inactiveKYC');

  useEffect(() => {
    setIsSelected(
      !!_.find(multiStepContext?.topupData.otherMembers, {
        consumerId: consumerId,
      })
    );
  }, [multiStepContext?.topupData.otherMembers]);

  useEffect(() => {
    getTopups(consumerId);
  }, []);

  const addMember = () => {
    if (
      props.status ||
      getTopupsLoading ||
      kidStatus == t('family.inactiveKYC')
    ) {
      return;
    }

    if (props.item.freezed) {
      unFreezeRef.current.open();
      return;
    }

    if (topupsData) {
      topupModalRef.current.open();
      return;
    }

    let members = [...multiStepContext?.topupData.otherMembers];

    if (isSelected) {
      _.remove(members, {consumerId: consumerId});
    } else {
      members.push(props.item);
    }

    multiStepContext.updateContextData({
      otherMembers: [...members],
    });
  };

  return (
    <Card
      onPress={addMember}
      isDisabled={!!(kidStatus == t('family.inactiveKYC'))}
      style={memberItemStyles.container}>
      <CircleIconView
        {...getTestId('CircleIconView.671c9d3f-f059-467c-88ef-23671840e5d9')}
        type={profilePicture ? 'img' : 'text'}
        icon={
          profilePicture
            ? {name: profilePicture}
            : {color: AppStylesV2.content_inverted}
        }
        size={50}
        ratio={0.5}
        bg={Util.Functions.GetNameBgColor(name)}
        label={name}
      />
      <View
        {...getTestId('View.9d4a6f3e-5eaf-41dc-8c28-23a7c164a0c7')}
        style={memberItemStyles.rowsContainer}>
        <Text
          {...getTestId('Text.d4f52f96-4611-49a5-b6ff-f7503443610d')}
          size={5}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.primary_600}}>
          {name}
        </Text>
        {!props.status ? (
          <Text
            {...getTestId('Text.e8746f9c-c3d3-4a68-99d9-896d9e797e14')}
            size={3}
            weight={'light'}
            style={{color: AppStylesV2.content_paragraph}}>
            {mobileNumber}
          </Text>
        ) : null}
      </View>
      <View
        {...getTestId('View.cc60f276-6be5-4830-a14e-5ef492bdee03')}
        style={memberItemStyles.checkboxContainer}>
        {props.status ? (
          <Text
            {...getTestId('Text.5f58d645-e164-452b-b14d-ab73676520c9')}
            style={{
              color:
                status.statusCode == 'I000000'
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_negative,
            }}>
            {status.statusCode == 'I000000'
              ? t('FamilyWallets.SuccessDAuto1.Status')
              : t('FamilyWallets.SuccessDAuto2.Status')}
          </Text>
        ) : kidStatus ? (
          <Text
            {...getTestId('Text.712c8784-66aa-4d06-b48b-a164a4aba4d2')}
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
            style={{borderColor: AppStylesV2.border_default}}
          />
        )}
      </View>
      <EditTopupModal
        {...getTestId('EditTopupModal.c7a1a488-de69-4f48-8685-b9048217d6b4')}
        ref={topupModalRef}
        topupsData={topupsData}
        successDelete={() => {
          let members = [...multiStepContext.topupData.otherMembers];

          if (isSelected) {
            _.remove(members, {consumerId: consumerId});
          } else {
            members.push(props.item);
          }

          multiStepContext.updateContextData({
            otherMembers: [...members],
          });
        }}
        refreshAction={() => {
          return getTopups(consumerId);
        }}
      />
      <UnFreezeAccount
        {...getTestId('UnFreezeAccount.1f2a16cd-df5c-4420-8dcc-a24e1c4a0909')}
        ref={unFreezeRef}
        member={props.item}
        refreshAction={() => {
          multiStepContext.refreshMembers();
        }}
      />
    </Card>
  );
};
