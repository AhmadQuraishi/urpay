import React from 'react';
import {View} from 'react-native';
import {useController} from './controller';
import PageContainer from 'src/components/PageContainer';
import ButtonV2 from 'src/components/ButtonV2';
import {SelectInput} from 'src/components/InputFieldsV2/SelectInput';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {PageSpace} from 'urpay/components';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

export const ReopenTicket = () => {
  const {
    reasonOptions,
    selectedReason,
    onSelectReason,
    onClose,
    onCancel,
    onReopen,
    loading,
  } = useController();
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <PageContainer
      style={{flexGrow: 1}}
      withScroll={true}
      withBottomPadding
      bgColor={AppStylesV2.background_default}
      scrollViewProps={{
        style: {backgroundColor: AppStylesV2.background_default},
      }}>
      <AppHeader
        headerText={t('Help.ReopenDetails.Header')}
        rightIcon={[{icon: 'cancel', action: onClose}]}
      />
      <PageSpace size={24} />
      <Text size={24} color={AppStylesV2.content_body}>
        {t('Help.ReopenDetails.Section')}
      </Text>
      <PageSpace size={16} />
      <SelectInput
        options={reasonOptions}
        selectedValue={selectedReason}
        header={t('Help.ReopenDetails.Section')}
        label={t('Help.ReopenDetails.Label')}
        onValueChange={onSelectReason}
        modalHeight={400}
      />
      <View style={{flex: 1}} />
      <ButtonV2
        label={t('Cancel.Button')}
        type={'secondary'}
        action={onCancel}
      />
      <PageSpace size={10} />
      <ButtonV2
        label={t('ReopenTicket.Button')}
        disabled={!selectedReason}
        action={onReopen}
        loading={loading}
      />
    </PageContainer>
  );
};
