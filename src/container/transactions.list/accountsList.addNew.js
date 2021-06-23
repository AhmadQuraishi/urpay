// @flow
import * as React from 'react';
import {DeviceEventEmitter, NativeEventEmitter, View} from 'react-native';
import _ from 'lodash';
import API from '../../api';
import style from './accountList.addNew.style';
import Card from '../../components/Card';
import {SliderModalNew} from '../../components/SliderModal.New';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Amount} from '../../components/Amount';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useTranslation} from 'react-i18next';

type Props = {
  vpan: string,
};
export const AccountsListAddNew = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [selectedCurrency, setSelectedCurrency] = React.useState<{
    currency: string,
    amount: string,
  }>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [currenciesList, setCurrenciesList] = React.useState(null);
  const currencyList = React.useRef(null);

  React.useEffect(() => {
    //handle add account click
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.ADD_NEW_CURRENCY,
      () => {
        setIsModalOpen(true);
      },
    );
    return () => {
      event.remove();
    };
  }, []);

  React.useEffect(() => {
    if (isModalOpen === true) {
      getCurrenciesList();
    }
  }, [isModalOpen]);

  const getCurrenciesList = async () => {
    try {
      const response = await API.API_Calls.Cards.getCardAllowedCurrency({
        vpan: props.vpan,
      });
      if (response.withError === true) {
        dispatch(SetToast('Not able to get currencies list', 'danger'));
        //close modal if we are not able to get the list
        setIsModalOpen(false);
        return;
      }
      const currencies = response.body.currenciesList.map((x) => ({
        label: x.code.toUpperCase(),
        value: x.code,
      }));
      currencyList.current = response.body.currenciesList;
      setCurrenciesList(currencies);
    } catch (e) {
      console.log(e);
    }
  };

  const onCancel = () => {
    setIsModalOpen(false);
  };

  const onValueChanged = (value) => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    if (!value) {
      return setSelectedCurrency(null);
    }
    const selectedAccount = _.find(currencyList.current, (item) => {
      if (item.code.toLowerCase() === value.toLowerCase()) {
        return true;
      }
    });
    setSelectedCurrency(selectedAccount);
  };

  const onConfirm = async () => {
    try {
      const response = await API.API_Calls.Cards.addCardAccountCurrency({
        walletCurrency: 'SAR',
        walletNumber: reduxState.UserDetails.wallets[0].id,
        addedCurrency: selectedCurrency.code,
        vpan: props.vpan,
      });

      if (response.withError === true) {
        dispatch(SetToast('Not able to send the request', 'danger'));
        return;
      }

      setIsModalOpen(false);
      dispatch(SetToast('Account has been created successfully', 'success'));
      DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.CURRENCY_ADDED);
    } catch (e) {
      console.log(e);
      dispatch(SetToast('Not able to send the request', 'danger'));
    }
  };

  return (
    <SliderModalNew
      isOpen={isModalOpen}
      close={onCancel}
      header={t('cards.addNewCurrency')}>
      <View style={style.mainContainer}>
        <Card style={{marginBottom: 10, paddingVertical: 20}}>
          <SelectInput
            selectedValue={selectedCurrency?.code}
            label={t('cards.selectNewAccountCurrency')}
            isLoading={currenciesList === null}
            options={currenciesList || []}
            onValueChange={onValueChanged}
            name={'newCurrency'}
          />
          {selectedCurrency !== null ? (
            <View style={{flexDirection: 'column'}}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 20,
                }}>
                <Text size={5} weight={'bold'} color={AppStyles.base_color_4}>
                  Fees
                </Text>
                <Amount
                  amount={Util.Functions.MoneyFormat(
                    selectedCurrency?.feeAmount,
                  )}
                  currency={selectedCurrency?.feeCurrency}
                  amountSize={5}
                  currencySize={1}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 20,
                }}>
                <Text size={5} weight={'bold'} color={AppStyles.base_color_4}>
                  Vat
                </Text>
                <Amount
                  amount={Util.Functions.MoneyFormat(
                    selectedCurrency?.vatAmount,
                  )}
                  currency={selectedCurrency?.vatCurrency}
                  amountSize={5}
                  currencySize={1}
                />
              </View>
            </View>
          ) : null}
        </Card>
        <ConfirmSlider
          isDisabled={selectedCurrency === null}
          onConfirm={onConfirm}
        />
      </View>
    </SliderModalNew>
  );
};
