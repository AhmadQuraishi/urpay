
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Text from '../../../../components/Text';
import {Util} from 'urpay/utils';
import {CostumeKeyboard} from '../../../../components/CostumKeyboard';
import {useGetConsumption} from '../hooks/useGetConsumption';
import PageContainer from '../../../../components/PageContainer';
import {amountStyle} from '../style';
import {useTheme} from 'src/Theme/useTheme';

export const Amount = (props) => {
  const {AppStylesV2} = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [amount, setAmount] = React.useState(multiStepContext.topupData.amount);
  const costumeKeyboardRef = React.useRef();
  const {limit} = useGetConsumption();

  const onInputChange = (value) => {
    setAmount(value);
    multiStepContext.updateContextData({
      amount: value,
    });
  };

  return (
    <PageContainer

{...getTestId('PageContainer.8d3a7785-2d68-4cf9-ae9c-f1c77114892b')}
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}>
      <View
{...getTestId('View.a878f234-b97b-4672-9819-2ffa90e7b378')}
 style={amountStyle.pageContainer}>
        <View
{...getTestId('View.afcc9681-e936-4937-a841-a3ce3c924bc2')}
 style={amountStyle.amountText}>
          <Text

{...getTestId('Text.10b3ce70-d230-45cc-b259-546cfee26f4d')}
            weight={'bold'}
            size={40}
            style={{marginRight: 3}}
            color={
              Number.isNaN(Number(amount)) || Number(amount) === 0
                ? AppStylesV2.border_default
                : AppStylesV2.content_heading
            }>
            {Number.isNaN(Number(amount)) || Number(amount) === 0
              ? Util.Functions.MoneyFormat(amount)
              : amount}
          </Text>

          <Text

{...getTestId('Text.55777880-cf83-4806-b998-871b2633cb33')}
            size={7}
            weight={'bold'}
            color={AppStylesV2.content_paragraph}
            style={amountStyle.currencyLabel2}>
            {t('general.sar')}
          </Text>
        </View>

        <View
{...getTestId('View.6f560d5d-4656-4745-ab8c-db080ce2080b')}
 style={amountStyle.limitKeyboardContainer}>
          <View
{...getTestId('View.447f04a5-67ff-4472-ba26-cc610fcb1d6d')}
 style={amountStyle.keyboardContainer}>
            <CostumeKeyboard

{...getTestId('CostumeKeyboard.20015e2d-ea3e-41f6-bd6d-03e93f897fc8')}
              initialValue={multiStepContext.topupData.amount?.toString()}
              ref={costumeKeyboardRef}
              onTextChange={onInputChange}
              withDot={true}
              maxLength={6}
            />
          </View>
        </View>
      </View>
    </PageContainer>
  );
};
