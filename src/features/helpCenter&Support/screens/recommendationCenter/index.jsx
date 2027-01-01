import React from 'react';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import {HELP_CENTER_ROUTES} from 'src/features/helpCenter&Support/constants';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import Button from 'src/components/ButtonV2';
import {FAQItem} from 'src/features/helpCenter&Support/components/FAQ';
import languageUtil from 'urpay/utils/languageUtil';
import {useController} from './useController';
import {useNavigation} from '@react-navigation/core';
// import {getNextRouteByAction} from '../../utils';

export const RecommendationCenter = () => {
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {
    mostRelated,
    relatedThree,
    onViewAllFAQs,
    onHelpful,
    nextScreen,
    code,
    isShowTransaction,
  } = useController();
  console.log('🚀 ~ RecommendationCenter ~ code:', code);

  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      withScroll
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      scrollViewProps={{
        style: {backgroundColor: AppStylesV2.background_default},
      }}>
      <AppHeader
        headerText={t('Help&Sup.Center.Header')}
        rightIcon={[
          {
            icon: 'cancel',
            action: () =>
              navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD),
          },
        ]}
        leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
        type="DEFAULT"
      />
      <View style={_styles.content}>
        <PageSpace size={16} />
        <Text size="20">{t('Help&Sup.Helpful.Section1')}</Text>
        <PageSpace size={12} />
        {/* Most related question card */}
        {mostRelated && (
          <View
            style={{
              backgroundColor: AppStylesV2.background_light,
              borderRadius: 16,
              padding: 16,
            }}>
            <Text size="14" color={AppStylesV2.content_paragraph}>
              {languageUtil.translate(
                mostRelated?.question?.text || mostRelated?.question
              )}
            </Text>
            <PageSpace size={8} />
            <Text size="14" color={AppStylesV2.content_paragraph}>
              {languageUtil.translate(
                mostRelated?.answer?.text || mostRelated?.answer
              )}
            </Text>
          </View>
        )}

        <PageSpace size={24} />
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text size="20" style={{flex: 1}}>
            {t('Help&Sup.Helpful.Section2') || 'Related questions'}
          </Text>
          <Button
            type="transparent"
            label={t(' ViewAllFAQs.Button')}
            action={onViewAllFAQs}
          />
        </View>

        <PageSpace size={8} />
        <View>
          {relatedThree.map((item, index) => (
            <FAQItem
              key={item.id || index}
              question={item.question}
              answer={item.answer}
              noDivider={index === relatedThree.length - 1}
            />
          ))}
        </View>

        <PageSpace size={24} />
        <Text size="20" style={{textAlign: 'center'}}>
          {t('Help&Sup.Helpful.Question4') || 'Was this helpful?'}
        </Text>
        <PageSpace size={12} />
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Button
            size="small"
            icon="Like"
            iconSize={14}
            iconFill={AppStylesV2.content_tertiary}
            iconStyle={{marginRight: 6}}
            label={t('YesItsHelpful.Button') || "Yes, it's helpful"}
            action={() => onHelpful(t('Help&Sup.FeedBack.SuccessMsg'))}
            style={{
              borderRadius: 14,
              paddingHorizontal: 14,
              width: 'auto',
              marginRight: 20,
            }}
            containerStyle={{marginRight: 16}}
          />
          <Button
            size="small"
            type="secondary"
            icon="Dislike"
            iconSize={14}
            iconFill={AppStylesV2.content_tabBar}
            iconStyle={{marginRight: 6}}
            label={t('NoSubmitATicket.Button')}
            action={() => {
              navigation.navigate(nextScreen, {code, isShowTransaction});
            }}
          />
        </View>
        <PageSpace size={24} />
      </View>
    </PageContainer>
  );
};
