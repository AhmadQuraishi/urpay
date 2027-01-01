import React from 'react';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import PageContainer from 'src/components/PageContainer';
import {RadioButton} from 'src/components/InputFieldsV2';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {PageSpace} from 'urpay/components';
import Button from 'src/components/ButtonV2';
import {useController} from './useController';
import languageUtil from 'urpay/utils/languageUtil';
import {Loader} from 'src/components/Loader';

export const CategorySelection = (props) => {
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {
    setSelectedCategoryId,
    categories,
    selectedCategoryId,
    goBack,
    loading,
    isCaseSelection,
    isMoreCaseSelection,
    next,
  } = useController();

  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      withScroll
      withBottomPadding
      bgColor={AppStylesV2.background_default}
      scrollViewProps={{
        style: {backgroundColor: AppStylesV2.background_default},
      }}>
      <AppHeader
        headerText={t('Help&Sup.Center.Header')}
        rightIcon={[{icon: 'cancel', action: goBack}]}
        leftIcon={{icon: 'ArrowLeft', action: goBack}}
        type="DEFAULT"
      />
      <Loader visible={loading} />
      <View style={_styles.content}>
        <PageSpace size={24} />
        <Text size="20" color={AppStylesV2.content_body}>
          {isMoreCaseSelection
            ? t('Help&Sup.TicketInfo.Section')
            : isCaseSelection
              ? t('HelpSupport.TicketTypeM.Section')
              : t('Help&Sup.Suggest.Section')}
        </Text>
        <PageSpace size={24} />
        <RadioButton
          type={'filled'}
          options={categories.map((category) => ({
            label: languageUtil.translate(category.title),
            value: category.id,
          }))}
          value={selectedCategoryId}
          onChange={setSelectedCategoryId}
        />
      </View>
      <Button
        label={t('General.Next')}
        containerStyle={_styles.button}
        action={next}
      />
    </PageContainer>
  );
};
