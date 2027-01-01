import React from 'react';
import View from 'src/v2/components/atoms/view';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Clipboard from '@react-native-clipboard/clipboard';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Avatar, {IAvatarViewProps} from 'src/v2/components/atoms/avatar';
import Icon from 'src/v2/components/atoms/media/icon';
import AmountLabel, {
  IAmountLabelProps,
} from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Title from 'src/v2/components/atoms/title';
import Text from 'src/v2/components/atoms/text';
import AlertBanner, {IAlertBannerProps} from '../alertBanner';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { useTranslation } from 'react-i18next';
interface ISuccessfulCardProps {
  title: string;
  avatar: IAvatarViewProps;
  laborName: string;
  referenceNumber?: string;
  amount: IAmountLabelProps;
  scheduelPayment?: boolean;
  onScheduelPaymentPress?: () => void;
  primaryButton: {
    label: string;
    onPress: () => void;
  };
  secondaryButton: {
    label: string;
    onPress: () => void;
  };
  alert?: IAlertBannerProps;
}

const SuccessfulCard: React.FC<ISuccessfulCardProps> = ({
  title = '',
  avatar,
  laborName,
  referenceNumber,
  amount,
  scheduelPayment,
  onScheduelPaymentPress,
  primaryButton,
  secondaryButton,
  alert,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t}=useTranslation()
  const handleCopy = () => {
    referenceNumber && Clipboard.setString(referenceNumber);
        dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
    // dispatch(SetToast('Reference number copied to clipboard', 'success'));
  };

  return (
    <ScreenWithSuccess
      primaryButton={{
        label: {key: primaryButton.label},
        onPress: primaryButton.onPress,
      }}
      secondaryButton={{
        label: {key: secondaryButton.label},
        onPress: secondaryButton.onPress,
      }}
      withDivider
      fitContent
      tight
      dividerOffsetY={216}
      titleLabel={{key: title}}>
     
      <View style={viewStyle.contentContainer}>
        <View style={viewStyle.laborRow}>
          <Avatar {...avatar} />
          
          <View style={viewStyle.laborName}>
            <SubTitle label={{key: 'neoMusaned.Complete.Label1'}} />
            <Title label={laborName} textSize='S' weight='bold'/>
          </View>
        </View>

        {alert && <AlertBanner {...alert} />}

        {referenceNumber && (
          <View style={viewStyle.copyRow}>
            <View style={viewStyle.referenceNumberContainer}>
              <SubTitle label={{key: 'neoMusaned.Complete.Label2'}} />
              <Text label={`#${referenceNumber}`} />
            </View>
            <TouchableOpacity
              onPress={handleCopy}
              style={viewStyle.copyContainer}>
              <Icon name="OutlinedCopy" fill={AppStylesV2.primary} />
              <Text
                label={{key: 'Copy.Button'}}
                textSize="XS"
                color={viewStyle.copyTextColor}
              />
            </TouchableOpacity>
          </View>
        )}

        <View style={viewStyle.amountRow}>
          <SubTitle label={{key: 'neoMusaned.Complete.Label3'}} />
          <AmountLabel
            style={viewStyle.amount}
            amount={amount?.amount}
            amountSize="S"
            decimalSize="XS"
            currencySize='S'
          />
        </View>
      </View>

      {scheduelPayment && (
        <TouchableOpacity
          style={viewStyle.scheduleButton}
          onPress={onScheduelPaymentPress}>
          <Icon name="OutlinedCalender" fill={AppStylesV2.primary} width={24}/>
          <Text
            label={{key: 'ScheduleThisPayment.Button'}}
            textSize="S"
            color={viewStyle.schedulePaymentColor}
          />
        </TouchableOpacity>
      )}
    </ScreenWithSuccess>
  );
};

export default SuccessfulCard;
