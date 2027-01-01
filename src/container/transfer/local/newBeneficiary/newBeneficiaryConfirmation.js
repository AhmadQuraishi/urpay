import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useMemo, useState} from 'react';
import {KeyboardAvoidingView, Platform, ScrollView, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

import {AppHeader} from '../../../../components/AppHeaderV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {CircleIconView} from '../../../../components/CircleIconView';
import Text from '../../../../components/TextV2';
import Button from '../../../../components/ButtonV2';
import {SummeryPageWrapper} from '../../../../components/summaryWrapper';
import LabelValueColumn from '../../../../components/LabelValueV2/LabelValueColumn';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

const NewBeneficiaryConfirmation = (props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState();
  const multiStepContext = useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const prevStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        selectedContact: {
          ...prev.selectedContact,
        },
        activeStep: prev.activeStep - 1,
      };
    });
  };

  const nextStep = async () => {
    setSubmitting(true);
    try {
      const response =
        await API.API_Calls.Beneficiaries.validateInternationalBeneficiary({
          beneficiary: {
            accountHolderName:
              multiStepContext.state.selectedContact.accountHolderName,
            bankId: multiStepContext.state.selectedContact.bankId,
            nickName: multiStepContext.state.selectedContact.nickName,
            relationship:
              multiStepContext.state.selectedContact.relationship || '003',
            iban: multiStepContext.state.selectedContact.iban?.toUpperCase(),
            isLocal: true,
          },
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
      }
      multiStepContext.setState({
        ...multiStepContext.state,
        activeStep: multiStepContext.state.activeStep + 1,
      });
    } catch (err) {
      console.error('validateBeneficiary', err);
      dispatch(SetToast(API.getErrorMessage(err.errorCode), 'warning'));
    } finally {
      setSubmitting(false);
    }
  };

  const relationShipLabel = useMemo(() => {
    const relation = Util.Constants.RELATION_SHIP_LIST.find(
      (v) => v.value === multiStepContext.state.selectedContact.relationship
    );
    if (relation) {
      if (relation.value === '005') {
        return (
          relation.label +
          ': ' +
          multiStepContext.state.selectedContact?.otherRelationship
        );
      } else {
        return relation.label;
      }
    }

    return '';
  }, [multiStepContext.state.selectedContact.relationship]);

  return (
    <View
      {...getTestId('View.a10ee257-a931-43a0-b66a-426de0828256')}
      style={{height: '100%'}}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.147bf985-608e-4ed9-a3aa-12ad8626c00d'
        )}
        isScrollable={false}>
        <View {...getTestId('View.d4ef8679-23e3-4751-9376-6726d3330ca4')}>
          <AppHeader
            bgColor={'transparent'}
            statusBarStyle={'light-content'}
            headerText={props.headerText ?? t('Confirmation.Header')}
            headerColor={AppStylesV2.content_inverted}
            rightIcon={[
              {
                icon: 'Cancel',
                iconBgColor: AppStylesV2.background_light_10,
                fill: AppStylesV2.content_inverted,
                action: navigation.goBack,
              },
            ]}
          />
          <View
            {...getTestId('View.be0375c0-b664-405f-8fcc-0fbb0c2b7cdb')}
            style={{
              marginTop: 24,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              direction: 'ltr',
            }}>
            <CircleIconView
              {...getTestId(
                'CircleIconView.4553f7fc-275a-4647-bff8-ea3ce44dd40c'
              )}
              type={'text'}
              icon={{color: AppStylesV2.content_inverted}}
              size={42}
              bg={Util.Functions.GetNameBgColor(
                multiStepContext.state.selectedContact.accountHolderName
              )}
              label={multiStepContext.state.selectedContact.accountHolderName}
              withShadow={false}
            />
            <View
              {...getTestId('View.a40b77f2-6ae5-4c7d-8ca3-3321342dd17d')}
              style={{
                marginStart: 8,
              }}>
              <Text
                {...getTestId('Text.e529257b-76de-4196-891c-d30fbecfac86')}
                align={'left'}
                weight={'bold'}
                size={'24'}
                color={AppStylesV2.content_inverted}>
                {multiStepContext.state.selectedContact.accountHolderName}
              </Text>
            </View>
          </View>
        </View>
        <ScrollView
          {...getTestId('ScrollView.a31e6f09-cb17-4058-af50-a2fd9652991b')}
          contentContainerStyle={{flex: 1}}>
          <View
            {...getTestId('View.8d86810f-7263-4213-bcc7-8234ce4db2da')}
            style={{
              marginVertical: 24,
              marginHorizontal: 16,
              borderRadius: 16,
              padding: 16,
              backgroundColor: AppStylesV2.background_light,
            }}>
            <LabelValueColumn
              {...getTestId(
                'LabelValueColumn.a4eaf393-abc3-4a6d-9dd4-cae907fe45a9'
              )}
              data={[
                {
                  label: t('LocalTransfer.NewBeneficiary.Label4'),
                  value:
                    multiStepContext.state.selectedContact.accountHolderName,
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: prevStep,
                  },
                },
                {
                  label: 'line',
                  value: '',
                },

                ...(multiStepContext.state.selectedContact.nickName
                  ? [
                      {
                        label: t('LocalTransfer.NewBeneficiary.Label5'),
                        value: multiStepContext.state.selectedContact.nickName,
                        rightBtn: {
                          label: t('Edit.Button'),
                          icon: 'Edit',
                          action: prevStep,
                        },
                      },
                      {
                        label: 'line',
                        value: '',
                      },
                    ]
                  : []),

                // {
                //   label: t('LocalTransfer.NewBeneficiary.Label3'),
                //   value: relationShipLabel,
                //   rightBtn: {
                //     label: t('Edit.Button'),
                //     icon: 'Edit',
                //     action: prevStep,
                //   },
                // },
                // {
                //   label: 'line',
                //   value: '',
                // },
                {
                  label: t('LocalTransfer.NewBeneficiary.Label1'),
                  value: multiStepContext.state.selectedContact.iban,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.NewBeneficiary.Label2'),
                  value: multiStepContext.state.selectedContact.bankName,
                },
                {
                  label: 'line',
                  value: '',
                },
              ]}
            />
          </View>

          <KeyboardAvoidingView
            {...getTestId(
              'KeyboardAvoidingView.2df4efae-ac18-4de7-b510-07a99dd8f34e'
            )}
            behavior={'padding'}
            keyboardVerticalOffset={Platform.select({
              ios: 0,
              android: 48,
            })}
            style={{
              width: '100%',
              alignItems: 'center',
              flex: 0,
              backgroundColor: AppStylesV2.background_default,
              position: 'absolute',
              bottom: Platform.select({
                ios: 24,
                android: 0,
              }),
              paddingHorizontal: 16,
            }}>
            <Button
              label={t('Confirmation.Button')}
              action={nextStep}
              containerStyle={{width: '100%', marginVertical: 10}}
              loading={submitting}
              disabled={submitting}
            />
          </KeyboardAvoidingView>
        </ScrollView>
      </SummeryPageWrapper>
    </View>
  );
};

export default NewBeneficiaryConfirmation;
