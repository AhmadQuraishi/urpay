// @flow
import * as React from 'react';
import PageContainer from '../../../../components/PageContainer';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../../components/Text';
import {Form} from '../../../../components/Form';
import {Field} from 'formik';
import {SelectInput} from '../../../../components/inputFields/SelectInput';
import {Util} from 'urpay/utils';
import style from '../../../../components/Pages.KYC/style';
import Switcher from '../../../../components/inputFields/Switcher';
import TextInputField from '../../../../components/inputFields/TextInputField';
import {MissionEntryStyle} from '../styles';
import {ListView} from '../../../../components/ListView';
import type {ParentDashboardContextType} from '../../index';
import {ParentDashboardContext} from '../../index';
import {DisplayAllMember} from './DisplayAllMember';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {useEffect, useState} from 'react';
import _ from 'lodash';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const MissionDetails = (props) => {
  const {AppStylesV2} = useTheme();
  const MissionEntryStyles = useStyle(MissionEntryStyle);
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [value, setValues] = useState({
    missionType: multiStepContext?.contextData?.missionType,
    missionName: multiStepContext?.contextData?.missionName,
  });
  const parentDashboardContext: ParentDashboardContextType = React.useContext(
    ParentDashboardContext
  );
  const ediTable = multiStepContext?.isEdit === true;
  useEffect(() => {
    _.delay(() => {
      handleChange(value);
    }, 10);
  }, [value, parentDashboardContext.members]);
  const handleChange = (value) => {
    multiStepContext?.updateContextData({
      missionType: value?.missionType,
      missionName: value?.missionName,
    });
  };
  return (
    <PageContainer
      withScroll={true}
      withPadding={true}
      style={MissionEntryStyles.mainContainer}
      bgColor={AppStylesV2.background_light}>
      <View>
        <PageSpace size={30} />
        <Form
          initialValues={{
            missionType: multiStepContext?.contextData?.missionType,
            missionName: multiStepContext?.contextData?.missionName,
          }}
          validateSchema={Util.FormValidations.Mission}
          innerRef={(formikActions) =>
            formikActions ? setValues(formikActions.values) : setValues({})
          }>
          <View>
            {!multiStepContext?.isEdit && (
              <Field
                name={'missionType'}
                label={t('FamilyWallets.MissDetails1.Label1')}
                component={SelectInput}
                options={Util.Constants.MISSION_TYPE}
                selectedValue={
                  multiStepContext?.isEdit &&
                  multiStepContext?.contextData?.missionType
                }
                style={style.inputContainer}
                onValueChange={async (currentValue) => {
                  if (currentValue === 'Saving') {
                    await multiStepContext.haveSavingMission(
                      currentValue === 'Saving'
                    );
                  }
                }}
                placeholder={t('FamilyWallets.MissDetails1.Placeholder1')}
                disabled={ediTable}
              />
            )}
            <Field
              name={'missionName'}
              label={t('FamilyWallets.MissDetails1.Label2')}
              component={TextInputField}
              style={style.inputContainer}
              maxLength={20}
              placeholder={t('FamilyWallets.MissDetails1.Placeholder2')}
            />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {!ediTable && (
                <>
                  <Switcher
                    upperFunction={(v) => {
                      multiStepContext?.updateContextData({
                        applyToAll: v,
                        familyMembers: v
                          ? [...multiStepContext?.contextData?.familyMembers]
                          : [],
                      });
                    }}
                    value={multiStepContext?.contextData.applyToAll}
                  />
                  <Text size={4} weight={'light'} style={{marginLeft: 10}}>
                    {t('FamilyWallets.MissDetails1.Toggle')}
                  </Text>
                </>
              )}
            </View>
            {multiStepContext?.contextData?.applyToAll && (
              <View>
                <ListView
                  data={parentDashboardContext?.members?.filter(
                    (m) =>
                      m.consumerId !==
                      multiStepContext?.contextData?.member?.consumerId
                  )}
                  renderComponent={({item, index}) => (
                    <DisplayAllMember
                      index={index}
                      {...getTestId(
                        'DisplayAllMember.Provider.37e23a46-bf0f-4a10-938b-35998878c462' +
                          index
                      )}
                      item={item}
                      Refresh={() => parentDashboardContext?.refreshMembers()}
                      members={parentDashboardContext.members}
                    />
                  )}
                  onLoadMore={() => {}}
                  onRefresh={() => {
                    parentDashboardContext?.refreshMembers();
                  }}
                />
              </View>
            )}
          </View>
        </Form>
      </View>
    </PageContainer>
  );
};
