import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity, Platform} from 'react-native';
import {Util} from 'urpay/utils';
import Icon from '../../../components/IconsV2';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {TopUp_Options} from '../landing/options';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../../routes/RoutesList';
import Text from 'src/components/TextV2/TextV2';
import {topupUtils} from 'src/container/addMoney/utils';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {useTheme} from 'src/Theme/useTheme';

const TopupModel = React.forwardRef(({onClose = () => {}, iconColor = 'transparent', ...props}, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const modalRef = React.useRef();

  React.useEffect(() => {
    topupUtils.GetSavedCards();
    if (props.isOpen) {
      modalRef.current.open();
    } else {
      modalRef.current.close();
    }
  }, [props.isOpen]);

  const closeModal = () => {
    modalRef.current.close();
  };

  React.useImperativeHandle(ref, () => ({
    open: () => modalRef.current.open(),
  }));

  const deviceHeight = Util.Functions.GetDeviceDimensions().height;

  // Calculate snapPoint based on platform
  const snapPoint = Platform.select({
    ios: deviceHeight / 1.45,
    android: deviceHeight / 1.5,
  });

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.03e3da0c-8c1c-46db-a45b-904de3eaf90d')}
      ref={modalRef}
      onClose={onClose}
      withPaddingBottom
      snapPoint={snapPoint}
      backgroundColor={AppStylesV2.background_default}
      style={{borderTopLeftRadius: 24, borderTopRightRadius: 24}}>
      <View
        {...getTestId('View.d6357fcd-67de-4908-aaf0-ca8d3540399c')}
        style={{
          paddingVertical: 10,
          justifyContent: 'flex-start',
          height: Util.Functions.GetDeviceDimensions().height,
        }}>
        <Text
          {...getTestId('Text.22eeb1a9-2caa-4554-bf76-2bbf2b51c274')}
          style={{fontSize: 24, fontWeight: '500', alignSelf: 'center'}}>
          {t('Home.AddMoney.Title')}
        </Text>

        <TopUp_Options
          {...getTestId('TopUp_Options.3d62dd6f-e777-49bd-ae3c-2e26b1008d90')}
          onOptionSelect={closeModal}
          onrequestMoneyPress={props?.onRequestMoneyClicked}
        />
        <EntitlementWrapper
          pageKey={Util.Constants.ITEM_ENTITLEMENTS.TOPUP_SETTINGS}>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.ad636139-bcbd-4141-9c24-706a14375491'
            )}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: Platform.select({ios: 10, android: 0}),
            }}
            onPress={() => {
              closeModal();
              navigation.navigate('TopUpRoutes', {
                screen: PrivateRoutes.TOPUP.SETTINGS,
              });
            }}>
            <Icon
              {...getTestId('Icon.46d935fd-9c11-4bc2-8938-4e78e9b94efc')}
              name={'topupSettings'}
              width={20}
              height={20}
              fill={AppStylesV2.content_action_light}
            />
            <Text
              {...getTestId('Text.6f3b5734-243b-4f3d-9d6a-08ccc1f65438')}
              style={{
                fontSize: 16,
                marginLeft: 5,
                color: AppStylesV2.content_action_light,
                fontWeight: '500',
              }}>
              {t('TopUpSetting.Button')}
            </Text>
          </TouchableOpacity>
        </EntitlementWrapper>
      </View>
    </SliderModalV2>
  );
});
export default TopupModel;
