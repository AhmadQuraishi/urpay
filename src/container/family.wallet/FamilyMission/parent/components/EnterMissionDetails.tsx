import getTestId from 'urpay/utils/getTestId';
import type {FamilyMissionContext} from '../types';
import {StackActions, useNavigation} from '@react-navigation/core';
import React, {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  I18nManager,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {useDispatch, useSelector} from 'react-redux';
import {FamilyMemberType} from 'src/api/family.types';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {ReducerTypes} from 'urpay/redux/redux.reducers';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Button from '../../../../../components/ButtonV2';
import IconsV2 from '../../../../../components/IconsV2';
import {
  Switcher,
  TextInputField,
} from '../../../../../components/InputFieldsV2';
import {ListView} from '../../../../../components/ListView';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../../components/PageContainer';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import Text from '../../../../../components/TextV2';
import {useGetMission} from '../../../../../container/family.wallet/Hooks/useGetFamilyMission';
import {useMissionRewardAmountValidate} from '../../../../../container/family.wallet/Hooks/useMissionRewardAmountValidate';
import {Util} from 'urpay/utils';
import {FamilyListItem} from './FamilyListItem';
import {PresetImagesModal} from './PresetImagesModal';
import {PrivateRoutes} from '../../../../../routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const keyExtractor = (item: FamilyMemberType) => item.consumerId;

const {height} = Dimensions.get('window');

type ModalRefProps = {
  open: () => void;
  close: () => void;
  clear: () => void;
} | null;

type Props = {
  onSubmitMissionDetails: (
    missionName: string,
    missionRule: string,
    missionIconId: string,
    familyMembers: string[],
    savingAmount: string
  ) => Promise<void> | void;
};

export const EnterMissionDetails: FC<Props> = ({onSubmitMissionDetails}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);
  const familyDetails = useSelector(
    (data: ReducerTypes) => data.FamilyDetails?.familyMembers
  );
  const dispatch = useDispatch();
  const {
    getFamilyMissionsCount,
    getMissionLoading,
    familyMembersMissionsCount,
  } = useGetMission();

  useEffect(() => {
    (async () => {
      if (!currentKid || !missionType) {
        return;
      }
      await getFamilyMissionsCount(
        missionType.toUpperCase() === 'SAVING' ? 'SAVING' : 'GENERIC',
        currentKid.consumerId
      );
    })();
  }, []);

  const modalRef = useRef<ModalRefProps>(null);

  const {
    submitting,
    setActiveStep,
    missionTypes,
    missionType,
    missionIconId,
    missionName,
    missionRule,
    savingAmount,
    currentKid,
    familyMembers,
    maxBalanceLimit,
    familyMission,
  } = state;

  const {validateAmount} = useMissionRewardAmountValidate(maxBalanceLimit);

  const [savingAmountValue, setSavingAmountValue] = useState(savingAmount);
  const [missionRuleValue, setMissionRuleValue] = useState(missionRule);
  const [missionNameValue, setMissionNameValue] = useState(missionName);
  const [missionIconIdValue, setMissionIconIdValue] = useState(missionIconId);
  const [familyMembersValue, setFamilyMembersValue] = useState(familyMembers);
  const [applyToOtherMembers, setApplyToOtherMembers] = useState(false);
  const [isValidSavingAmount, setIsValidSavingAmount] = useState(true);

  const image = useMemo(() => {
    const {themes} =
      missionTypes.find((item) => item.key === missionType) || {};
    return missionIconIdValue
      ? themes?.find(({id}) => id === missionIconIdValue)?.url
      : themes?.[0].url;
  }, [missionType, missionTypes, missionIconIdValue]);

  useEffect(() => {
    setSavingAmountValue(savingAmount);
    setMissionRuleValue(missionRule);
    setMissionNameValue(missionName);
    setMissionIconIdValue(
      missionIconId ||
        missionTypes.find((item) => item.key === missionType)?.themes?.[0].id ||
        ''
    );
    setFamilyMembersValue(familyMembers);
    setApplyToOtherMembers(familyMembers.length > 1);
  }, [
    savingAmount,
    missionIconId,
    missionName,
    missionRule,
    familyMembers,
    missionTypes,
    missionType,
  ]);

  const renderHeader = () => (
    <Text
      {...getTestId('Text.ccbca15f-e117-4fed-bfed-3980d69df428')}
      size="24"
      weight="regular">
      {t('FW.MissionMemb.Section')}
    </Text>
  );

  const onChangeSavingAmount = (value: string) => {
    const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
    const ENGLISH_DIGITS = '0123456789';
    const translateArabicToEnglishDigits = (arabicStr: string) => {
      return arabicStr.replace(
        /[٠١٢٣٤٥٦٧٨٩]/g,
        (char) => ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(char)]
      );
    };
    const sanitizeNumberInput = (input: string) => {
      let sanitizedValue = translateArabicToEnglishDigits(input);
      sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');

      const matched = /(\d{1,5})[^.]*((?:\.\d{0,2})?)/.exec(sanitizedValue);
      if (!matched) return '';

      return matched[1] + (matched[2] || '');
    };
    const finalValue = sanitizeNumberInput(value);
    setSavingAmountValue(finalValue);
  };

  const leftIcon = useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () =>
        familyMission
          ? navigation.dispatch(
              StackActions.replace(
                PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DETAILS,
                {id: familyMission.missionId}
              )
            )
          : setActiveStep((step) => step - 1),
      size: 16,
      style:
        i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
    }),
    [setActiveStep, i18n.language, familyMission]
  );

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
  };

  const disabled = useMemo(() => {
    let state = submitting || !missionNameValue.trim();
    if (missionType?.toUpperCase() === 'SAVING') {
      const validate = validateAmount(savingAmountValue, missionType, false);
      return (
        state ||
        !savingAmountValue ||
        !validate ||
        Number(savingAmountValue) < 1
      );
    }
    return state || !missionRuleValue.trim();
  }, [
    validateAmount,
    missionIconIdValue,
    missionIconId,
    missionType,
    submitting,
    missionNameValue,
    savingAmountValue,
    missionRuleValue,
  ]);

  const data = useMemo(() => {
    if (!familyDetails) {
      return [{...currentKid, isSelected: true}];
    }

    return [
      {...currentKid, isSelected: true},
      ...familyDetails
        .filter(
          (item) =>
            item.consumerId !== currentKid?.consumerId &&
            item.status === 'ACTIVE'
        )
        .map((item) => ({
          ...item,
          isSelected: familyMembersValue.includes(item.consumerId),
        })),
    ];
  }, [currentKid, familyMembersValue, familyDetails]);

  const onSelectKid = useCallback(
    async (value: FamilyMemberType) => {
      if (
        (familyMembersMissionsCount.memberMissionCounts[value.consumerId] ||
          0) >= familyMembersMissionsCount.maxActiveMissionsCount
      ) {
        if (missionType?.toUpperCase() === 'SAVING') {
          dispatch(SetToast(t('FamilyWalletKidID.ErrorMsg3'), 'danger'));
        } else {
          dispatch(
            SetToast(
              t('OtherMMission.ErrorMsg', {
                Value: familyMembersMissionsCount.maxActiveMissionsCount,
              }),
              'danger'
            )
          );
        }

        return;
      }

      if (familyMembersValue.includes(value.consumerId)) {
        setFamilyMembersValue(
          familyMembersValue.filter((i) => i !== value.consumerId)
        );
      } else {
        setFamilyMembersValue([...familyMembersValue, value.consumerId]);
      }
    },
    [familyMembersValue, missionType, familyMembersMissionsCount, dispatch]
  );

  const renderItem = useCallback(
    ({
      item,
      index,
    }: {
      item: FamilyMemberType & {isSelected: boolean};
      index: number;
    }) => {
      const isCurrentKid = item.consumerId === currentKid?.consumerId;

      return (
        <>
          <FamilyListItem
            {...getTestId(
              'FamilyListItem.957445cb-4148-4f65-ab4e-c066bb84aa5b'
            )}
            index={index}
            item={item}
            isDisabled={isCurrentKid}
            isSelected={item?.isSelected}
            onSelect={onSelectKid}
          />
          {data.length === 1 ? (
            <View
              {...getTestId('View.c3df0e5d-c461-4f3c-971c-2336edcbb3e9')}
              style={[styles.line, styles.lineSeparatorStyle]}
            />
          ) : null}
        </>
      );
    },
    [data.length, currentKid?.consumerId, onSelectKid]
  );

  const onApplyToOtherMembers = (value: boolean) => {
    if (!value && currentKid) {
      setFamilyMembersValue([currentKid?.consumerId]);
    }
    setApplyToOtherMembers(value);
  };

  const openModal = () => modalRef.current?.open();
  const closeModal = () => modalRef.current?.close();

  const onSelectImage = (id: string) => {
    setMissionIconIdValue(id);
    closeModal();
  };

  const leftButtonAction = () => setActiveStep((step) => step - 1);
  const rightButtonAction = () => navigation.dispatch(StackActions.pop(1));

  const onFocusOut = (value: string) => {
    if (!missionType) {
      return;
    }
    const validate = validateAmount(value, missionType, false);
    setIsValidSavingAmount(validate);
  };

  const onSubmit = async () => {
    if (!currentKid) {
      return;
    }

    if (
      !familyMission &&
      (familyMembersMissionsCount.memberMissionCounts[currentKid.consumerId] ||
        0) >= familyMembersMissionsCount.maxActiveMissionsCount
    ) {
      if (missionType?.toUpperCase() === 'SAVING') {
        dispatch(SetToast(t('FW.SavingMiss.ErrorMsg1'), 'danger'));
      } else {
        dispatch(
          SetToast(
            t('NewMissiErr.ErrorMsg', {
              Value: familyMembersMissionsCount.maxActiveMissionsCount,
            }),
            'danger'
          )
        );
      }
      return;
    }

    onSubmitMissionDetails(
      missionNameValue,
      missionRuleValue,
      missionIconIdValue,
      familyMembersValue,
      savingAmountValue
    );
  };

  const familyMissionType = missionTypes.find(
    ({key}) => key.toUpperCase() === missionType?.toUpperCase()
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.06b24527-bcc9-4bd2-a572-d1557e3cddf7')}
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

      <ScrollView
        {...getTestId('ScrollView.2aa83b6b-c87a-4d35-b105-0c79f77940c7')}
        contentContainerStyle={styles.contentContainerStyle}>
        <View
          {...getTestId('View.186c6363-38bd-4f70-b8da-2d69f2f15495')}
          style={styles.mainContainer}>
          <View
            {...getTestId('View.639a091f-184a-4a6b-827b-3bcc38b14508')}
            style={styles.center}>
            <Image
              {...getTestId('Image.2a1061e8-40cf-4fdf-9a98-7f4b58b618c6')}
              source={{uri: image}}
              style={styles.img}
            />
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.32a116a4-bf9b-4015-a5fc-5fc2112e7aa7'
              )}
              style={styles.editContainer}
              onPress={openModal}>
              <IconsV2
                {...getTestId('IconsV2.9c7322af-8b37-40ca-aced-3695a733c367')}
                name="EditV2"
                width={16}
                height={16}
              />
            </TouchableOpacity>
          </View>
          <PageSpace
            {...getTestId('PageSpace.c35e55ae-1483-46a8-9cf1-476efedfdf8c')}
          />
          <Text
            {...getTestId('Text.f2f03cd3-c70a-4fc4-b35d-69d975ea422d')}
            size="18"
            align="center">
            {familyMissionType?.label ? t(familyMissionType?.label) : ''}
          </Text>

          <PageSpace
            {...getTestId('PageSpace.91fe37f7-ed53-4655-a961-859832f099ed')}
            size={30}
          />

          <View {...getTestId('View.1696cd3d-20e9-48c6-9ff2-8772bebe9c0b')}>
            <Text
              {...getTestId('Text.05c8c496-1392-4d32-acf1-7aabe2cec64f')}
              size="24">
              {t('FW.NewMission.Title')}
            </Text>
            <PageSpace
              {...getTestId('PageSpace.f83212a1-70a9-424d-a3c6-07c1045c1447')}
            />
            <TextInputField
              {...getTestId(
                'TextInputField.a66295b6-82a1-4f0d-834a-c76273b4f625'
              )}
              name="missionNameValue"
              maxLength={20}
              value={missionNameValue}
              label={t('FW.NewMission.PlaceHolder1')}
              disabled={submitting}
              onChange={setMissionNameValue}
            />

            <PageSpace
              {...getTestId('PageSpace.dff93f01-b95f-4da6-8c7c-859068f4e07e')}
              size={6}
            />

            {missionType?.toUpperCase() === 'SAVING' ? (
              <TextInputField
                {...getTestId(
                  'TextInputField.fa1bef31-698d-4305-a77e-3bc6855c360c'
                )}
                name="savingAmountValue"
                keyboardType="numeric"
                placeholder={`0.00 ${t('general.sar')}`}
                labelAsPlaceHolder={!savingAmountValue.length}
                value={savingAmountValue}
                type="amount"
                label={t('FW.SavingMiss.Label')}
                hideCurrency={!savingAmountValue.length}
                onChange={onChangeSavingAmount}
                fieldFormatter={Util.Functions.HandleChangingAmount}
                inputFlex={0}
                inputTextFieldStyle={styles.inputTextFieldStyle}
                onFocusOut={onFocusOut}
                validationMessage={
                  isValidSavingAmount
                    ? undefined
                    : t('FW.SavingMiss.ErrorMsg') || ''
                }
              />
            ) : (
              <View
                {...getTestId('View.657af242-9a1e-497f-b5a2-a558ba68dcc6')}
                style={styles.missionRuleContainer}>
                <TextInputField
                  {...getTestId(
                    'TextInputField.771ff9f5-9294-4d0a-bd51-ba1ca06988dc'
                  )}
                  name="FW.NewMission.PlaceHolder2"
                  maxLength={80}
                  value={missionRuleValue}
                  label={t('FW.NewMission.PlaceHolder2')}
                  disabled={submitting}
                  style={styles.multiLineInput}
                  onChange={setMissionRuleValue}
                  multiline
                />
                <Text
                  {...getTestId('Text.5b9c0f16-97fb-4678-a360-d87e4cda28b2')}
                  size="12"
                  color={AppStylesV2.content_paragraph}
                  style={
                    styles.numOfLines
                  }>{`${missionRuleValue.length}/80`}</Text>
              </View>
            )}

            <PageSpace
              {...getTestId('PageSpace.24bd1ab1-8898-4a81-a687-16516bb1b2e9')}
            />

            {!!familyMission || data.length === 1 ? null : (
              <View
                {...getTestId('View.6e9be396-272a-4d88-b140-ed2e460baad7')}
                style={styles.otherMembersContainer}>
                <Switcher
                  {...getTestId(
                    'Switcher.95e635e8-633a-4fc3-902f-a96d529d4972'
                  )}
                  name={'ApplyToOtherMembers.Toggle'}
                  enableValue={true}
                  value={applyToOtherMembers}
                  upperFunction={onApplyToOtherMembers}
                />
                <Text
                  {...getTestId('Text.91f7683f-e453-4799-ae12-2cca057ed982')}
                  size="14"
                  color={AppStylesV2.content_paragraph}
                  style={styles.otherMembersText}>
                  {t('ApplyToOtherMembers.Toggle')}
                </Text>
              </View>
            )}

            {applyToOtherMembers ? (
              <ListView
                {...getTestId('ListView.67fe32d4-f706-4509-8727-3c3dc2c39f7a')}
                isScrollEnabled={false}
                onLoadMore={() => Promise.resolve()}
                listStyle={styles.listStyle}
                renderComponent={renderItem}
                renderHeader={renderHeader}
                disableInlineRender
                data={data}
                keyExtractor={keyExtractor}
                lineSeparatorStyle={styles.lineSeparatorStyle}
              />
            ) : null}
          </View>

          <PageSpace
            {...getTestId('PageSpace.eb9c90ac-cb4d-4200-9ac5-c6a0c6152d53')}
            size={40}
          />
        </View>
      </ScrollView>
      <View
        {...getTestId('View.edcb7019-c3de-4986-a9cf-4a510060cfe2')}
        style={styles.bottomContainer}>
        <Button
          label={t('General.Next')}
          loading={submitting || getMissionLoading}
          disabled={disabled || getMissionLoading}
          action={onSubmit}
        />
      </View>
      <PresetImagesModal
        {...getTestId('PresetImagesModal.810e33df-2dc5-4398-bf26-f2176f6e0d1a')}
        ref={modalRef}
        leftButtonAction={leftButtonAction}
        rightButtonAction={rightButtonAction}
        missionIconId={missionIconIdValue}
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
    rowSpaceBetween: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    contentContainerStyle: {
      minHeight: height * 0.9,
      paddingBottom: 36,
    },
    img: {borderRadius: 16, width: 88, height: 88},
    inputTextFieldStyle: {
      marginLeft: I18nManager.isRTL ? 4 : 0,
      marginRight: I18nManager.isRTL ? 0 : 4,
      marginTop: 16,
    },
    multiLineInput: {height: '100%', justifyContent: 'flex-start'},
    editContainer: {
      borderRadius: 32,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 4,
      borderColor: AppStylesV2.border_default,
      position: 'absolute',
      bottom: 0,
      right: 0,
      zIndex: 5,
      backgroundColor: AppStylesV2.primary,
    },
    lineSeparatorStyle: {
      width: widthPercentageToDP(65),
      alignSelf: 'flex-end',
    },
    line: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.8,
    },
    listStyle: {backgroundColor: AppStylesV2.background_default},
    otherMembersText: {marginTop: 10},
    otherMembersContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 10,
    },
    missionRuleContainer: {height: 150},
    numOfLines: {
      position: 'absolute',
      bottom: 10,
      right: 10,
      zIndex: 2,
    },
    center: {alignItems: 'center', alignSelf: 'center'},
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    datePicker: {
      width: '100%',
      paddingVertical: AppStylesV2.page_padding,
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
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
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    description: {paddingVertical: AppStylesV2.page_padding},
    inputStyle: {paddingVertical: AppStylesV2.page_padding},
    bottomContainer: {
      position: 'absolute',
      bottom: 36,
      alignSelf: 'center',
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      zIndex: 10,
    },
  });
