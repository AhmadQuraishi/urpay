// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import _ from 'lodash';
import type {ReducerTypes} from '../../redux/redux.reducers';
import API from '../../api';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import PageContainer from '../../components/PageContainer';
import {Cards_WalletToWallet_Select} from './selectWallet';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import {Cards_WalletToWallet_SelectionField} from './selectionField';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import InputField from '../../components/inputFields/TextInputField';
import Text from '../../components/Text';
import style from './style';
import Button from '../../components/Button';
import {TransferProcess} from '../../components/TransferProcess';

export type OnCardSelectType = { isMainWallet: boolean, account: string, type: 'from' | 'to' }
export type BalancesType = { id: string, currency: string, balance: string, maskedVpan: string }
export type SelectedAccountType = { from: { isWallet: boolean, account: string }, to: { isWallet: boolean, account: string } };
export type CardTransferSubmittedValue = {
    amt: string,
    vpan: string,
    from: { currency: string, amount: string, isWallet: boolean },
    to: { currency: string, amount: string, isWallet: boolean },
}
type Props = {
    route: {
        params: {
            vpan: string,
        }
    }
}
export const Card_WalletToWallet = (props: Props) => {
        const reduxState: ReducerTypes = useSelector(state => state);
        const [selectedField, setSelectedField] = React.useState(null);
        const [balances, setBalances] = React.useState<BalancesType[]>(null);
        const [selectedAccounts, setSelectedAccounts] = React.useState<SelectedAccountType>(null);
        const [exchangeRage, setExchangeRage] = React.useState<{ isLoading: boolean, rate: number }>({
            isLoading: false,
            rate: 0,
        });
        const [submittedValue, setSubmittedValue] = React.useState<CardTransferSubmittedValue>(null);
        const modalRef = React.useRef();
        const {t} = useTranslation();


        React.useEffect(() => {
            getCardDetails();
        }, []);

        const getCardDetails = async () => {
            try {
                const response = await API.API_Calls.Cards.getCardsDetails({
                    cardId: props.route.params.vpan,
                    customerCode: reduxState.UserDetails.consumerId,
                });
                setBalances();
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                response.body.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan;
                const details = response.body.accountDetailsList.map(card => {
                    return ({
                        id: card.accountDetails.accountNumber,
                        currency: card.accountDetails.currency.alphaCode,
                        balance: card.accountDetails.availableBalance,
                        maskedVpan: response.body.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan,
                    });
                });
                setBalances(details);
                setSelectedAccounts({from: {isWallet: true}, to: {isWallet: null}});
            } catch (e) {

            }

        };

        const goBack = () => {
            props.navigation.goBack();
        };

        const onCardSelected = (x: OnCardSelectType) => {
            //close modal
            modalRef.current.onClose();
            let result;
            if (x.type === 'from') {
                result = {
                    to: {isWallet: null},
                    from: {isWallet: x.isMainWallet, account: x.account},
                };
            } else {
                result = {
                    ...selectedAccounts,
                    to: {isWallet: x.isMainWallet, account: x.account},
                };
            }
            setSelectedAccounts(result);
            const from = getAccountDetails(result.from.account, result.from.isWallet);
            const to = getAccountDetails(result.to.account, result.to.isWallet);
            getForexRage(from.currency, to.currency);
        };

        const getForexRage = async (sourceCurrency: string, destinationCurrency: string) => {
            try {
                setExchangeRage({isLoading: true});
                const response = await API.API_Calls.Cards.forexRate({
                    sourceAmount: 1,
                    sourceCurrency: sourceCurrency,
                    destinationCurrency: destinationCurrency,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                setExchangeRage({isLoading: false, rate: response.body.destinationAmount});
            } catch (e) {
                setExchangeRage({isLoading: false});
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
                console.log(e);
            }
        };

        const closeWalletSelection = (isModal: boolean) => {
            if (isModal === true) {
                setSelectedField(null);
            } else {
                modalRef.current.onClose();
            }
        };

        const selectedFieldAction = (type: 'from' | 'to') => {
            setSelectedField(type);
        };

        const getAccountDetails = (account: string, isWallet: boolean): { currency: string, flag: string, balance: string } => {
            if (!balances) {
                return ({});
            }
            if (isWallet === true) {
                return ({currency: 'SAR', flag: 'SA', balance: reduxState.UserDetails.availableBalance});
            } else if (account && isWallet === false) {
                const accountDetails = _.find(balances, {id: account});
                return ({
                    currency: accountDetails.currency,
                    flag: Util.Functions.GetCurrencyFlag(accountDetails.currency),
                    balance: accountDetails.balance,
                });
            } else {
                return ({});
            }
        };

        const onInputChange = (value) => {
            console.log('---', value);
        };

        const closeConfirm = () => {
            setSubmittedValue(null);
        };

        const onSubmit = (values: any) => {
            console.log(values);
            setSubmittedValue({
                amt: '1000',
                vpan: '*2324',
                from: {currency: 'SAR', balance: '4000', isWallet: true},
                to: {currency: 'USD', balance: '50', isWallet: false},
            });
        };

        return (
            <>
                <PageContainer withPadding={false} withScroll={false}>
                    <AppHeader headerText={t('cards.walletToWallet')} leftIcon={{icon: 'Back', action: goBack}}
                               style={{backgroundColor: AppStyles.primary_color_2}}/>
                    {
                        selectedAccounts === null ? <ActivityIndicator size={'small'}/>
                            :
                            <PageContainer withScroll={true} withPadding={true} style={{paddingTop: 20}}>
                                <Cards_WalletToWallet_SelectionField onClick={selectedFieldAction.bind(this, 'from')}
                                                                     label={'From'}
                                                                     maskedVpan={balances ? balances[0].maskedVpan : ''}
                                                                     isWallet={selectedAccounts.from.isWallet}
                                                                     balance={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance}
                                                                     currency={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency}
                                                                     countryCode={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).flag}/>
                                <Cards_WalletToWallet_SelectionField onClick={selectedFieldAction.bind(this, 'to')}
                                                                     label={'To'}
                                                                     maskedVpan={balances ? balances[0].maskedVpan : ''}
                                                                     isWallet={selectedAccounts.to?.isWallet}
                                                                     balance={getAccountDetails(selectedAccounts.to?.account, selectedAccounts.to?.isWallet).balance}
                                                                     currency={getAccountDetails(selectedAccounts.to?.account, selectedAccounts.to?.isWallet).currency}
                                                                     countryCode={getAccountDetails(selectedAccounts.to?.account, selectedAccounts.to?.isWallet).flag}/>

                                <View style={{marginTop: 10}}>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}>
                                        <Text size={5} weight={'regular'} style={[style.label]}>Amount</Text>
                                        {
                                            exchangeRage.rate ?
                                                <Text size={3}>
                                                    1 {getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency} = {exchangeRage.rate} {getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency}
                                                </Text>
                                                : null
                                        }
                                    </View>
                                    <InputField validationMessage={'Please enter'} keyboardType={'numeric'}
                                                placeholder={'0.00'}
                                                onChange={onInputChange}/>
                                </View>
                                <Button label={'Transfer'} action={onSubmit} style={{marginTop: 30}}/>
                            </PageContainer>
                    }
                </PageContainer>
                {
                    selectedField !== null &&
                    <SliderModal ref={modalRef} onClose={closeWalletSelection.bind(this, true)} isModal={false}
                                 heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                        <Cards_WalletToWallet_Select close={closeWalletSelection.bind(this, false)}
                                                     selectedAccounts={selectedAccounts}
                                                     onSelect={onCardSelected}
                                                     cardsList={balances}
                                                     type={selectedField}/>
                    </SliderModal>
                }
                {
                    submittedValue !== null &&
                    <TransferProcess transferType={'betweenCards'} sendTo={submittedValue} amount={submittedValue.amt}
                                     close={closeConfirm}/>
                }
            </>
        );
    }
;
