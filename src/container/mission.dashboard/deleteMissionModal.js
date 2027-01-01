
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
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  onSuccess: () => void,
  onClose: () => void,
  missionId: string,
};

let DeleteMissionModal = (props: Props, ref) => {

  const { AppStylesV2 }  = useTheme()
  const modalStyles = useStyle(modalStyle)
  const {t} = useTranslation();

  return (
    <SliderModalV2

{...getTestId('SliderModalV2.f0d27280-5109-439e-83ad-db8e147c412f')}
      ref={ref}
      maxHeight={500}
      snapPoint={600}
      biggerHeader={true}
      avoidKeyboard={true}
      footerComponent={() => {
        return (
          <View
{...getTestId('View.32a7e335-3eeb-4c48-8efa-626ad84aa324')}
 style={modalStyles.footerButtonContainer}>
            <Button
              type={'transparent'}
              label={t('FamilyWallets.DeleteMission.PrimaryButton')}
              style={[
                modalStyles.footerButton,
                {
                  backgroundColor: AppStylesV2.background_negative,
                },
              ]}
              textColor={AppStylesV2.content_inverted}
              action={() => {
                props.onSuccess();
              }}
            />
            <Button
              type={'danger'}
              label={t('FamilyWallets.DeleteMission.SecondaryButton')}
              style={modalStyles.footerButton}
              action={() => {
                props.onClose();
              }}
            />
          </View>
        );
      }}
      style={modalStyles.slider}
      withBack={false}
      scrollEnabled={false}>
      <View

{...getTestId('View.76d4d542-9560-437b-b180-dfbdc914e9f1')}
        style={{
          justifyContent: 'center',
          alignSelf: 'center',
          marginBottom: 35,
          marginTop: 30,
        }}>
        <Icon
{...getTestId('Icon.741022f2-7e7a-4ed6-bb9a-369fdaf92099')}
 name={'CircleCancel'} width={100} height={100} />
      </View>
      <SliderModalTitle
{...getTestId('SliderModalTitle.06396ada-1ea8-4e59-bdc4-9f8775f8e6f1')}
 title={t('FamilyWallets.DeleteMission.Title')} />

      <Text

{...getTestId('Text.2a5807e1-b4cc-42b5-9e6b-129dad07374e')}
        size={8}
        style={modalStyles.headerTitle}
        color={AppStylesV2.content_paragraph}>
        {t('FamilyWallets.DeleteMission.Description')}
      </Text>
    </SliderModalV2>
  );
};
DeleteMissionModal = React.forwardRef(DeleteMissionModal);

export {DeleteMissionModal};
