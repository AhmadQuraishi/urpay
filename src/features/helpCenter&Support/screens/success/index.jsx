import React, {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import _style from 'src/container/dashboard/_style';
import {useTheme} from 'src/Theme/useTheme';
import {styles} from './styles';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import {MultiStepFlowContext, PageSpace} from 'urpay/components';
import {useNavigation, useRoute} from '@react-navigation/core';
import {HELP_CENTER_ROUTES} from 'src/features/helpCenter&Support/constants';
import Clipboard from '@react-native-clipboard/clipboard';

export const Success = (props) => {
  const {t} = useTranslation();
  const {params} = useRoute();
  const {caseNumber} = params ?? {};
  const context = useContext(MultiStepFlowContext);
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {navigate, reset} = useNavigation();
  const createdTicketNumber = context?.state?.caseNumber || caseNumber;

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        animation={'SuccessAnimation'}
        title={t('HelpCenter.SuccessTicket.Title', 'Thank you!')}
        secondaryButton={{
          label: t('ViewMyTickets.Button'),
          action: () =>
            reset({
              index: 0,
              routes: [{name: HELP_CENTER_ROUTES.supportTickets}],
            }),
        }}
        btn={{
          label: t('General.Done'),
          action: () =>
            reset({
              index: 0,
              routes: [{name: HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD}],
            }),
        }}>
        <View style={_styles.content}>
          <Text
            color={AppStylesV2.content_inverted}
            size="18"
            style={{textAlign: 'center', marginBottom: 20}}>
            {t(
              'HelpSupport.TicketSuccess.subTitle',
              'We have received your ticket and will address it as a high priority'
            )}
          </Text>
          {createdTicketNumber && (
            <>
              <PageSpace size={16} />
              <View style={_styles.ticketSection}>
                <Text
                  color={AppStylesV2.content_inverted}
                  size="16"
                  style={{textAlign: 'center', marginBottom: 5}}>
                  {t('HelpSupport.TicketF.Label1')}
                </Text>
                <TouchableOpacity
                  onPress={() => Clipboard.setString(createdTicketNumber)}>
                  <View style={_styles.ticketNumberContainer}>
                    <IconsV2
                      name={'copy'}
                      fill="#FFA500"
                      width={16}
                      height={16}
                    />
                    <Text color="#FFA500" size="16" weight="bold">
                      {createdTicketNumber}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
              <PageSpace size={24} />
            </>
          )}
        </View>
      </SuccessScreenV2>
    </View>
  );
};
