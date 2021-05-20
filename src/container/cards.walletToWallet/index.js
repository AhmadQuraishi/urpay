// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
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
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

export type OnCardSelectType = { isMainWallet: boolean, account: string, type: 'from' | 'to' }
export type BalancesType = { id: string, currency: string, balance: string, maskedVpan: string }
export type SelectedAccountType = { from: { isWallet: boolean, account: string }, to: { isWallet: boolean, account: string } };
export type CardTransferSubmittedValue = {
    type: 'load' | 'unload' | 'exchange',
    amt: string,
    exchangeAmount: string,
    exchangeRate: string,
    vpan: string,
    maskedVpan: string,
    from: { currency: string, currencyCode: string, balance: string, isWallet: boolean },
    to: { currency: string, currencyCode: string, balance: string, isWallet: boolean },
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
        const dispatch = useDispatch();
        const [selectedField, setSelectedField] = React.useState(null);
        const [balances, setBalances] = React.useState<BalancesType[]>(null);
        const [selectedAccounts, setSelectedAccounts] = React.useState<SelectedAccountType>(null);
        const [inputValue, setInputValue] = React.useState(null);
        const [fromBalance, setFromBalance] = React.useState();
        const [exchangeRate, setExchangeRate] = React.useState<{ isLoading: boolean, rate: number }>({
            isLoading: false,
            rate: 0,
        });
        const [submittedValue, setSubmittedValue] = React.useState<CardTransferSubmittedValue>(null);
        const [amount, setAmount] = React.useState(0);
        const [transferAbility, setTransferAbility] = React.useState(true);
        const modalRef = React.useRef();
        const {t} = useTranslation();


        React.useEffect(() => {
           // getCardDetails();
            console.log("reduxState.UserDetails.wallets.id")
            console.log(reduxState.UserDetails)
            console.log(props.route.params.currencyCode)
            if(props.route.params.type==='load'){
              const result = {
                    to: {isWallet: false,account:props.route.params.accountNumber},
                    from: {isWallet: true, account:reduxState.UserDetails.wallets[0].walletNum},
                };
                setSelectedAccounts(result)
                getForexRage("SAR",props.route.params.currency);

            }else{
                const result = {
                    from: {isWallet: false,account:props.route.params.accountNumber},
                    to: {isWallet: true, account:reduxState.UserDetails.wallets[0].walletNum},
                };
                getForexRage("SAR",props.route.params.currency);

                setSelectedAccounts(result)
            }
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
                    console.log('DETAIL: ', card.accountDetails);
                    return ({
                        id: card.accountDetails.accountNumber,
                        currency: card.accountDetails.currency.alphaCode,
                        currencyCode: card.accountDetails.currency.currCode,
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
            setTransferAbility(true);

            modalRef.current.onClose();
            let result;
            if (x.type === "from") {
                result = {
                    to: {isWallet: null},
                    from: {isWallet: x.isMainWallet, account: x.account},
                };
            } else {
                result = {
                    ...selectedAccounts,
                    to: {isWallet: x.isMainWallet, account: x.account},
                };

                setTransferAbility(true);
            }
            setSelectedAccounts(result);
            if (x.type === "from") {
                return;
            } else if (result.from.isWallet === "true" && result.to.isWallet === "true") {
                dispatch(SetToast(t("cards.messages.14"), "danger"));

                if (x.type === "to") {
                    result = {
                        ...selectedAccounts,
                        to: {isWallet: null},
                    };
                    setSelectedAccounts(result);
                    return;
                }
                result = {
                    ...selectedAccounts,
                    to: {isWallet: null},

                };
                setSelectedAccounts(result);

                return;
            }
            const from = getAccountDetails(result.from.account, result.from.isWallet);

        //    setFromBalance(from);
            const to = getAccountDetails(result.to.account, result.to.isWallet);
            if (from.currency !== "SAR" && result.to.isWallet) {
                dispatch(SetToast("Loading the wallet with a foreign currency is not supported", "danger"));
                result = {
                    ...selectedAccounts,
                    to: {isWallet: null},

                };
                setSelectedAccounts(result);

                return;
            }
            if (from.currency === "SAR" || to.currency === "SAR") {
                setTransferAbility(true);
                getForexRage(from.currency, to.currency);
            } else {
                dispatch(SetToast("One of the transfers should be SAR", "danger"));
                result = {
                    ...selectedAccounts,
                    to: {isWallet: null},

                };
                setSelectedAccounts(result);

                return;
            }

        };

        const getForexRage = async (sourceCurrency: string, destinationCurrency: string) => {
            try {
               setExchangeRate({isLoading: true});
                const response = await API.API_Calls.Cards.forexRate({
                    sourceAmount: 1,
                    sourceCurrency: sourceCurrency,
                    destinationCurrency: destinationCurrency,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                setExchangeRate({isLoading: false, rate: response.body.destinationAmount});
                setFromBalance(response.body.destinationAmount)
              return response.body.destinationAmount;
            } catch (e) {
                setExchangeRate({isLoading: false});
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

        const getAccountDetails = (account: string, isWallet: boolean): { currency: string, currencyCode: string, flag: string, balance: string } => {
            // if (!balances) {
            //     return ({});
            // }
            if (isWallet === true) {
                return ({currency: 'SAR', flag: 'SA', balance: reduxState.UserDetails.availableBalance});
            } else{
            //     if (account && isWallet === false) {
              //  const accountDetails = _.find(balances, {id: account});
                return ({
                    currency: props.route.params.currency,
                    currencyCode: props.route.params.currencyCode,
                    flag: Util.Functions.GetCurrencyFlag(props.route.params.currency),
                    balance: props.route.params.balance,
                });
            }
            // else {
            //     return ({});
            // }
        };
 const getRate=async()=>{


    }
        const  onInputChange = async(value) => {
            setTransferAbility(true);
            if(!value){
                setInputValue("Please Enter Amount");
            }else{
                setInputValue(null);
            }
            //setInputValue(null);
            await console.log(getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance);
            console.log("_________________________________",exchangeRate);


                if (value > getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance/exchangeRate.rate && selectedAccounts.from.isWallet ){
                    setInputValue(t("cards.messages.15"));
                    return;
                }else if(value > getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance){
                    setInputValue(t("cards.messages.15"));
                    return;
                }
                console.log("VALUE: ", value);
                setTransferAbility(false);
                setAmount(value);


        };
        // const amountGreater = (value) => {
        //   if (value.amount > getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance) {
        //     setTransferAbility(false);
        //     return t("cards.messages.15");
        //   }
        //
        // };

        const closeConfirm = (isSuccess: boolean) => {
            if (isSuccess) {
                setSubmittedValue(null);
                console.log("HERE IM TRYING TO REFRESH THE PAGE")
                // props.route.params.getCardDetails(props.route.params.vpan)
                props.navigation.navigate('TransactionList');

                console.log("HERE IM TRYING TO REFRESH THE PAGE AGAIN")
                return;
            }
            setSubmittedValue(null);
        };

        const onSubmit = () => {
            // const load = props.route.params.type
            let cur;
            if(props.route.params.type ==="load"){
                cur= getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency;

            }else{
                cur= getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency;

            }
            setSubmittedValue({
                id:props.route.params.accountNumber,
               // action:props.type,
                type: props.route.params.type,
                amt: amount,
                exchangeAmount: amount * exchangeRate.rate,
                cur:cur,
                exchangeRate: exchangeRate.rate,
                vpan: props.route.params.vpan,
                maskedVpan:props.route.params.accountNumber,
                from: {
                    currency: getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency,
                    currencyCode: getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currencyCode,
                    balance: getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance,
                    isWallet: selectedAccounts.from.isWallet,
                },
                to: {
                    currency: getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency,
                    currencyCode: getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currencyCode,
                    balance: getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).balance,
                    isWallet: selectedAccounts.to.isWallet,
                },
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
                                <Cards_WalletToWallet_SelectionField onClick={()=>{}}
                                                                     label={'From'}
                                                                     maskedVpan={balances ? balances[0].maskedVpan : ''}
                                                                     isWallet={selectedAccounts.from.isWallet}
                                                                     balance={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance}
                                                                     currency={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency}
                                                                     countryCode={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).flag}/>
                                <Cards_WalletToWallet_SelectionField onClick={()=>{}}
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
                                        <Text size={5} weight={"regular"} style={[style.label]}>Amount
                                            in {props.route.params.type ==='load'?getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency:getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency}</Text>
                                        {
                                            exchangeRate.rate ?
                                                <Text size={3}>
                                                   1 SAR = {props.route.params.type === 'load'?<>{exchangeRate.rate} {getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency}</>:<>{exchangeRate.rate} {getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency}</>}
                                                </Text>
                                                : null
                                        }
                                    </View>
                                    {
                                        exchangeRate.rate ?
                                            <InputField validationMessage={inputValue}
                                                        keyboardType={"numeric"}
                                                        placeholder={"0.00"}
                                                        onChange={onInputChange}/>
                                            : null
                                    }
                                    {/*<InputField validationMessage={inputValue}*/}
                                    {/*            keyboardType={"numeric"}*/}
                                    {/*            placeholder={"0.00"}*/}
                                    {/*            onChange={onInputChange}/>*/}
                                </View>
                                <Button label={"Transfer"} disabled={transferAbility} action={onSubmit}
                                        style={{marginTop: 30}}/>
                            </PageContainer>
                    }
                </PageContainer>
                {/*{*/}
                {/*    selectedField !== null &&*/}
                {/*    <SliderModal ref={modalRef} onClose={closeWalletSelection.bind(this, true)} isModal={false}*/}
                {/*                 heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>*/}
                {/*        <Cards_WalletToWallet_Select close={closeWalletSelection.bind(this, false)}*/}
                {/*                                     selectedAccounts={selectedAccounts}*/}
                {/*                                     onSelect={()=>{}}*/}
                {/*                                     cardsList={balances}*/}
                {/*                                     type={selectedField}/>*/}
                {/*    </SliderModal>*/}
                {/*}*/}
                {
                    submittedValue !== null &&
                    <TransferProcess transferType={'betweenCards'} sendTo={submittedValue} amount={submittedValue.amt}
                                     close={closeConfirm}/>
                }
            </>
        );
    }
;
