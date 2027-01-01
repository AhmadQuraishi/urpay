
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import CountriesISO from 'country-iso-3-to-2';
import styles from './sendMoney.style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {CircleIconView} from '../../components/CircleIconView';
import {Loader} from '../../components/Loader';
import {ContactDetails} from '../../components/Pages.ContactsList/contactDetails';
import Card from '../../components/Card';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {TransactionDetails} from '../../components/TransactionDetails/transactionDetails';
import {ModalRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/native';
import {SendMoneyToBeneficiaryDelete} from './sendMoneyToBeneficiaryDelete';

import {Util} from 'urpay/utils';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import Flag from 'src/components/Flag';

export type SendMoneyItemPropsType = {
  id: string,
  name: string,
  type: 'LOCAL' | 'INTERNATIONAL',
  countryCode?: string,
  secondRow?: string,
  isDisabled: boolean,
  img?: string,
  onPress?: () => void,
  onLayout?: (width: number) => void,
  refreshBeneficiaries?: () => void,
  children?: React.Node,
  withBottomMargin?: boolean,
  withHorizontalPadding?: boolean,
  status?: string,
  onOptionPress?: () => void,
  icon2: any,
};

export const SendMoney_Item = React.memo((props: SendMoneyItemPropsType) => {

  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  const {t} = useTranslation();
  const [loading, setLoader] = React.useState(false);
  const [cardWidth, setCardWidth] = React.useState(0);
  const detailsModalRef = React.useRef();
  const [showOptions, setShowOptions] = React.useState(false);
  const deleteModalRef = React.useRef();
  const navigation = useNavigation();

  const deleteBeneficiary = async () => {
    deleteModalRef.current.open();
  };

  const closeModal = () => {
    detailsModalRef.current.close();
  };
  const showBeneficiaryDetail = () => {
    detailsModalRef.current.open();
  };

  const getCardSize = ({nativeEvent}) => {
    setCardWidth(nativeEvent.layout.width);
    props?.onLayout?.(nativeEvent.layout.width);
  };

  const onPressAction = () => {
    setShowOptions(!showOptions);
  };

  const navigateToDetails = () => {
    navigation.navigate(
      ModalRoutes.REMITTANCE.INTERNATIONAL_BENEFICIARY_DETAILS,
      {
        beneficiaryId: props.id,
        refreshBeneficiaries: props.refreshBeneficiaries,
      },
    );
  };

  const optionsInternational = [
    ...(props.status !== 'BLOCKED'
      ? [
          {
            label:
              props.status === 'PENDING'
                ? t('beneficiaries.activate')
                : t('beneficiaries.transfer'),
            action: props.onPress,
            icon: props.status === 'PENDING' ? 'Activate' : 'HorizontalArrows',
          },
        ]
      : []),
    {
      label: `${t('contacts.delete')}`,
      action: deleteBeneficiary,
      icon: 'Delete',
    },
    ...(props.status !== 'BLOCKED' && props.type === 'INTERNATIONAL'
      ? [
          {
            label: t('beneficiaries.details'),
            action: navigateToDetails,
            icon: 'Details',
          },
        ]
      : []),
  ];

  const optionsLocal = [
    {
      label:
        props.status === 'PENDING'
          ? t('beneficiaries.activate')
          : t('beneficiaries.transfer'),
      action: props.onPress,
      icon: props.status === 'PENDING' ? 'Activate' : 'HorizontalArrows',
    },
    {
      label: `${t('contacts.delete')}`,
      action: () => deleteModalRef.current.open(),
      icon: 'Delete',
    },
    {
      label: t('beneficiaries.details'),
      action: showBeneficiaryDetail,
      icon: 'Details',
    },
  ];

  const renderInternationalRightIcon = () => {
    switch (props.status) {
      case 'PENDING':
        return (
          <Text
{...getTestId('Text.f46fa422-092f-4f12-a2bc-441d5bb185c3')}
 size={2} color={AppStylesV2.new_color_45}>
            {t('beneficiaries.inactive')}
          </Text>
        );
      case 'MOREINFONEEDED':
        return (
          <Icon

{...getTestId('Icon.690503ab-f422-49b4-88f6-b27a8f12ec4d')}
            name={'Alert2'}
            width={18}
            height={18}
            fill={AppStylesV2.secondary_yellow}
          />
        );
      case 'BLOCKED':
        return (
          <Text
{...getTestId('Text.d838ac9a-5a39-4650-9894-d621a0107d27')}
 size={2} color={AppStylesV2.new_color_45}>
            {t('beneficiaries.suspended')}
          </Text>
        );
      default:
        return (
          <Flag

{...getTestId('Flag.e3c9159e-0f65-4955-87b3-77ff5c560899')}
            size={24}
            countryIsoCode={CountriesISO(props.countryCode)}
            type={'flat'}
            style={{marginLeft: 5}}
          />
        );
    }
  };

  return (
    <>
      <Card
        style={{
          flexDirection: 'column',
          paddingVertical: 15,
          paddingHorizontal:
            props.withHorizontalPadding === false ? 0 : AppStylesV2.page_padding,
          marginBottom:
            props.withBottomMargin === false ? 0 : AppStylesV2.page_padding,
        }}>
        <TouchableOpacity

{...getTestId('TouchableOpacity.21b55ecb-84b2-45ce-9002-9e8185b93139')}
          disabled={props.isDisabled}
          onPress={onPressAction}
          style={style.item}
          onLayout={getCardSize}>
          <CircleIconView

{...getTestId('CircleIconView.5018d8af-7d8a-41ca-a2d5-e5170b52417c')}
            {...props.icon2}
            type={props.img ? 'img' : 'text'}
            icon={props.img ? {name: props.img} : {color: AppStylesV2.content_inverted}}
            size={40}
            bg={Util.Functions.GetNameBgColor(props.name)}
            label={props.name}
          />
          <View
{...getTestId('View.12a6368b-5a93-4a06-9b2f-9d5dc3dd4a97')}
 style={style.item_name}>
            <Text

{...getTestId('Text.5253f606-166c-4d69-a2e2-fbb1457aa588')}
              size={5}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.content_heading}}>
              {props.name}
            </Text>
            {props.secondRow ? (
              <Text

{...getTestId('Text.a95c4f34-f2b6-4a41-96ea-66a3fcab58c3')}
                size={3}
                weight={'light'}
                style={{color: AppStylesV2.content_paragraph}}>
                {props.secondRow}
              </Text>
            ) : null}
          </View>
          <View
{...getTestId('View.9f91dbbf-180e-41b8-bd81-e37bfdee2722')}
 style={style.item_leftIconsContainer}>
            {props.type === 'INTERNATIONAL' && (
              <View
{...getTestId('View.3e1ab9df-bba2-4b1b-9e72-af0488c65649')}
 style={{flexDirection: 'row', alignItems: 'center'}}>
                {renderInternationalRightIcon()}
              </View>
            )}
          </View>
        </TouchableOpacity>
        {props.status === 'MOREINFONEEDED' && (
          <Text

{...getTestId('Text.aeff6d8c-ba2c-489a-bab1-c27234de6bdd')}
            size={3}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{
              marginTop: 10,
              marginLeft: 50,
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {t('beneficiaries.infoRequiredMsg')}
            <Text

{...getTestId('Text.ebca7c4f-162a-46e7-a654-e02af0799158')}
              onPress={props.onOptionPress}
              color={AppStylesV2.secondary_yellow}
              weight={'light'}
              size={3}>
              {t('beneficiaries.provideDetails')}{' '}
            </Text>
          </Text>
        )}
        {showOptions && (
          <View

{...getTestId('View.0e3422c8-d39f-422e-86b0-dab133121030')}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              paddingBottom: 10,
            }}>
            <TransactionDetails

{...getTestId('TransactionDetails.0ded5945-ee00-4771-b6fc-503420d72d18')}
              actions={
                props.type === 'LOCAL' ? optionsLocal : optionsInternational
              }
              data={[]}
              style={{marginTop: 20, flex: 1}}
            />
          </View>
        )}
        {props.children}
      </Card>
      <Loader
{...getTestId('Loader.f6a12ddd-bfa1-4627-a5a4-49fa5d6e9f96')}
 visible={loading} />
      <SliderModalV2
{...getTestId('SliderModalV2.9ae523bb-5f3d-4d3d-bab3-afaf4070788e')}
 ref={detailsModalRef} header={t('general.details')}>
        <ContactDetails

{...getTestId('ContactDetails.56811b06-8fec-4d29-bb71-5ab87cc3c383')}
          close={closeModal}
          delete={deleteBeneficiary}
          {...props}
        />
      </SliderModalV2>
      <SendMoneyToBeneficiaryDelete

{...getTestId('SendMoneyToBeneficiaryDelete.49e2803e-8fc3-4f09-a990-61b07627a76e')}
        ref={deleteModalRef}
        beneficiaryId={props.id}
        onSuccess={props.refreshBeneficiaries}
      />
    </>
  );
});
