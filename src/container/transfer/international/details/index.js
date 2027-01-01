import getTestId from 'urpay/utils/getTestId';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import { Util } from 'urpay/utils';
import Text from '../../../../components/TextV2';
import { ActivityIndicator } from '../../../../components/ActivityIndicator';
import API from '../../../../api';
import { AppHeader } from '../../../../components/AppHeaderV2';
import IconV2 from '../../../../components/IconsV2';
import PageContainer from '../../../../components/PageContainer';
import { PageSpace } from 'urpay/components';
import { EntitlementWrapper } from '../../../../components/entitlementWrapper';
import { PrivateRoutes as PRV_Routes } from '../../../../routes/RoutesList';
import styles from '../../../sendMoney/sendMoney.style';
import { Avatar } from '../../../../components/Avatar';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import { Loader } from '../../../../components/Loader';
import Images from 'src/components/images';
import {
  filterMtoList,
  useCheckMissingDetails,
} from 'src/container/transfer/international/transfer/hooks';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { getBankIdFromBeneficiaryDetails } from 'src/container/transfer/international/transfer/utils';
import Button from 'src/components/ButtonV2';
import SanctionCheckFailed from '../../component/SanctionCheckFailed';
import NationalAddressModal from 'src/container/transfer/international/nationalAddress/NationalAddressModal';
import { getUserIsAddressFilled } from 'urpay/redux/redux.selectors';

const InternationalBeneficiaryDetails = (props) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [beneficiaryDetails, setBeneficiaryDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const sanctionCheckFailedRef = useRef();
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const getSupportedMTOs = async (details) => {
    try {
      const response = await API.API_Calls.Beneficiaries.getSupportedMTOs({
        countryCode: details.countryCode,
        currency: details.receiverCurrency,
        deliveryOption:
          details.deliveryOption || details.hostToHost?.deliveryOption,
        journeyType: Util.Constants.TRANSFER_JOURNEY.ADD_BENEFICIARY,
        bankCode: getBankIdFromBeneficiaryDetails(details),
      });
      if (response.withError === true) {
        //setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setBeneficiaryDetails({
        ...details,
        mtoResponse: response.body,
        supportedMTOs: response.body.mtos,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const getBeneficiaryDetails = useCallback(
    async (beneficiaryId, updatedBeneficiary) => {
      try {
        const response =
          await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
            beneficiaryId: beneficiaryId,
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setBeneficiaryDetails({
          ...response.body,
          updatedBeneficiary: updatedBeneficiary === true,
        });
        await getSupportedMTOs(response.body);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    []
  );

  const transferNowClick = useCallback(async () => {
    setLoading(true);
    const benSanctionedStatus =
      await API.API_Calls.Beneficiaries.getBenSanctionedStatus({
        beneficiaryId: beneficiaryDetails?.beneficiaryId,
      });
    setLoading(false);
    if (benSanctionedStatus.body.isSanction === true) {
      sanctionCheckFailedRef.current.open();
      return;
    }

    navigation.navigate(PRV_Routes.REMITTANCE.INTERNATIONAL_TRANSFER, {
      beneficiaryId: beneficiaryDetails?.beneficiaryId,
      refreshBeneficiaries: getBeneficiaryDetails,
      isSanctioned: benSanctionedStatus.body.isSanction,
      sanctionToken: benSanctionedStatus.body.sanctionToken,
    });
  }, [
    getBeneficiaryDetails,
    navigation,
    beneficiaryDetails?.beneficiaryId,
    isAddressFilled,
  ]);

  const navigateToEdit = () => {
    navigation.navigate(PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY, {
      beneficiaryDetails: beneficiaryDetails,
      onSuccess: getBeneficiaryDetails,
    });
  };

  React.useEffect(() => {
    if (!beneficiaryDetails?.updatedBeneficiary) {
      getBeneficiaryDetails(props.route?.params?.beneficiaryId).then();
    }
    dispatch(SetIsTabsShowing(false));
  }, []);

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.7bc4277b-d57c-4de1-85e8-0c273e948442')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.Manage.Title')}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.169935ea-d8ab-4029-ae07-b8c7ce57d75a')}
          bgColor={AppStylesV2.background_default}
          withScroll={true}
        >
          <View
            {...getTestId('View.e3c9f4de-10f6-4e24-86bd-5ea1348367f5')}
            style={{
              flex: 1,
              borderRadius: 10,
              marginBottom: 16,
              marginTop: 8,
            }}
          >
            {loading ? (
              <View
                {...getTestId('View.a719331c-8737-46bd-970a-00a8309640c0')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.703e9b41-e427-4f7c-9731-6a8614d6f29d'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <>
                <View
                  {...getTestId('View.d95720df-7a3c-45d8-b33c-5713227ed996')}
                  style={{
                    alignItems: 'center',
                  }}
                >
                  <Avatar
                    type={'text'}
                    name={beneficiaryDetails.accountHolderName}
                    size={88}
                    bgColor={Util.Functions.GetNameBgColor(
                      beneficiaryDetails.accountHolderName
                    )}
                    secondaryIcon={{
                      type: 'flag',
                      name: beneficiaryDetails.countryCode,
                      borderColor: AppStylesV2.border_default,
                      width: 24,
                      height: 24,
                    }}
                  />
                  <Text
                    {...getTestId('Text.d3aef3d6-82f4-4b7b-95e7-96093b341190')}
                    style={{ marginTop: 24 }}
                    weight={'regular'}
                    size={24}
                    color={AppStylesV2.content_heading}
                  >
                    {beneficiaryDetails.accountHolderName?.trim()}
                  </Text>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.882384a9-989b-4437-aa2f-e0c1b714c33a'
                    )}
                  />
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.4400796c-23b7-4288-948f-953b1a352011'
                    )}
                    onPress={navigateToEdit}
                  >
                    <View
                      {...getTestId(
                        'View.5c0e838f-299f-438a-9044-1e8ebaf664d7'
                      )}
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <IconV2
                        {...getTestId(
                          'IconV2.3fd975ad-a38c-4c89-b42f-581160622680'
                        )}
                        name={'dashboard#SettingIcon'}
                        height={18}
                        width={18}
                        fill={AppStylesV2.primary}
                        style={{ marginRight: 5 }}
                      />
                      <Text
                        {...getTestId(
                          'Text.40b3de77-b611-4276-bba0-2da9cc8d57d6'
                        )}
                        weight={'light'}
                        size={14}
                        color={AppStylesV2.primary}
                      >
                        {t('ManageBeneficiary.Button')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View
                  {...getTestId('View.4557673f-6c75-446f-8689-93a295b7e082')}
                  style={{ flex: 1, marginTop: 30, marginHorizontal: 5 }}
                >
                  <Text
                    {...getTestId('Text.be16b543-bd85-40a5-b06d-40a2682b2848')}
                    color={AppStylesV2.content_heading}
                    size={24}
                  >
                    {t('IntTransfer.Manage.Section')}
                  </Text>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.dd745fdd-dc06-45d3-9363-27ae19cebb07'
                    )}
                  />
                  {filterMtoList(
                    beneficiaryDetails.supportedMTOs,
                    beneficiaryDetails
                  )?.map((MTO, index) => {
                    return (
                      <EntitlementWrapper
                        {...getTestId(
                          'EntitlementWrapper.f2ef99fd-4cfc-4520-936e-2ab5347cde19'
                        )}
                        pageKey={`${
                          Util.Constants.ITEM_ENTITLEMENTS[MTO.toUpperCase()]
                        }`}
                        action={'hide'}
                      >
                        <TransferOption
                          index={index}
                          {...getTestId(
                            'TransferOption.f32a1e45-ce7d-4a99-9ece-4ba69af9a79c.' +
                              index
                          )}
                          option={MTO}
                          beneficiaryDetails={beneficiaryDetails}
                          isLastOption={
                            beneficiaryDetails.supportedMTOs?.length ===
                            index + 1
                          }
                          getBeneficiaryDetails={getBeneficiaryDetails}
                        />
                      </EntitlementWrapper>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        </PageContainer>
        <Button
          label={t('TransferNow.Button')}
          action={transferNowClick}
          containerStyle={{ marginHorizontal: 20 }}
        />
      </SafeAreaView>
      <SanctionCheckFailed ref={sanctionCheckFailedRef} />
    </>
  );
};

const TransferOption = (props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);

  const getLabel = () => {
    if (props.option === 'MoneyGram') return t('IntTransfer.Manage.Label1');
    else if (props.option === 'H2H') return t('IntTransfer.Manage.Label2');
    else if (props.option === 'Transfast') return t('beneficiaries.Transfast');
    else if (props.option === Util.Constants.TRANSFER_OPTIONS.WU)
      return t('beneficiaries.westernUnion');
    else if (props.option === Util.Constants.TRANSFER_OPTIONS.RIA) {
      return t('beneficiaries.ria');
    }
  };
  const getIconPath = () => {
    if (props.option === 'MoneyGram') return 'MoneyGram';
    else if (props.option === 'H2H') return 'H2H';
    else if (props.option === 'Transfast') return 'transfast';
    else if (props.option === Util.Constants.TRANSFER_OPTIONS.WU) return 'WU';
    else if (props.option === Util.Constants.TRANSFER_OPTIONS.RIA) {
      return 'ria';
    }
  };

  const checkDetails = useCheckMissingDetails();
  const dispatch = useDispatch();
  const navigateToDetails = async () => {
    setLoading(true);
    try {
      const beneficiaryDetails = props.beneficiaryDetails;
      if (
        await checkDetails(
          beneficiaryDetails,
          props.option,
          props.getBeneficiaryDetails
        )
      ) {
        switch (props.option) {
          case Util.Constants.TRANSFER_OPTIONS.MONEYGRAM:
            navigation.navigate(
              PRV_Routes.REMITTANCE.MONEYGRAM_BENEFICIARY_DETAILS,
              {
                beneficiaryDetails: beneficiaryDetails,
              }
            );
            break;
          case Util.Constants.TRANSFER_OPTIONS.H2H:
            navigation.navigate(PRV_Routes.REMITTANCE.H2H_BENEFICIARY_DETAILS, {
              beneficiaryDetails: beneficiaryDetails,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
            navigation.navigate(
              PRV_Routes.REMITTANCE.TRANSFAST_BENEFICIARY_DETAILS_VIEW_FORM,
              {
                beneficiaryDetails: beneficiaryDetails,
              }
            );
            break;
          case Util.Constants.TRANSFER_OPTIONS.WU:
            navigation.navigate(PRV_Routes.REMITTANCE.WU_BENEFICIARY_DETAILS, {
              beneficiaryDetails: props.beneficiaryDetails,
            });
            break;
          case Util.Constants.TRANSFER_OPTIONS.RIA:
            navigation.navigate(PRV_Routes.REMITTANCE.RIA_BENEFICIARY_DETAILS, {
              beneficiaryDetails: props.beneficiaryDetails,
            });
            break;
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.0dca4d36-be34-4eea-83d5-884974d993f7.' + props.index
        )}
        onPress={navigateToDetails}
        style={style.detailsOptionContainer}
      >
        <View
          {...getTestId(
            'View.357ab34f-e036-40ef-b210-a15cbc88cf60.' + props.index
          )}
          style={style.detailsOptionlabel}
        >
          <Images
            {...getTestId(
              'Images.e44a7a0c-ded1-476a-9113-9e2c22aa024c.' + props.index
            )}
            name={getIconPath()}
            style={[{ width: 42, height: 42 }, style.leftIcon]}
          />
          <PageSpace
            {...getTestId(
              'PageSpace.ff2bbc6a-bb74-471c-8650-26583c02e266.' + props.index
            )}
            isHorizontal={true}
            size={8}
          />
          <Text
            {...getTestId(
              'Text.48e0d8d9-232a-4353-a7d5-c580bb7a711b.' + props.index
            )}
            size={14}
          >
            {getLabel()}
          </Text>
        </View>
        <IconV2
          {...getTestId(
            'IconV2.2cdd7501-b710-4ac6-adee-e94eef39de2f.' + props.index
          )}
          name={'ArrowRight'}
          height={14}
          width={14}
          color={AppStylesV2.content_heading}
          fill={AppStylesV2.primary}
          style={style.rightArrow}
        />
      </TouchableOpacity>
      {!props.isLastOption && (
        <View
          {...getTestId(
            'View.a442f8b5-de81-4cf4-afd2-1a298e01c7ff.' + props.index
          )}
          style={{
            marginVertical: 10,
            borderBottomColor: AppStylesV2.border_default,
            borderBottomWidth: 0.8,
          }}
        />
      )}
      <Loader
        {...getTestId(
          'Loader.1ca1c9a7-0e31-4671-a0dc-cc9df19d6372.' + props.index
        )}
        visible={loading}
      />
    </>
  );
};

export default InternationalBeneficiaryDetails;
