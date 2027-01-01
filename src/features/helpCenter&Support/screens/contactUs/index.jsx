import React from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useController} from './useController';
import {PageSpace} from 'urpay/components';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import {PageDivider} from 'src/components/PageDivider';
import Card from 'src/components/CardV2';
import IconsV2 from 'src/components/IconsV2';
import {CALL_CUSTOMER_CARE} from '../../constants';
import {ScrollView} from 'react-native-gesture-handler';

export const ContactUs = (props) => {
  const navigation = useNavigation();
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {socials, handleCall, handleEmail, openUrl} = useController();
  const {t} = useTranslation();

  return (
    <PageContainer
      withPadding={false}
      withBottomPadding
      withScroll={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('Help&Sup.Call.Header')}
        leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
        rightIcon={[{icon: 'cancel', action: props.navigation.popToTop}]}
        type="DEFAULT"
      />
      <ScrollView>
        <PageSpace size={8} />
        <PageSpace size={16} />
        <View style={_styles.contentPadding}>
          {/* Call customer care */}
          <Text
            size="18"
            weight="bold"
            color={AppStylesV2.content_heading}
            numberOfLines={1}>
            {t('Help&Sup.Call.Section2')}
          </Text>
          <PageSpace size={16} />
          <Card>
            <View style={_styles.callRow}>
              <View>
                <Text
                  size="12"
                  color={AppStylesV2.content_paragraph}
                  numberOfLines={1}>
                  {t('Help&Sup.Call.Label1')}
                </Text>
                <PageSpace size={4} />
                <Text
                  size="16"
                  weight="bold"
                  color={AppStylesV2.content_action}
                  numberOfLines={1}>
                  {CALL_CUSTOMER_CARE.FROM_SAUDI()}
                </Text>
              </View>
              <Button
                label={t('general.call')}
                type="secondary"
                size="small"
                icon="callOutGoing"
                action={() => handleCall(CALL_CUSTOMER_CARE.FROM_SAUDI())}
              />
            </View>
            <PageSpace size={16} />
            <PageDivider />
            <PageSpace size={16} />
            <View style={_styles.callRow}>
              <View>
                <Text
                  size="12"
                  color={AppStylesV2.content_paragraph}
                  numberOfLines={1}>
                  {t('Help&Sup.Call.Label2')}
                </Text>
                <PageSpace size={4} />
                <Text
                  size="16"
                  weight="bold"
                  color={AppStylesV2.content_action}
                  numberOfLines={1}>
                  {CALL_CUSTOMER_CARE.From_OTHER_COUTRIES()}
                </Text>
              </View>
              <Button
                label={t('general.call')}
                type="secondary"
                size="small"
                icon="callOutGoing"
                action={() =>
                  handleCall(CALL_CUSTOMER_CARE.From_OTHER_COUTRIES())
                }
              />
            </View>
            <PageSpace size={16} />
            <PageDivider />
            <PageSpace size={16} />
            <View style={_styles.callRow}>
              <View>
                <Text
                  size="12"
                  color={AppStylesV2.content_paragraph}
                  numberOfLines={1}>
                  {t('Help&Sup.Call.Label4')}
                </Text>
                <PageSpace size={4} />
                <Text
                  size="16"
                  weight="bold"
                  color={AppStylesV2.content_action}
                  numberOfLines={1}>
                  {CALL_CUSTOMER_CARE.EMAIL()}
                </Text>
              </View>
              <Button
                label={t('Email.Button')}
                type="secondary"
                size="small"
                icon="Email"
                action={handleEmail}
              />
            </View>
          </Card>
          <PageSpace size={24} />
          {/* Find us on */}
          <Text
            size="18"
            weight="bold"
            color={AppStylesV2.content_heading}
            numberOfLines={1}>
            {t('Help&Sup.Call.Section3')}
          </Text>
          <PageSpace size={8} />
          <View style={_styles.socialsRow}>
            {socials.map((social) => (
              <Card
                // style={_styles.socialBtn}
                onPress={() => openUrl(social.url)}>
                <IconsV2 name={social.icon} width={24} height={24} />
                {/* <PageSpace size={8} />
                <Text size="7" color={AppStylesV2.content_body} numberOfLines={1} ellipsizeMode="tail">
                  {social.name}
                </Text> */}
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>
    </PageContainer>
  );
};
