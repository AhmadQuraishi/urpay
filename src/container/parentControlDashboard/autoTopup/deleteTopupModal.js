import getTestId from 'urpay/utils/getTestId';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../../components/SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import {modalStyle} from './style';
import Button from '../../../components/ButtonV2';
import Text from '../../../components/Text';
import * as React from 'react';
import {useTopupDelete} from './hooks/useTopupDelete';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const DeleteTopupModal = (props) => {
  const {AppStylesV2} = useTheme();
  const modalStyles = useStyle(modalStyle);
  const {deleteAutoTopupLoading, deleteAutoTopup} = useTopupDelete();

  const {t} = useTranslation();

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.bc43c0ee-cd83-49b3-b5bf-5c00b7ebde68')}
      ref={props.deleteModalRef}
      maxHeight={500}
      snapPoint={600}
      biggerHeader={true}
      avoidKeyboard={true}
      footerComponent={() => {
        return (
          <View
            {...getTestId('View.555b7d5c-971e-4c1f-9811-0e1fa4b50e45')}
            style={modalStyles.footerButtonContainer}>
            <Button
              type={'transparent'}
              label={t('general.delete')}
              style={[
                modalStyles.footerButton,
                {
                  backgroundColor: AppStylesV2.content_negative,
                },
              ]}
              textColor={AppStylesV2.content_inverted}
              action={async () => {
                const isSuccess = await deleteAutoTopup(props.contextData);
                isSuccess &&
                  (props.setStep(5) || props.deleteModalRef.current.close());
                if (isSuccess && props.onAutoTopupDeleted) {
                  props.onAutoTopupDeleted();
                }
              }}
              loading={deleteAutoTopupLoading}
              disabled={deleteAutoTopupLoading}
            />
            <Button
              type={'danger'}
              label={t('family.autoTopup.noThanks')}
              style={modalStyles.footerButton}
              action={() => {
                props.deleteModalRef.current.close();
              }}
              loading={deleteAutoTopupLoading}
              disabled={deleteAutoTopupLoading}
            />
          </View>
        );
      }}
      style={modalStyles.slider}
      withBack={false}
      scrollEnabled={false}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.a8c977da-faec-4b50-bd49-ee427785d26f')}
        title={t('family.autoTopup.delete')}
      />

      <View
        {...getTestId('View.8b14ff0d-5625-4e90-b175-9f6d9de40e47')}
        style={{
          borderWidth: 1,
          ...modalStyles.headerTitleContainer(0),
        }}>
        <Text
          {...getTestId('Text.1e8d33d8-5ed2-4093-ae28-6f6f2f2cdc51')}
          size={8}
          style={modalStyles.headerTitle}
          color={AppStylesV2.content_paragraph}>
          {t('family.autoTopup.deleteDesc')}
        </Text>
      </View>

      <View
        {...getTestId('View.60cd5848-6ab6-4e73-9b03-5b387c33b391')}
        style={{
          justifyContent: 'center',
          flexDirection: 'row',
          marginTop: 50,
        }}>
        <Text
          {...getTestId('Text.10894237-63cc-4ece-910c-cc042cc25985')}
          size={8}>
          {t('family.autoTopup.deleteConfirm')}
        </Text>
      </View>
    </SliderModalV2>
  );
};
