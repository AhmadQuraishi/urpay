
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
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => void,
  onClose: () => void,
  missionId: string,
};

let DeleteTopupModal = (props: Props, ref) => {

  const { AppStylesV2 }  = useTheme()
  const modalStyles = useStyle(modalStyle)
  const {t} = useTranslation();

  return (
    <SliderModalV2

{...getTestId('SliderModalV2.a0646df7-28ed-4e77-9870-424b204317ea')}
      ref={ref}
      maxHeight={500}
      snapPoint={600}
      biggerHeader={true}
      avoidKeyboard={true}
      footerComponent={() => {
        return (
          <View
{...getTestId('View.9570d9f2-a7fe-4a8a-ad15-b3f69c1bd7aa')}
 style={modalStyles.footerButtonContainer}>
            <Button
              type={'transparent'}
              label={t('FamilyWallets.CancelReward.PrimaryButton')}
              style={[
                modalStyles.footerButton,
                {
                  backgroundColor: AppStylesV2.background_negative,
                },
              ]}
              textColor={AppStylesV2.content_inverted}
              action={async () => {
                props.onSuccess();
              }}
            />
            <Button
              type={'danger'}
              label={t('FamilyWallets.CancelReward.SecondaryButton')}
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

{...getTestId('View.376bb9fe-88ce-4232-a867-5360802ec2f7')}
        style={{
          justifyContent: 'center',
          alignSelf: 'center',
          marginBottom: 35,
          marginTop: 30,
        }}>
        <Icon
{...getTestId('Icon.aabb09c0-4274-4fb5-87fd-3aa623a13223')}
 name={'CircleCancel'} width={100} height={100} />
      </View>
      <SliderModalTitle
{...getTestId('SliderModalTitle.dafb98f9-3fed-49bd-ae4e-22df2af370ba')}
 title={t('FamilyWallets.CancelReward.Title')} />

      <Text

{...getTestId('Text.ba364092-5a36-4c7e-9340-79bf86fc2a84')}
        size={8}
        style={modalStyles.headerTitle}
        color={AppStylesV2.content_heading}>
        {t('FamilyWallets.CancelReward.Description')}
      </Text>
    </SliderModalV2>
  );
};
DeleteTopupModal = React.forwardRef(DeleteTopupModal);

export {DeleteTopupModal};
