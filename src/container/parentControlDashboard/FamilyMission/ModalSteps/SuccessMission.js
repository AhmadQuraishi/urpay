// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {useContext} from 'react';
import {ParentDashboardContext, ParentDashboardContextType} from '../../index';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import {DisplayAllMember} from './DisplayAllMember';
import {ListView} from 'src/components/ListView';
import _ from 'lodash';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {SuccessNewContainer} from 'src/components/SuccessNewContainer';

export const SuccessMission = (props) => {
  const {AppStylesV2} = useTheme();
  const memberContext: ParentDashboardContextType = useContext(
    ParentDashboardContext
  );
  const multistepContext = useContext(MultiStepFlowContext);

  const {t, i18n} = useTranslation();

  const getMembers = () => {
    return memberContext.members.filter((members) =>
      [
        ...multistepContext?.contextData?.familyMembers,
        multistepContext?.contextData?.member,
      ].find(
        (currentMember) => currentMember?.consumerId === members?.consumerId
      )
    );
  };
  let message = t(
    multistepContext?.isEdit
      ? 'FamilyWallets.SuccessEdit.Description'
      : 'FamilyWallets.SuccessMission.Description'
  );
  let iconN = 'SuccessCheckNew';
  let title = t('FamilyWallets.SuccessDAuto1.Title');
  if (
    multistepContext?.contextData?.createResponse &&
    !_.includes(
      _.values(multistepContext?.contextData?.createResponse[0]),
      'SUCCESS'
    )
  ) {
    title = t('FamilyWallets.Error.Title');
    message = t('FamilyWallets.Error.Description1');
    iconN = 'Warning';
  }
  return (
    <PageContainer
      withScroll={true}
      withPadding={false}
      bgColor={AppStylesV2.background_light}
      style={{
        height: Dimensions.get('window').height * 0.8,
        justifyContent: 'center',
      }}>
      <View
        style={{
          justifyContent: 'space-between',
          marginBottom: 25,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <SuccessNewContainer message={message} title={title} iconName={iconN}>
          <PageSpace />
        </SuccessNewContainer>
        {multistepContext.contextData.familyMembers.length > 1 ? (
          <View>
            <ListView
              data={getMembers()}
              renderComponent={({item, index}) => (
                <DisplayAllMember
                  index={index}
                  {...getTestId(
                    'DisplayAllMember.Provider.37e23a46-bf0f-4a10-938b-35998878c462' +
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
