import getTestId from 'urpay/utils/getTestId';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import Text from '../../../components/Text';
import Button from '../../../components/ButtonV2';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useTopupDelete} from './hooks/useTopupDelete';
import {useTheme} from 'src/Theme/useTheme';

const EditTopupModal = React.forwardRef((props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {deleteAutoTopup, deleteAutoTopupLoading} = useTopupDelete();

  const openModal = async () => {
    const response = await deleteAutoTopup(props.topupsData);

    props.refreshAction && (await props.refreshAction());

    if (!response.withError) {
      props.successDelete && props.successDelete();
    }
    ref.current.close();
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.15207931-eff3-46cd-8f0a-0b7fe80569d5')}
        ref={ref}
        onClose={() => {}}
        maxHeight={450}
        autoCalculateHeight={true}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.0670f673-3b3b-4bd9-b47e-89af5bca7e8e')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: 35,
            paddingBottom: 75,
            flex: 1,
          }}>
          <View {...getTestId('View.077c5aa0-d0a8-4192-8eb9-944dea1a4862')}>
            <Text
              {...getTestId('Text.7047415d-fb07-4de6-ade0-250391de802f')}
              style={{fontSize: 28, textAlign: 'center'}}>
              {t('FamilyWallets.ChangeAutoTu.Title')}
            </Text>
            <Text
              {...getTestId('Text.07bdc624-279c-4540-9ced-072ee5df01f3')}
              weight={'light'}
              style={{
                fontSize: 16,
                color: AppStylesV2.new_background_color_34,
                textAlign: 'center',
                marginTop: 8,
              }}>
              {t('FamilyWallets.ChangeAutoTu.Description')}
            </Text>
          </View>
          <Button
            label={t('FamilyWallets.ChangeAutoTu.PrimaryButton')}
            action={openModal}
            loading={deleteAutoTopupLoading}
            disabled={deleteAutoTopupLoading}
            style={{backgroundColor: AppStylesV2.background_negative}}
            type={'primary'}
          />
        </View>
      </SliderModalV2>
    </>
  );
});

export default EditTopupModal;
