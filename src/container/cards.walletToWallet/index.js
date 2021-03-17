// @flow
import * as React from 'react';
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

export type OnCardSelectType = { isMainWallet: boolean, account: string, type: 'from' | 'to' }
export type BalancesType = { id: string, currency: string, balance: string, maskedVpan: string }
type SelectedAccountType = { from: { isWallet: boolean, account: string }, to: { isWallet: boolean, account: string } };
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
                setSelectedAccounts({from: {isWallet: true}, to: {isWallet: false, account: details[1].id}});
            } catch (e) {

            }

        };

        const goBack = () => {
            props.navigation.goBack();
        };

        const onCardSelected = (x: OnCardSelectType) => {
            //close modal
            modalRef.current.onClose();
            if (x.type === 'from') {
                setSelectedAccounts({
                    ...selectedAccounts,
                    from: {isWallet: x.isMainWallet, account: x.account},
                });
            } else {
                setSelectedAccounts({
                    ...selectedAccounts,
                    to: {isWallet: x.isMainWallet, account: x.account},
                });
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
            if (isWallet === true) {
                return ({currency: 'SAR', flag: 'SA', balance: reduxState.UserDetails.availableBalance});
            } else {
                const accountDetails = _.find(balances, {id: account});
                return ({
                    currency: accountDetails.currency,
                    flag: Util.Functions.GetCurrencyFlag(accountDetails.currency),
                    balance: accountDetails.balance,
                });
            }
        };

        const onSubmit = (values: any) => {
            console.log(values);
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
                                                                     maskedVpan={balances[0].maskedVpan}
                                                                     isWallet={selectedAccounts.from.isWallet}
                                                                     balance={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).balance}
                                                                     currency={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).currency}
                                                                     countryCode={getAccountDetails(selectedAccounts.from.account, selectedAccounts.from.isWallet).flag}/>
                                <Cards_WalletToWallet_SelectionField onClick={selectedFieldAction.bind(this, 'to')}
                                                                     label={'To'}
                                                                     maskedVpan={balances[0].maskedVpan}
                                                                     isWallet={selectedAccounts.to.isWallet}
                                                                     balance={getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).balance}
                                                                     currency={getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).currency}
                                                                     countryCode={getAccountDetails(selectedAccounts.to.account, selectedAccounts.to.isWallet).flag}/>
                            </PageContainer>
                    }
                </PageContainer>
                {
                    selectedField !== null &&
                    <SliderModal ref={modalRef} onClose={closeWalletSelection.bind(this, true)} isModal={false}
                                 heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                        <Cards_WalletToWallet_Select close={closeWalletSelection.bind(this, false)}
                                                     onSelect={onCardSelected}
                                                     cardsList={balances}
                                                     type={selectedField}/>
                    </SliderModal>
                }
            </>
        );
    }
;
