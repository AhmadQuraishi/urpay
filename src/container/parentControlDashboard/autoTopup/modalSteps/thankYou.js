// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {useContext} from 'react';
import {ParentDashboardContext, ParentDashboardContextType} from '../../index';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import {AutoTopupModalContext} from '../autoTopupModal';
import {MemberItem} from '../memberItem';
import {ListView} from 'src/components/ListView';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {SuccessNewContainer} from 'src/components/SuccessNewContainer';

export const ThankYou = (props) => {
  const {AppStylesV2} = useTheme();
  const memberContext: ParentDashboardContextType = useContext(
    ParentDashboardContext
  );
  const multistepContext: AutoTopupModalContext =
    useContext(MultiStepFlowContext);

  const {t, i18n} = useTranslation();

  let messageKey = 'createMsg';
  switch (multistepContext.topupData.modalAction) {
    case 'CREATE':
      if (multistepContext.topupData.otherMembers.length > 0) {
        messageKey = 'createMultiMsg';
      }
      break;
    case 'EDIT':
      messageKey = 'editMsg';
      break;
    case 'DELETE':
      messageKey = 'deleteMsg';
      break;
  }
  const message = t('family.autoTopup.' + messageKey, {
    duration: t('family.autoTopup.' + multistepContext.topupData.durationType),
    wallet:
      i18n.language == 'ar'
        ? multistepContext.topupData.member.nameAr.firstName
        : multistepContext.topupData.member.nameEn.firstName,
  });

  const getMembers = () => {
    return memberContext.members.filter((m) =>
      [
        ...multistepContext.topupData.otherMembers,
        multistepContext.topupData.member,
      ].find((om) => om.consumerId == m.consumerId)
    );
  };

  return (
    <PageContainer
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          marginBottom: 25,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <SuccessNewContainer message={message} title={t('family.thankYou')}>
          <PageSpace />
        </SuccessNewContainer>

        {multistepContext.topupData.otherMembers.length > 0 ? (
          <View>
            <ListView
              data={getMembers()}
              renderComponent={({item, index}) => (
                <MemberItem
                  index={index}
                  {...getTestId(
                    'ParentDashboardContext.Provider.37e23a46-bf0f-4a10-938b-35998878c462' +
                      index
                  )}
                  status={true}
                  item={item}
                />
              )}
              onLoadMore={() => {}}
              onRefresh={() => {}}
            />
          </View>
        ) : null}
      </View>
    </PageContainer>
  );
};
