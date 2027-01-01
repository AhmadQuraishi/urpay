
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Button from '../../components/ButtonV2';
import Icon from '../../components/Icons';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Text from '../../components/Text';
import {modalStyle} from './styles';
import {useSelector} from 'react-redux';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => void,
  onClose: () => void,
  missionId: string,
};

let InsufficientBalModal = (props: Props, ref) => {

  const { AppStylesV2 } = useTheme()
  const modalStyles = useStyle(modalStyle)
  const {t} = useTranslation();

  const availableBalance = useSelector(getUserAvailableBalance);

  return (
    <SliderModalV2

{...getTestId('SliderModalV2.389c8730-ebb9-4bde-9856-2b3e6d55525f')}
      ref={ref}
      // maxHeight={500}
      snapPoint={600}
      biggerHeader={true}
      avoidKeyboard={true}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      footerComponent={() => {
        return (
          <View
{...getTestId('View.87bbf977-e7a8-42ce-844e-016f2aac80b7')}
 style={modalStyles.footerButtonContainer}>
            <Button
              type={'transparent'}
              label={t('FamilyWallets.NoBalance.PrimaryButton')}
              style={[
                modalStyles.footerButton,
                {
                  backgroundColor: AppStylesV2.secondary_yellow,
                },
              ]}
              textColor={AppStylesV2.content_inverted}
              action={async () => {
                props.onSuccess();
              }}
            />
            <Button
              type={'tertiary'}
              label={t('FamilyWallets.NoBalance.SecondaryButton')}
              style={modalStyles.footerButton}
              action={() => {
                props.onClose();
              }}
            />
          </View>
        );
      }}
      style={modalStyles.slider}
      withBack={false}>
      <View

{...getTestId('View.6bfa1244-ca7e-41e3-9f17-7491d8e0c37a')}
        style={{
          justifyContent: 'center',
          alignSelf: 'center',
          marginBottom: 35,
          marginTop: 100,
        }}>
        <Icon
{...getTestId('Icon.2ad85e02-2290-405f-802c-0a254f0509e2')}
 name={'Warning'} width={100} height={100} />
      </View>
      <SliderModalTitle
{...getTestId('SliderModalTitle.e3d2b49d-f83a-4274-b0be-ededcc0ffd5e')}
 title={t('FamilyWallets.NoBalance.Title')} />
      <Text

{...getTestId('Text.38524771-15e5-44ea-a986-0afbe5f8c195')}
        size={8}
        style={modalStyles.headerTitle}
        color={AppStylesV2.content_paragraph}>
        {t('FamilyWallets.NoBalance.Description', {
          num: availableBalance,
        })}
      </Text>
    </SliderModalV2>
  );
};
InsufficientBalModal = React.forwardRef(InsufficientBalModal);

export {InsufficientBalModal};
