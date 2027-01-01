import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import CardV2 from '../../components/CardV2';
import {Avatar} from '../../components/Avatar';
import TextV2 from '../../components/TextV2';
import {Switcher} from '../../components/InputFieldsV2';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {DisclaimerModel} from './disclaimerModel';
import Icon from '../../components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';

function CashbackDonation() {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [cashBack, setCashBack] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(true);
  const [open, setOpen] = React.useState();
  const dispatch = useDispatch();
  React.useEffect(() => {
    cashBackSwitcherStatus();
  }, []);

  const cashBackSwitcherStatus = async () => {
    try {
      setSubmitting(true);
      const response =
        await API.API_Calls.Donations.getCashBackDonationPreferences({});
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        return;
      }

      setCashBack(response.body?.cashbackDonationPreferences?.cashbackDonation);
      setSubmitting(false);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const cashBackSwitcher = async () => {
    setOpen(true);
    // setCashBack(!cashBack);
  };

  const onCloseModel = async () => {
    setOpen(false);
    // cashBackSwitcherStatus();
    // setCashBack(!cashBack);
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.70016fc0-4009-4ce1-9cbc-664b1c657519')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}>
      <AppHeader
        headerText={t('Donations.Cashback.Title')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => navigation.goBack(),
          },
        ]}
        bgColor={AppStylesV2.background_default}
      />
      <PageSpace
        {...getTestId('PageSpace.fd975b19-5fb0-4232-8792-7eb6407f4023')}
        size={30}
      />
      <PageContainer
        {...getTestId('PageContainer.13f6872c-b9cb-4af3-a96a-9d8a3187fbf3')}
        bgColor={AppStylesV2.background_default}>
        <CardV2
          {...getTestId('CardV2.d234165b-a907-4314-b89a-c526df2b11c2')}
          withShadow={true}
          style={{padding: AppStylesV2.page_padding}}>
          <View
            {...getTestId('View.1891ccda-832d-499d-b082-b9363da3e6e8')}
            style={{
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              paddingVertical: 5,
            }}>
            <Avatar
              type={'icon'}
              bgColor={AppStylesV2.new_color_59}
              name={'JoodEskanLogo'}
            />
            <TextV2
              {...getTestId('TextV2.ebea9b09-c856-4f39-ae29-a20aa1fd8883')}
              size={16}
              style={{marginHorizontal: 10}}>
              {t('Donation.JoodEskan')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.783df0c6-419b-4c76-9156-0d4f9037c758')}
            style={{
              borderBottomWidth: 0.3,
              borderColor: 'lightgray',
              width: '100%',
              height: 6,
            }}
          />
          <View
            {...getTestId('View.0766c042-2ae4-4a59-b47a-b570dcb5cf7f')}
            style={{
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              paddingVertical: 5,
              marginTop: 5,
              justifyContent: 'space-between',
            }}>
            <View {...getTestId('View.046815b5-8ba6-40ed-af2e-9fe561745904')}>
              <TextV2
                {...getTestId('TextV2.df299db4-30fc-47da-8210-70da5be11624')}
                color={AppStylesV2.content_paragraph}
                size={10}>
                {t('Donations.Cashback.Label')}
              </TextV2>
              <PageSpace
                {...getTestId('PageSpace.2f6a951a-ae0b-457b-9031-63978c1f8cde')}
                size={3}
              />
              {cashBack ? (
                <TextV2
                  {...getTestId('TextV2.8362aa43-cd6f-4cde-8ad9-567b96848b59')}
                  size={16}
                  color={AppStylesV2.content_positive}>
                  {t('Enabled.Status')}
                </TextV2>
              ) : (
                <TextV2
                  {...getTestId('TextV2.805b62a2-8876-41cd-923c-a9f55e00cc61')}
                  size={16}
                  color={AppStylesV2.content_negative}>
                  {t('Disabled.Status')}
                </TextV2>
              )}
            </View>
            {submitting ? (
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.140959c8-77e6-4fe6-a96b-53da86d98109'
                )}
              />
            ) : (
              <Switcher
                {...getTestId('Switcher.b400b810-adad-4fa6-b35d-da11567d4489')}
                value={cashBack}
                upperFunction={cashBackSwitcher}
                initialValue={cashBack}
              />
            )}
          </View>
        </CardV2>
        {/* Card Info Style*/}
        <PageSpace
          {...getTestId('PageSpace.af942ab9-2d67-4374-86b9-2d951669370f')}
          size={30}
        />
        <CardV2
          {...getTestId('CardV2.ce5b65e4-0777-46a6-939a-98945a14cc70')}
          backgroundColor={AppStylesV2.background_light}
          style={{
            height: 60,
            alignItems: 'center',
            flexDirection: 'row',
            width: '100%',
            padding: 10,
          }}>
          <Icon
            {...getTestId('Icon.2c0dee5c-3b70-4f15-b2e4-b1d24ca1c231')}
            name={'CircleInfo'}
            width={20}
            height={20}
            fill={AppStylesV2.content_action}
            style={{margin: 5}}
          />
          <TextV2
            {...getTestId('TextV2.adcb25bf-701c-4d1a-acaa-e2276ad80697')}
            size={12}
            weight={'light'}
            color={AppStylesV2.background_action}
            numberOfLines={2}
            style={{width: '95%'}}
            align={'left'}>
            {t('Donations.Cashback.Hint')}
          </TextV2>
        </CardV2>
      </PageContainer>
      <DisclaimerModel
        {...getTestId('DisclaimerModel.a45ed427-defd-4258-a983-98c1242d17aa')}
        close={onCloseModel}
        isOpen={open}
        cashbackStatus={cashBack}
        setCashback={setCashBack}
        setSubmitting={setSubmitting}
        update={cashBackSwitcherStatus}
      />
    </PageContainer>
  );
}

export default CashbackDonation;
