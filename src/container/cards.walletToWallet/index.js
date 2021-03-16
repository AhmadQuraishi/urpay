// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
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

type Props = {
    route: {
        params: {
            cardId: string,
        }
    }
}
export const Card_WalletToWallet = (props: Props) => {
        const reduxState: ReducerTypes = useSelector(state => state);
        const [selectedField, setSelectedField] = React.useState(null);
        const [balances, setBalances] = React.useState<{ id: string, currency: string, balance: string }[]>(null);
        const modalRef = React.useRef();
        const {t} = useTranslation();


        React.useEffect(() => {
            getCardDetails();
        }, []);

        const getCardDetails = async () => {
            try {
                const response = await API.API_Calls.Cards.getCardsDetails({
                    cardId: props.route.params.cardId,
                    customerCode: reduxState.UserDetails.consumerId,
                });
                setBalances();
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }


            } catch (e) {

            }

        };

        const goBack = () => {
            props.navigation.goBack();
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


        const onSubmit = (values: any) => {
            console.log(values);
        };

        return (
            <>
                <PageContainer withPadding={false} withScroll={false}>
                    <AppHeader headerText={t('cards.walletToWallet')} leftIcon={{icon: 'Back', action: goBack}}
                               style={{backgroundColor: AppStyles.primary_color_2}}/>
                    <PageContainer withScroll={true} withPadding={true} style={{paddingTop: 20}}>
                        <Cards_WalletToWallet_SelectionField onClick={selectedFieldAction.bind(this, 'from')} label={'From'}
                                                             currency={'USD'} countryCode={'US'}/>
                        <Cards_WalletToWallet_SelectionField onClick={selectedFieldAction.bind(this, 'to')} label={'To'}
                                                             currency={'SAR'} countryCode={'SA'}/>
                    </PageContainer>
                </PageContainer>
                {
                    selectedField !== null &&
                    <SliderModal ref={modalRef} onClose={closeWalletSelection.bind(this, true)} isModal={false}
                                 heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                        <Cards_WalletToWallet_Select close={closeWalletSelection} cardNumber={2343}
                                                     cardsList={[
                                                         {currency: 'SAR', balance: 2343},
                                                         {currency: 'USD', balance: 1000},
                                                     ]}/>
                    </SliderModal>
                }
            </>
        );
    }
;
