import getTestId from 'urpay/utils/getTestId';
import React, {memo, useCallback, useContext} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import Clipboard from '@react-native-clipboard/clipboard';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {HELP_CENTER_ROUTES} from 'src/v2/features/helpCenter/routes/constants';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import styles from 'src/v2/features/helpCenter/screens/success/styles';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';

// Same layout as HelpCenterSuccessScreen (src/v2/features/helpCenter/screens/success),
// but this step is rendered inline by the legacy MultiStepFlow instead of being
// navigated to, so caseNumber comes from MultiStepFlowContext instead of route.params.
const SuccessPageV2 = () => {
  const context = useContext(MultiStepFlowContext);
  const caseNumber = context?.state?.caseNumber;
  const viewStyle = useStyle(styles);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const onPressViewTickets = useCallback(() => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.ticketDetails,
      params: {ticketId: caseNumber},
    });
  }, [navigation, caseNumber]);

  const handleCopy = useCallback(() => {
    if (caseNumber) {
      Clipboard.setString(caseNumber);
      dispatch(SetToast(t('Help.MyTicket.SuccessMsg'), 'success'));
    }
  }, [caseNumber, dispatch, t]);

  return (
    <ScreenWithSuccess
      {...getTestId('ScreenWithSuccess.b3d3f0a2-6d1a-4a9b-9a5c-7f0a6b2c9e13')}
      titleLabel={{key: 'neopHelp&Support.Created.Title'}}
      primaryButton={{
        label: {key: 'General.Done'},
      }}
      secondaryButton={{
        label: {key: 'ViewTickets.Button'},
        onPress: onPressViewTickets,
      }}
      withDivider={true}
      dividerOffsetY={200}
      screenStyle={{
        contentStyle: viewStyle.contentContainer,
      }}>
      <View style={viewStyle.ticketInfoContainer}>
        <View style={viewStyle.detailsColumn}>
          <SubTitle
            label={{key: 'neopHelp&Support.Created.Label'}}
            style={viewStyle.label}
            textSize="XS"
          />
          <Text label={caseNumber || '-'} style={viewStyle.value} textSize="S" />
        </View>

        <Button
          label={{key: 'Copy.Button'}}
          onPress={handleCopy}
          iconName="mpCopyV2"
          style={viewStyle.copyBtn}
          type="text_action"
          appearance="button_small"
        />
      </View>
    </ScreenWithSuccess>
  );
};

export default memo(SuccessPageV2);
