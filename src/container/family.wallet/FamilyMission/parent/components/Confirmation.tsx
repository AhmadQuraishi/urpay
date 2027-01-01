// @flow

import getTestId from 'urpay/utils/getTestId';
import type {FamilyMemberType} from '../../../../../api/family.types';
import type {FamilyMissionContext} from '../types';
import {StackActions, useNavigation} from '@react-navigation/core';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import {Avatar} from '../../../../../components/Avatar';
import Button from '../../../../../components/ButtonV2';
import {ContentRow} from '../../../../../components/ContentRow';
import IconsV2 from '../../../../../components/IconsV2';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../../components/PageContainer';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import Text from '../../../../../components/TextV2';
import {SummeryPageWrapper} from '../../../../../components/summaryWrapper';
import {Util} from 'urpay/utils';

import {FC, useCallback, useContext, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import {PresetImagesModal, PresetImagesRefProps} from './PresetImagesModal';
import {isEdited} from '../comparison';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';
import {getKidName} from 'src/container/family.wallet/utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from 'src/components/AmountCurrency';

type Props = {
  onSubmit: () => void | Promise<void>;
};

export const Confirmation: FC<Props> = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const familyDetails = useSelector(getFamilyMembers);
  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);

  const {
    submitting,
    rewardAmount,
    setActiveStep,
    activeStep,
    familyMembers,
    currentKid,
    missionName,
    missionRule,
    startDate,
    endDate,
    missionType,
    setButtonPressedType,
    missionTypes,
    missionIconId,
    savingAmount,
    setMissionIconId,
    familyMission,
  } = state;

  const leftIcon = {
    icon: 'Back',
    action: () => setActiveStep(activeStep - 1),
    size: 34,
    fill: AppStylesV2.primary,
    padding: 2,
    style:
      i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
  };

  const rightIcon = {
    icon: 'cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
  };

  const selectedMembers = useMemo(
    () =>
      familyDetails?.filter((item) => familyMembers.includes(item.consumerId)),
    [familyDetails, familyMembers]
  );

  const fullName = useCallback(
    (item: FamilyMemberType) => {
      return getKidName(item);
    },
    [i18n.language]
  );

  const Members = useCallback(
    () => (
      <View
        {...getTestId('View.fc978df5-9d33-4af6-b440-2180ce8d7b21')}
        style={styles.row}>
        {selectedMembers?.map((v, i) => (
          <Avatar
            type={v?.profilePicture ? 'img' : 'text'}
            name={
              v?.profilePicture
                ? Util.Functions.GetProfileImageURI(
                    v?.profilePicture,
                    'small',
                    false
                  )
                : fullName(v)
            }
            size={42}
            bgColor={Util.Functions.GetNameLightBgColor(fullName(v))}
            color={AppStylesV2.content_inverted}
            style={styles.nameContainer}
            disabled={true}
          />
        ))}
      </View>
    ),
    [selectedMembers, fullName]
  );

  const theme = useMemo(() => {
    const {themes} =
      missionTypes.find((item) => item.key === missionType) || {};
    return missionIconId
      ? themes?.find(({id}) => id === missionIconId)
      : themes?.[0];
  }, [missionType, missionTypes, missionIconId]);

  const modalRef = useRef<PresetImagesRefProps>(null);
  const openModal = () => modalRef.current?.open();
  const closeModal = () => modalRef.current?.close();

  const onSelectImage = (id: string) => {
    setMissionIconId(id);
    closeModal();
  };

  const leftButtonAction = () => setActiveStep((step) => step - 1);
  const rightButtonAction = () => navigation.dispatch(StackActions.pop(1));

  const disabled = useMemo(() => {
    if (!familyMission) {
      return false;
    }

    if (!missionType) {
      return true;
    }
    const result = isEdited(familyMission, {
      ...state,
      rewardAmount: Number(rewardAmount),
      savingAmount: Number(savingAmount),
      missionType,
    });
    return !result;
  }, [familyMission, state]);

  const familyMissionType = missionTypes.find(
    ({key}) => key.toUpperCase() === missionType?.toUpperCase()
  );

  if (!currentKid) {
    return null;
  }

  return (
    <PageContainer
      {...getTestId('PageContainer.e46dd950-e7fd-4294-b65b-16e80cc55ab1')}
      withPadding={false}
      withScroll={true}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={styles.container}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.4dfa385a-e235-4618-9167-83dc4f4b8e07'
        )}
        bounces={false}
        isScrollable={false}>
        <View {...getTestId('View.c16e8bbd-bab3-418a-9af6-f431e8dbfd79')}>
          <AppHeader
            leftIcon={familyMission ? undefined : leftIcon}
            rightIcon={[rightIcon]}
            headerText={t('FW.MissionConf.Header') || ''}
            type="ACTION"
            style={styles.headerStyle}
          />

          <PageSpace
            {...getTestId('PageSpace.55f094e3-56f8-4170-903c-eae1395e32b2')}
            size={30}
          />

          <View
            {...getTestId('View.7c75c1b3-c4cf-4f5e-a936-779133708e36')}
            style={[styles.center, {alignSelf: 'center'}]}>
            <Image
              {...getTestId('Image.1bb1fba1-171b-45f1-9c71-54d27075eaa2')}
              source={{uri: theme?.url}}
              style={styles.img}
            />

            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.47bade8c-6f51-471b-b03a-803458fb6200'
              )}
              style={styles.editContainer}
              onPress={openModal}>
              <IconsV2
                {...getTestId('IconsV2.331bc97e-0fad-42a3-aeb5-31d112d6ab7e')}
                name="Edit"
                width={16}
                height={16}
                fill={AppStylesV2.primary}
              />
            </TouchableOpacity>
          </View>

          <PageSpace
            {...getTestId('PageSpace.a6c9713a-3004-42cc-8ad6-05a548bb0f03')}
            size={4}
          />
          <View
            {...getTestId('View.87131a60-4b5a-4aa6-a5e2-fd1487ba6118')}
            style={styles.line}
          />

          <View
            {...getTestId('View.d5912159-f739-489b-b939-0ecac811c2f9')}
            style={styles.bottomContentRow}>
            <Text
              {...getTestId('Text.d329d6d1-36eb-4617-a92b-566de439b14e')}
              size="24"
              color={AppStylesV2.content_inverted}>
              {missionName}
            </Text>

            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.7bfb3983-a808-4eae-ac52-4349c47fc19e'
              )}
              style={styles.bottomCircle}
              onPress={() => setActiveStep(1)}>
              <IconsV2
                {...getTestId('IconsV2.fef389bb-4386-4bac-ae3c-ba92e6a87c85')}
                name="Edit"
                width={18}
                height={18}
                fill={AppStylesV2.content_inverted}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          {...getTestId('ScrollView.146f69a1-d77a-4887-848d-353e987e255e')}
          style={styles.contentSection}
          contentContainerStyle={{
            paddingBottom: 36,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <PageSpace
            {...getTestId('PageSpace.5aa24cca-db6f-47ab-a312-abcd0cb9a467')}
            size={40}
          />
          <Text
            {...getTestId('Text.20fea591-7ec8-451c-9ca8-c93cb8bccc5a')}
            size="24">
            {t('FW.MissionConf.Section')}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.d02f1f14-00d7-435b-9160-6d01543d3aad')}
          />
          <View
            {...getTestId('View.f87b34b4-7563-4378-81a7-2dd8b7ede301')}
            style={styles.contentContainer}>
            <ContentRow
              {...getTestId('ContentRow.a3d26e79-d39c-4e9d-bf74-1fb01cf5d457')}
              index={0}
              title={t('FW.MissionConf.Label1')}
              subTitle={t(familyMissionType?.label) || ''}
              hideButton
              showDivider
            />
            <ContentRow
              {...getTestId('ContentRow.be4c03cc-2e16-464c-b2ae-6281c825811a')}
              index={1}
              title={t('FW.MissionConf.Label2')}
              subTitle={
                <Members
                  {...getTestId('Members.d146f56e-93da-4b9c-ace2-254902d9f0d9')}
                />
              }
              hideButton={familyMembers.length === 1}
              showDivider
              buttonAction={() => {
                setButtonPressedType('DETAILS');
                setActiveStep(1);
              }}
            />
            <ContentRow
              {...getTestId('ContentRow.72ae8c08-bf27-4016-9133-e723ce1ab819')}
              index={2}
              title={t('FW.MissionConf.Label3')}
              subTitle={missionName}
              showDivider
              buttonAction={() => {
                setButtonPressedType('DETAILS');
                setActiveStep(1);
              }}
            />
            {missionType?.toUpperCase() === 'SAVING' ? (
              <ContentRow
                {...getTestId(
                  'ContentRow.5b1a21b2-e511-412b-804b-a929b9ec27d5'
                )}
                index={3}
                title={t('FW.MissionConf.Label8')}
                subTitle={
                  <View style={styles.currencyContainer}>
                    <AmountCurrency
                      index={0}
                      amount={savingAmount}
                      currency={t('general.sar')}
                      amountColor={AppStylesV2.content_heading}
                      currencyColor={AppStylesV2.content_heading}
                      amountSize={16}
                      currencySize={12}
                      style={{margin: 0}}
                    />
                  </View>
                }
                showDivider
                buttonAction={() => {
                  setButtonPressedType('DETAILS');
                  setActiveStep(1);
                }}
              />
            ) : (
              <ContentRow
                {...getTestId(
                  'ContentRow.94051bf3-2ede-47af-addf-1ccedf2a0b81'
                )}
                index={4}
                title={t('FW.MissionConf.Label4')}
                subTitle={missionRule}
                showDivider
                buttonAction={() => {
                  setButtonPressedType('DETAILS');
                  setActiveStep(1);
                }}
              />
            )}
            <ContentRow
              {...getTestId('ContentRow.183cae92-79bd-4e6d-8546-e89b4197a2b2')}
              index={5}
              title={t('FW.MissionConf.Label5')}
              subTitle={
                <View style={styles.currencyContainer}>
                  <AmountCurrency
                    index={0}
                    amount={rewardAmount}
                    currency={t('general.sar')}
                    amountColor={AppStylesV2.content_heading}
                    currencyColor={AppStylesV2.content_heading}
                    amountSize={16}
                    currencySize={12}
                    style={{margin: 0}}
                  />
                </View>
              }
              showDivider
              buttonAction={() => {
                setButtonPressedType('AMOUNT');
                setActiveStep(2);
              }}
            />
            <ContentRow
              {...getTestId('ContentRow.f4c6a79a-ce22-414b-882e-02ef3b7c34a7')}
              index={6}
              title={t('FW.MissionConf.Label6')}
              subTitle={startDate}
              showDivider
              buttonAction={() => {
                setButtonPressedType('DATE');
                setActiveStep(3);
              }}
            />
            <ContentRow
              {...getTestId('ContentRow.55cee027-78cd-43ac-9e97-ab8626722eb5')}
              index={7}
              title={t('FW.MissionConf.Label7')}
              subTitle={endDate}
              buttonAction={() => {
                setButtonPressedType('DATE');
                setActiveStep(3);
              }}
            />
          </View>

          <PageSpace
            {...getTestId('PageSpace.8b4ec251-1864-4183-bfeb-a7b5a6427ce7')}
            size={20}
          />
          <Button
            label={t('Confirm.Button')}
            action={props.onSubmit}
            disabled={submitting || disabled}
            loading={submitting}
          />
        </ScrollView>
      </SummeryPageWrapper>

      <PresetImagesModal
        {...getTestId('PresetImagesModal.568bb8bd-a720-4ab8-b456-10aa79ca40de')}
        ref={modalRef}
        leftButtonAction={leftButtonAction}
        rightButtonAction={rightButtonAction}
        missionIconId={missionIconId}
        missionTypes={missionTypes}
        missionType={missionType}
        onSave={onSelectImage}
        isEdit={!!familyMission}
      />
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      padding: AppStylesV2.page_padding,
    },
    editContainer: {
      borderRadius: 32,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: AppStylesV2.primary,
      position: 'absolute',
      bottom: 0,
      right: 0,
      zIndex: 5,
      backgroundColor: AppStylesV2.background_default,
    },
    img: {
      width: 88,
      height: 88,
      borderRadius: 16,
      alignSelf: 'center',
    },
    row: {flexDirection: 'row', alignItems: 'center', marginTop: 4},
    contentSection: {
      paddingBottom: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
    },
    contentRow: {
      alignItems: 'baseline',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: 16,
    },
    bottomContentRow: {
      maxWidth: '80%',
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: 12,
      paddingHorizontal: 44,
    },
    line: {
      height: 1,
      width: '90%',
      alignSelf: 'center',
      backgroundColor: AppStylesV2.background_light,
      opacity: 0.2,
      marginVertical: 16,
    },
    bottomCircle: {
      position: 'absolute',
      right: 0,
      marginTop: 0,
      width: 34,
      height: 34,
      borderRadius: 34,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.solid_color_17,
    },
    circle: {
      marginTop: 10,
      width: 34,
      height: 34,
      borderRadius: 34,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.solid_color_17,
    },
    nameContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      marginRight: -11,
      backgroundColor: AppStylesV2.new_color_40,
      borderRadius: 48,
    },
    centerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.background_light,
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
      paddingHorizontal: AppStylesV2.page_padding,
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
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: 36,
      backgroundColor: AppStylesV2.background_default,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_inverted,
      fontWeight: 'normal',
      fontSize: 16,
    },
    currencyContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
