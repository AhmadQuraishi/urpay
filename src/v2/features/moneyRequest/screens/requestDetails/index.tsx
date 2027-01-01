import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {useStyle} from 'src/Theme/useStyle';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import {useMoneyRequestContext} from '../../context';
import useController from './controller';
import styles from './styles';

const RequestDetailsScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {selectedContacts} = useMoneyRequestContext();
  const {amounts, onChangeText, handleSubmit, checkAllAmountsValid} =
    useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'MoneyReq.Split.Title'},
      subTitleLabel: {key: 'MoneyReq.Split.Des'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'ReqMoney.AddMoney4.PrimaryButton'},
        onPress: handleSubmit,
        disabled: !checkAllAmountsValid(),
      },
    }),
    [handleSubmit, checkAllAmountsValid]
  );

  const contactsList = Object.keys(selectedContacts);

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
   

      {/* Contacts List with Amount Inputs at the end of each row */}
      <Card >
        

        {contactsList.map((mobile, index) => {
          const contact = selectedContacts[mobile];
          const contactName = contact?.fullName || contact?.mobile || '';
          const amount = amounts[mobile] || '';
          const initials =
            contactName
              .split(' ')
              .map((n) => n[0])
              .join('')
              .toUpperCase()
              .slice(0, 2) || '?';

          return (
            <View key={`${mobile}-${index}`}>
              <CellView
                id={mobile}
                title={contactName}
                subtitle={contact.mobile}
                avatar={{
                  badgeIconName: contact.isURPay ? 'UrpayBadge' : undefined,
                  badgeSize: 'small',
                  text: initials,
                  imageName: contact.img,
                  size: 'small',
                }}
                amountInput={{
                  initialValue: amount,
                  textSize: 'S',
                  currencySize: 'S',
                  currency: 'SAR',
                  disabled: false,
                  isDecimal: true,
                  onChangeText: (newValue: string) => {
                    onChangeText(newValue, mobile);
                  },
                }}
              />
            </View>
          );
        })}
      </Card>
    </ScreenWithScroll>
  );
};

export default React.memo(RequestDetailsScreen);
