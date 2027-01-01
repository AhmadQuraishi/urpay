// @flow
import * as React from 'react';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Text from '../../../../components/Text';
import PageContainer from '../../../../components/PageContainer';
import {RadioButton} from '../../../../components/inputFields/RadioButton';
import {SelectInput} from '../../../../components/inputFields/SelectInput';
import Switcher from '../../../../components/inputFields/Switcher';
import {AutoTopupModalContext} from '../autoTopupModal';
import {ParentDashboardContextType} from '../../index';
import {ParentDashboardContext} from '../../index';
import {MemberItem} from '../memberItem';
import {ListView} from '../../../../components/ListView';
import moment from 'moment';
import {formStyle} from '../style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const Form = (props) => {
  const {AppStylesV2} = useTheme();
  const formStyles = useStyle(formStyle);
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const parentDashboardContext: ParentDashboardContextType = React.useContext(
    ParentDashboardContext
  );

  const {t, i18n} = useTranslation();

  const durationTypes = [
    {
      label: t('family.autoTopup.DAILY'),
      value: 'DAILY',
    },
    {
      label: t('family.autoTopup.WEEKLY'),
      value: 'WEEKLY',
    },
    {
      label: t('family.autoTopup.MONTHLY'),
      value: 'MONTHLY',
    },
  ];

  moment.locale("en");

  const durationValues = {
    DAILY: [],
    WEEKLY: moment.weekdays().map((day, index) => {
      return {label: day, value: index + 1};
    }),
    MONTHLY: [...Array(28)].map((v, index) => {
      return {label: `${index + 1}`, value: index + 1};
    }),
  };

  return (
    <PageContainer
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}>
      <View style={formStyles.pageContainer}>
        <View style={formStyles.radioContainer}>
          <Text size={5} color={AppStylesV2.content_paragraph}>
            {' '}
            {t('family.autoTopup.duration').toUpperCase()}
          </Text>
          <RadioButton
            style={formStyles.durationRadio}
            name={'duration'}
            color={AppStylesV2.content_inverted}
            radioBorderStyle={formStyles.radioBorder}
            radioFillStyle={formStyles.radioFill}
            value={multiStepContext.topupData.durationType}
            icon={{name: 'TickMark'}}
            options={durationTypes}
            onChange={(v) => {
              multiStepContext.updateContextData({
                durationType: v,
                durationValue: undefined,
              });
            }}
          />
        </View>

        <View style={formStyles.timeContainer}>
          <SelectInput
            onValueChange={(v) => {
              multiStepContext.updateContextData({
                durationValue: v,
              });
            }}
            placeholder={t('family.autoTopup.timePlaceholder')}
            label={t('family.autoTopup.time')}
            onCancel={() => {}}
            name={'time'}
            disabled={multiStepContext.topupData.durationType === 'DAILY'}
            options={
              durationValues[multiStepContext.topupData.durationType] ?? []
            }
            selectedValue={multiStepContext.topupData.durationValue}
          />
        </View>

        {!multiStepContext.topupData.id ? (
          <>
            <View style={formStyles.applyToMembersContainer}>
              <Switcher
                upperFunction={(v) => {
                  multiStepContext.updateContextData({
                    applyToAll: v,
                    otherMembers: v
                      ? [...multiStepContext.topupData.otherMembers]
                      : [],
                  });
                }}
                value={multiStepContext.topupData.applyToAll}
              />
              <Text size={5} style={{marginStart: 10}}>
                {t('family.autoTopup.applyToAllMembers')}
              </Text>
            </View>

            {multiStepContext.topupData.applyToAll && (
              <View>
                <ListView
                  data={parentDashboardContext.members.filter(
                    (m) =>
                      m.consumerId !=
                      multiStepContext.topupData.member.consumerId
                  )}
                  renderComponent={({item, index}) => (
                    <MemberItem
                      index={index}
                      {...getTestId(
                        'MemberItem.ed43f7f2-2cca-47d2-aae1-d2c533bad77a' +
                          index
                      )}
                      item={item}
                    />
                  )}
                  onLoadMore={() => {}}
                  onRefresh={() => {}}
                />
              </View>
            )}
          </>
        ) : null}
      </View>
    </PageContainer>
  );
};
