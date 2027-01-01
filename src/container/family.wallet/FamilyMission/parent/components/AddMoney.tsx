import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation} from '@react-navigation/core';

import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Button from '../../../../../components/ButtonV2';
import KeyboardAvoidingView from '../../../../../components/KeyboardAvoidingView';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../../components/PageContainer';
import Text from '../../../../../components/TextV2';
import {Util} from 'urpay/utils';
import type {FamilyMissionContext} from '../types';
import {FC, useContext, useEffect, useMemo, useState} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';

const amounts = ['50', '100', '200', '300'];

type Props = {
  onSubmit: (value: string) => void | Promise<void>;
};

export const AddMoney: FC<Props> = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t} = useTranslation();
  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);
  const [isFirstTimeTyping, setFirstTimeTyping] = useState(true);
  const [rewardAmountValue, setRewardAmountValue] = useState('');

  const {submitting, rewardAmount, setActiveStep} = state;

  useEffect(() => {
    setRewardAmountValue(rewardAmount ? Number(rewardAmount).toFixed(2) : '');
  }, [rewardAmount]);

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
    fill: AppStylesV2.primary,
  };

  const onChangeText = (val: string) => {
    const text = Util.Functions.ConvertDigitsToArabic(val.replace(/٫/g, '.'));
    if (
      text.split('.').length > 2 ||
      text.split('-').length > 1 ||
      text.split(',').length > 1
    ) {
      return; // Ignore the input
    }
    if (text?.split('.')?.[1]?.length > 2) {
      return;
    }
    setFirstTimeTyping(false);
    setRewardAmountValue(text);
  };

  const isValidAmount = useMemo(() => {
    if (
      rewardAmountValue?.split('.')?.[1]?.length === 0 ||
      rewardAmountValue?.split('-')?.[1]?.length === 0 ||
      rewardAmountValue?.split(',')?.[1]?.length === 0
    ) {
      return false;
    }
    return true;
  }, [rewardAmountValue]);

  const leftIcon = useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () => setActiveStep((step) => step - 1),
      size: 16,
    }),
    [setActiveStep]
  );

  const disabled = useMemo(
    () =>
      !Number(rewardAmountValue) ||
      !isValidAmount ||
      submitting ||
      Number(rewardAmountValue) < 1,
    [rewardAmountValue, isValidAmount, submitting]
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.e814bfbf-2f79-4968-a2a2-e65ae65f4b0a')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={[rightIcon]}
        leftIcon={leftIcon}
        headerText={t('FW.NewMission.Header') || ''}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.ff2bfe4c-8cf8-46c9-8c29-30ee910cf845'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          {...getTestId('View.e94de0ef-8910-42ec-8260-4d18bfa5303d')}
          style={styles.subContainer}>
          <View
            {...getTestId('View.8781d525-9814-4189-9bec-10a55410aaff')}
            style={styles.center}>
            <Text
              {...getTestId('Text.00945027-829b-487c-9be5-13d56d75b55f')}
              size="24"
              color={AppStylesV2.content_heading}>
              {t('FW.MissionReward.Title')}
            </Text>
            <Text
              {...getTestId('Text.00299b3e-93b7-44e3-bbc4-77428b990f84')}
              weight="light"
              size="12"
              color={AppStylesV2.content_paragraph}
              style={{marginTop: 32}}>
              {t('FW.MissionReward.Hint')}
            </Text>

            <View
              {...getTestId('View.645cf6af-26d5-4b2b-936d-4052930ba997')}
              style={styles.centerRow}>
              <Text
                {...getTestId('Text.bf7ef1f6-9f2e-40dc-8591-030efe6814a9')}
                weight="light"
                size="38">
                {t('general.sar')}
              </Text>
              <TextInput
                {...getTestId('TextInput.76377517-6a8a-4208-85e9-ba24b1430bcf')}
                autoFocus
                style={styles.textInputStyle}
                keyboardType="decimal-pad"
                placeholder={isFirstTimeTyping ? '0.00' : ''}
                placeholderTextColor={AppStylesV2.content_paragraph}
                caretHidden={true}
                value={rewardAmountValue}
                maxLength={10}
                onChangeText={onChangeText}
                contextMenuHidden={true}
              />
            </View>
          </View>
          <View
            {...getTestId('View.0a79b6d9-1afb-45be-8a9a-64b5e482ecf7')}
            style={styles.bottomContainer}>
            <Button
              label={t('General.Next')}
              action={() => props.onSubmit(rewardAmountValue)}
              disabled={disabled}
              loading={submitting}
            />
            <View
              {...getTestId('View.205f15d1-cd48-45ad-88e9-f62c4ecb3f1a')}
              style={styles.rowView}>
              {amounts.map((item, index) => (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.9595d8ae-e772-45cf-9483-2ea616cf1617.' +
                      index
                  )}
                  onPress={() => setRewardAmountValue(Number(item).toFixed(2))}
                  key={item}
                  style={styles.listItem}>
                  <Text
                    {...getTestId(
                      'Text.6f22a21d-b23e-4fd4-91fa-8d333fc92077.' + index
                    )}
                    color={AppStylesV2.primary}
                    size="14">
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    textInputStyle: {
      fontSize: 46,
      marginHorizontal: 10,
      color: AppStylesV2.content_body,
    },
    centerRow: {
      flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.content_tertiary,
      padding: 10,
      flex: 1,
      marginHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {
      marginTop: 32,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    center: {alignItems: 'center'},
    name: {marginTop: 10},
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
