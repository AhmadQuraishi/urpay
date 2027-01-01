// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {FlatList, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Text from '../../../../components/TextV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import Icon from '../../../../components/IconsV2';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import {EntitlementWrapper} from '../../../../components/entitlementWrapper';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import Card from '../../../../components/CardV2';
import Switcher from '../../../../components/InputFieldsV2/Switcher';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../../../../components/ButtonV2';
import Images from 'src/components/images';
import {MTOMainCompetitiveDetails} from '../../component/mtoMainCompetitiveDetails';
import {MTOCompetitiveDetailsSlider} from '../../component/MTOCompetitiveDetailsSlider';
import {usePriceEstimate} from 'src/container/transfer/international/transfer/hooks/priceEstimator';
import {useTheme} from 'src/Theme/useTheme';
import RewardFlash from 'src/container/transfer/component/RewardFlash';

export const TransferOptions = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [transferOptions, setTransferOptions] = React.useState([]);
  const [includeFees, setIncludeFees] = React.useState(
    multiStepContext.state.fromSAR
  );
  const [selectedMTO, setSelectedMTO] = React.useState({
    MTOName: '',
    MTOFees: 0,
    exchangeRate: 1,
    sarAmount: 0.0,
    foreignAmountIncludeFees: 0.0,
    foreignAmount: 0.0,
    sarAmountIncludeFees: 0.0,
  });

  const isIncludeXVatEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.TRANSFER_SHOW_TOGGLE_FEE_VAT
  )?.entitled;

  React.useEffect(() => {
    (async function () {
      try {
        const response = await API.API_Calls.Beneficiaries.getSupportedMTOs({
          countryCode: multiStepContext.state.country?.countryCode,
          currency: multiStepContext.state.currency?.currencyIso3Code,
          deliveryOption: multiStepContext.state.deliveryOption,
          journeyType: Util.Constants.TRANSFER_JOURNEY.TRANSFER,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        const mtos = Util.Functions.mapMTOMetadata(
          response.body.mtos || [],
          response.body.mtosMetadata || []
        );
        setTransferOptions(mtos || []);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    })();
  }, []);

  const getPriceEstimateDetails = async () => {
    multiStepContext.setValues({
      includeFees: includeFees,
      selectedMTO: selectedMTO,
      activeStep: 5,
      estimateData: [
        {
          label: t('IntTransfer.ProviderDet.Label1'),
          value: _.find(multiStepContext.state.countriesList, {
            value: multiStepContext.state.country?.countryCode,
          })?.label,
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('IntTransfer.ProviderDet.Label3'),
          value: Util.Functions.MoneyFormat(
            multiStepContext.state.fromSAR
              ? includeFees
                ? selectedMTO.foreignAmount
                : selectedMTO.foreignAmountIncludeFees
              : includeFees
                ? selectedMTO.foreignAmountIncludeFees
                : selectedMTO.foreignAmount
          ),
          currency: selectedMTO.foreignCurrency + ' ',
          type: 'amount',
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('IntTransfer.ProviderDet.Label2'),
          value: Util.Functions.MoneyFormat(
            multiStepContext.state.fromSAR
              ? includeFees
                ? selectedMTO.sarAmountIncludeFees
                : selectedMTO.sarAmountIncludeFees -
                  (selectedMTO.sarAmount - selectedMTO.sarAmountIncludeFees)
              : includeFees
                ? selectedMTO.sarAmountIncludeFees -
                  (selectedMTO.sarAmount - selectedMTO.sarAmountIncludeFees)
                : selectedMTO.sarAmountIncludeFees
          ),
          currency: t('general.sar'),
          type: 'amount',
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('beneficiaries.internationalCreation.deliveryOption'),
          value: t(`beneficiaries.${multiStepContext.state?.deliveryOption}`),
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('IntTransfer.ProviderDet.Label4'),
          value:
            '1 ' +
            t('general.sar') +
            ' = ' +
            selectedMTO.exchangeRate +
            ' ' +
            selectedMTO.foreignCurrency,
          // currency: selectedMTO.foreignCurrency,
          // type: 'amount',
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('beneficiaries.vat'),
          value: Util.Functions.MoneyFormat(selectedMTO.MTOVat),
          currency: t('general.sar'),
          type: 'amount',
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('beneficiaries.transferFees'),
          value: Util.Functions.MoneyFormat(selectedMTO.MTOFees),
          currency: t('general.sar'),
          type: 'amount',
        },
        {
          label: 'line',
          value: '',
        },
        {
          label: t('IntTransfer.TransferOptions.Label1'),
          value: Util.Functions.MoneyFormat(
            multiStepContext.state.fromSAR
              ? includeFees
                ? selectedMTO.sarAmount
                : selectedMTO.sarAmountIncludeFees
              : includeFees
                ? selectedMTO.sarAmountIncludeFees
                : selectedMTO.sarAmount
          ),
          currency: t('general.sar'),
          type: 'amount',
        },
      ],
    });
  };

  const prevStep = () => {
    multiStepContext.setValues({
      activeStep: 3,
    });
  };

  return (
    <View
      {...getTestId('View.bacc752f-8bd0-49ba-b99c-54655439045d')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <LinearGradient
        {...getTestId('LinearGradient.09859ddf-35b2-41fc-b2d8-62bd0be2810f')}
        colors={AppStylesV2.gradiant_color_1}
        style={{
          borderBottomLeftRadius: AppStylesV2.border_radius,
          borderBottomRightRadius: AppStylesV2.border_radius,
          height: 'auto',
        }}>
        <AppHeader
          type="ACTION"
          statusBarStyle={'light-content'}
          headerText={t('IntTransfer.Providers.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: prevStep,
            fill: AppStylesV2.content_inverted,
          }}
          rightIcon={[
            {
              icon: 'Cancel',
              action: navigation.goBack,
              fill: AppStylesV2.content_inverted,
            },
          ]}
        />
        {/* Price Section */}
        <View
          {...getTestId('View.9022790f-855b-48c0-83d1-be8b0427d472')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 32,
            marginBottom: 16,
          }}>
          <Text
            {...getTestId('Text.df496920-bff6-4541-a9f3-d327ba889410')}
            size={12}
            color={AppStylesV2.content_inverted}>
            {multiStepContext?.state?.fromSAR
              ? t('Confirmation.Title')
              : t('IntTransfer.ReceivedAmount')}
          </Text>
          <Text
            {...getTestId('Text.ad2d6759-133a-44d4-a2db-6a6a4d849c3d')}
            size={42}
            style={{marginTop: 8}}
            color={AppStylesV2.content_inverted}>
            {Util.Functions.MoneyFormat(
              selectedMTO.MTOName !== ''
                ? multiStepContext.state.fromSAR
                  ? includeFees
                    ? selectedMTO.sarAmount
                    : selectedMTO.sarAmountIncludeFees
                  : includeFees
                    ? selectedMTO.foreignAmountIncludeFees
                    : selectedMTO.foreignAmount
                : multiStepContext.state.amount
            )}{' '}
            {multiStepContext.state.fromSAR
              ? t('general.sar')
              : multiStepContext.state.currency.currencyIso3Code}
          </Text>
        </View>

        {isIncludeXVatEntitled && (
          <>
            <View
              {...getTestId('View.a951e0be-7a66-419d-ab48-8ccea47a9be1')}
              style={{
                width: '90%',
                marginHorizontal: 16,
                borderBottomWidth: 1,
                borderBottomColor: AppStylesV2.border_default,
                alignSelf: 'center',
                marginTop: 0,
                marginBottom: 16,
              }}
            />
            <View
              {...getTestId('View.9134304e-955f-4d7e-82bd-df7353ffa2e8')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 24,
              }}>
              <Switcher
                {...getTestId('Switcher.04d3ce1f-c500-4dd4-8e71-86480dc06f82')}
                initialValue={includeFees}
                upperFunction={() => {
                  if (
                    selectedMTO.sarAmount <= 0 ||
                    selectedMTO.foreignAmountIncludeFees <= 0
                  ) {
                    setSelectedMTO({
                      MTOName: '',
                      MTOFees: 0,
                      exchangeRate: 1,
                      sarAmount: 0.0,
                      foreignAmountIncludeFees: 0.0,
                      foreignAmount: 0.0,
                      sarAmountIncludeFees: 0.0,
                    });
                  }
                  setIncludeFees(!includeFees);
                }}
                bgColor={AppStylesV2.button_primary}
              />
              <Text
                {...getTestId('Text.e3f35ba5-7800-412c-9cf3-85e49bfda195')}
                color={AppStylesV2.content_inverted}
                size={14}
                style={{marginLeft: 5, paddingTop: 9}}>
                {' '}
                {multiStepContext?.state?.fromSAR
                  ? t('W2WProviders2.Toggle')
                  : t('W2WProviders.Toggle')}{' '}
              </Text>
            </View>
          </>
        )}
      </LinearGradient>
      <Text
        {...getTestId('Text.9542c38c-96a0-4796-9884-1272d1ae346b')}
        color={AppStylesV2.content_heading}
        size={24}
        style={{
          marginHorizontal: 16,
          marginTop: 32,
          marginBottom: 24,
          alignSelf: 'flex-start',
        }}>
        {t('IntTransfer.W2WProviders.Section')}
      </Text>
      <FlatList
        {...getTestId('FlatList.91e38c96-28ac-4126-9c5b-c0b6b4593ef3')}
        data={transferOptions}
        style={{flex: 1}}
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 50}}
        ListEmptyComponent={() => (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.3bd558c8-02ff-41f9-9c48-9c99392f139f'
            )}
          />
        )}
        ItemSeparatorComponent={() => (
          <PageSpace
            {...getTestId('PageSpace.ceffbaf2-ecc8-494b-b963-f77c5438d4fd')}
          />
        )}
        renderItem={({item}) => (
          <EntitlementWrapper
            {...getTestId(
              'EntitlementWrapper.a901fd2c-ff0a-4613-a3fa-43eaa54b4390'
            )}
            pageKey={`${Util.Constants.ITEM_ENTITLEMENTS[item?.mto?.toUpperCase()]}`}
            action={'hide'}>
            <TransferOption
              {...getTestId(
                'TransferOption.cd0b6fff-6abd-40df-beff-e72fdf90636e'
              )}
              option={item}
              isSelected={selectedMTO.MTOName === item.mto}
              setSelectedMTO={setSelectedMTO}
              includeFees={includeFees}
            />
          </EntitlementWrapper>
        )}
      />
      <Button
        label={t('beneficiaries.next')}
        action={getPriceEstimateDetails}
        disabled={selectedMTO.MTOName === ''}
        containerStyle={{
          marginTop: 'auto',
          marginBottom: 30,
          width: '90%',
          alignSelf: 'center',
          opacity: 1,
        }}
      />
    </View>
  );
};

type TransferOptionPropsType = {
  option: string,
  isSelected: string,
  setSelectedMTO: () => {},
};
const TransferOption = (props: TransferOptionPropsType) => {
  const {AppStylesV2} = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();

  const {loading, failed, transferDetails, reFresh, icon, iconSlider} =
    usePriceEstimate(
      {
        ...multiStepContext.state,
        country: multiStepContext.state.country.countryCode,
        currency: multiStepContext.state.currency.currencyIso3Code,
      },
      props.option.mto
    );
  const dispatch = useDispatch();
  const mtoDetailsModalRef = React.useRef();
  const [mtosOffers, setMTOsOffers] = React.useState(null);
  const [isOffersLoading, setIsOffersLoading] = React.useState(false);

  React.useEffect(() => {
    getMTOsOffers();
  }, []);

  const getMTOsOffers = async () => {
    try {
      setIsOffersLoading(true);
      const response = await API.API_Calls.Beneficiaries.getMTOsOffers({
        countryCode: multiStepContext.state?.country.countryCode,
        currency: multiStepContext.state?.currency?.currencyIso3Code,
        deliveryOption: multiStepContext.state?.deliveryOption,
      });
      if (response.withError === true) {
        setIsOffersLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      setMTOsOffers(response.body.mtoOffers || null);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setIsOffersLoading(false);
  };

  const setSelectedMTO = () => {
    props.setSelectedMTO({
      MTOName: props.option.mto,
      MTOFees: transferDetails.fees,
      MTOVat: transferDetails.vat,
      exchangeRate: transferDetails.exchangeRate,
      sarAmount: transferDetails.sarAmount,
      sarAmountIncludeFees: transferDetails.sarAmountIncludeFees,
      foreignAmount: transferDetails.foreignAmount,
      foreignAmountIncludeFees: transferDetails.foreignAmountIncludeFees,
      foreignCurrency: transferDetails.foreignCurrency,
    });
  };

  const isDisabled = multiStepContext.state.fromSAR
    ? props.includeFees
      ? transferDetails.foreignAmount < 0
      : transferDetails.foreignAmountIncludeFees < 0
    : props.includeFees &&
      (transferDetails.foreignAmountIncludeFees < 0 ||
        transferDetails.foreignAmount < 0);

  function getHintMessage() {
    /*if (failed) return t('beneficiaries.messages.serviceUnavailable');
    else*/
    if (
      transferDetails.sarAmount < 0 ||
      transferDetails.foreignAmountIncludeFees < 0 ||
      isDisabled
    ) {
      return t('IntTransfer.Toggle.Hint');
    } else if (transferDetails.moreInfoNeeded) {
      return t('beneficiaries.messages.fillInfo');
    }
  }

  const openMTODetailsModal = () => {
    mtoDetailsModalRef?.current?.open();
  };

  let [integerPart, fractionalPart] = Util.Functions.MoneyFormat(
    multiStepContext.state.fromSAR
      ? props.includeFees
        ? transferDetails.foreignAmount
        : transferDetails.foreignAmountIncludeFees
      : props.includeFees
        ? transferDetails.sarAmountIncludeFees
        : transferDetails.sarAmount
  ).split('.');

  return (
    <View {...getTestId('View.24c7e237-771a-44e8-9852-8342dbdcd796')}>
      {loading ? (
        <View
          {...getTestId('View.ef2d74d0-7e75-4d02-b247-d86e82d4883b')}
          style={{paddingVertical: 20}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.eb5c268a-4881-4016-a1f0-5df83df78d6d'
            )}
          />
        </View>
      ) : (
        <Card
          backgroundColor={AppStylesV2.background_light}
          onPress={setSelectedMTO}
          isSelected={props.isSelected}
          disabled={failed || isDisabled}>
          <View
            {...getTestId('View.a1e696fe-d114-4d6b-80db-6c1d3bd07249')}
            style={{
              flexDirection: 'row',
              width: '100%',
              opacity:
                // to not double the opacity
                !failed && isDisabled ? 0.2 : 1,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: failed ? 'space-between' : 'flex-start',
              }}>
              <View
                {...getTestId('View.7e9e0944-c861-43e2-b48a-c17ed8346a65')}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Images
                  {...getTestId('Images.fff0ae4c-330a-4d06-abaf-ff0924e0a51e')}
                  name={icon}
                  style={{width: 40, height: 40, opacity: failed ? 0.5 : 1}}
                />
              </View>
              {failed ? (
                <>
                  <View
                    {...getTestId('View.f509e17d-6ae5-4f13-b8bc-4fb8d601cd84')}
                    style={{
                      marginHorizontal: 5,
                      marginStart: 15,
                      flexDirection: 'row',
                      flex: 1,
                      alignItems: 'flex-start',
                    }}>
                    <Icon
                      {...getTestId(
                        'Icon.1e4565a4-c889-4fd7-9d50-d65f904edec9'
                      )}
                      name={'Info'}
                      width={15}
                      height={15}
                      fill={AppStylesV2.content_body}
                    />
                    <Text
                      {...getTestId(
                        'Text.861d8628-06db-41fd-b9da-3806c4788c37'
                      )}
                      style={{flex: 1, marginStart: 8}}
                      color={AppStylesV2.content_body}>
                      {t('beneficiaries.messages.serviceUnavailable')}
                    </Text>
                  </View>

                  <Button
                    {...getTestId(
                      'Button.f509e17d-6ae5-4f13-b8bc-4fb8d601cd85'
                    )}
                    action={reFresh}
                    disabled={loading}
                    label={t('beneficiaries.refresh')}
                    size={'small'}
                    icon={'rotate-right'}
                    iconFill={'transparent'}
                  />
                </>
              ) : (
                <View
                  {...getTestId('View.be4475f3-cb2f-4377-816b-56ea59bbaee2')}
                  style={{
                    marginStart: 10,
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    flex: 1,
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'stretch',
                      justifyContent: 'space-between',
                    }}>
                    <Text
                      {...getTestId(
                        'Text.35e4f064-d449-4964-a8a0-eb3fbdcf8a1e'
                      )}
                      size={24}
                      color={AppStylesV2.content_heading}>
                      {integerPart}.
                      <Text
                        {...getTestId(
                          'Text.ce9ce4ca-80a5-4f76-93be-a25901da6112'
                        )}
                        size={16}
                        color={AppStylesV2.content_heading}>
                        {fractionalPart || '00'}{' '}
                        {multiStepContext.state.fromSAR
                          ? multiStepContext.state?.currency?.currencyIso3Code
                          : t('general.sar')}
                      </Text>
                    </Text>
                    <RewardFlash
                      style={{
                        alignSelf: 'flex-end',
                        marginBottom: 4,
                      }}
                      deliveryOption={multiStepContext.state.deliveryOption}
                      mto={props.option.mto}
                      countryCode={multiStepContext.state.country?.countryCode}
                      amount={
                        props.includeFees
                          ? transferDetails.sarAmountIncludeFees
                          : transferDetails.sarAmountIncludeFees -
                            (transferDetails.sarAmount -
                              transferDetails.sarAmountIncludeFees)
                      }
                    />
                  </View>

                  <Text
                    {...getTestId('Text.c52a56de-fb9d-4d9d-989a-dfcfbc6f7204')}
                    size={12}
                    color={AppStylesV2.content_heading}>
                    {t('moneyGram.conversionRate3', {
                      exchange: transferDetails.exchangeRate,
                      currency:
                        multiStepContext.state?.currency?.currencyIso3Code,
                    })}
                  </Text>
                  <Text
                    {...getTestId('Text.bf38e8a5-14b6-4b9c-ad9c-b69e0dad5c6b')}
                    size={10}
                    color={
                      props.isSelected
                        ? AppStylesV2.content_heading
                        : AppStylesV2.content_paragraph
                    }>
                    {t('transfer.fee')}
                    {': '}
                    {Util.Functions.MoneyFormat(transferDetails.fees)}{' '}
                    {t('general.sar')}
                  </Text>
                  <Text
                    {...getTestId('Text.ebd5d2e7-6fb8-4c1c-ac92-135d60a31b86')}
                    size={10}
                    color={
                      props.isSelected
                        ? AppStylesV2.content_heading
                        : AppStylesV2.content_paragraph
                    }>
                    {t('transfer.vat')}
                    {': '}
                    {Util.Functions.MoneyFormat(transferDetails.vat)}{' '}
                    {t('general.sar')}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {props.option.mainMetadata && (
            <MTOMainCompetitiveDetails
              mainMetadata={props.option.mainMetadata}
              t={t}
              // selected={props.isSelected}
            />
          )}
        </Card>
      )}

      <MTOCompetitiveDetailsSlider
        deliveryOption={multiStepContext.state.deliveryOption}
        ref={mtoDetailsModalRef}
        isOffersLoading={isOffersLoading}
        metadata={props.option.metadata}
        mtosOffers={mtosOffers}
        mto={props.option.mto}
        icon={iconSlider}
        serviceDetails={props.option.serviceDetails}
        t={t}
        i18n={i18n}
      />

      {(transferDetails.moreInfoNeeded || isDisabled) && !loading && (
        <View
          {...getTestId('View.f88c1528-c34e-4e41-b9ad-fa605482fe76')}
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <Icon
            {...getTestId('Icon.a1aa58ff-891a-472e-9ee6-683d1d63f448')}
            name={'Info'}
            width={15}
            height={15}
            fill={AppStylesV2.primary}
            style={{marginEnd: 5}}
          />
          <Text
            {...getTestId('Text.e383f876-ed65-46d7-a0e5-ee6df8ceeffe')}
            color={AppStylesV2.content_paragraph}
            size={9}>
            {getHintMessage()}
          </Text>
        </View>
      )}
    </View>
  );
};
