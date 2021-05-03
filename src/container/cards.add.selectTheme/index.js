// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import PageContainer from '../../components/PageContainer';
import {Title} from '../../components/Title';
import {Cards_SelectCard_CardsList} from './cardsList';
import Button from '../../components/Button';
import {PrivateRoutes} from '../../routes/RoutesList';
import {CardsList_CardsType} from './cardType';
import type {AddressCreationSubmitValuesType} from '../addresses.create';
import type {CardType, SetAddressPropType} from './cardType';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {TransferProcess} from '../../components/TransferProcess';
import {Util} from '../../util';
import type {CardDetailsStateType} from '../../components/TransferProcess';
import {useNavigation} from '@react-navigation/core';


type Props = {
    route: {
        params: {
            cardIndex: number
        }
    }
};
export const Cards_Add_SelectTheme = (props: Props) => {
        const reduxState: ReducerTypes = useSelector(state => state);
        const dispatch = useDispatch();
        const navigation = useNavigation();
        const [selectedCardIndex, setSelectedCardIndex] = React.useState(0);
        const [txnDetails, setTxnDetails] = React.useState<CardDetailsStateType>(null);
        const [address, setAddress] = React.useState<SetAddressPropType>({type: 'digital', address: null});

        const goBack = () => {
            if (props.navigation.canGoBack()) {
                props.navigation.goBack();
            } else {
                props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
            }
        };

        const setSelectedCard = (index: number) => {
            setSelectedCardIndex(index);
        };

        const closeTxn = (isSuccess: boolean) => {
            if (isSuccess === true) {
              props.navigation.reset({ index: 0, routes: [{ name: PrivateRoutes.CARDS.CARDS_LIST }] });
            } else {
                setTxnDetails(null);
            }
        };

        const setSelectedTheme = (index: number) => {

        };

        const submit = async () => {
            try {
                let addressRole;
                const cardType = address.type === 'plastic' ? API.CONSTANTS.CARDS_TYPE.PLASTIC : API.CONSTANTS.CARDS_TYPE.DIGITAL;
                const cardProduct = Util.Constants.CARDS_PRODUCTS_LIST[props.route.params.cardIndex].id;
                if (address.type === 'plastic') {
                    addressRole = address.address.isDefault === true ? API.CONSTANTS.CARDS_ADDRESS_ROLE.DEFAULT : API.CONSTANTS.CARDS_ADDRESS_ROLE.OTHER;
                }
                setTxnDetails({
                    cardProduct: cardProduct,
                    cardType: cardType,
                    applicationAddress: address.type === 'plastic' ? {
                        city: address.address.city.value,
                        addressRole: addressRole,
                    } : {},
                   // embossingName: reduxState.UserDetails.consumerName.en,
                    userId: reduxState.UserDetails.consumerId || '',
                    walletNumber: reduxState.UserDetails.wallets[0].id,
                });
                // const response = await API.API_Calls.Cards.cardIssuance({
                //     applicationAddress: address.type === 'plastic' ? {
                //         city: address.address.city.value,
                //         addressRole: addressRole,
                //     } : {},
                //     cardProduct: cardProduct,
                //     cardType: cardType,
                //     embossingName: reduxState.UserDetails.consumerName.en,
                //     userId: reduxState.UserDetails.consumerId,
                //     walletNumber: reduxState.UserDetails.wallets[0].id,
                // });
                // if (response.withError === true) {
                //     dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                // }
                // props.navigation.push(PrivateRoutes.CARDS.ADD_NEW_ADDRESS);
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        };

        return (
            <>
                <PageContainer withPadding={false}>
                    <AppHeader headerText={'Product Type'} leftIcon={{icon: 'Back', action: goBack}}/>
                    <PageContainer withPadding={true} withScroll={true}
                                   style={{paddingTop: 20, paddingBottom: 20, flex: 1}}>
                        <View style={{flex: 1}}>
                            <Title title={'SELECT THEME'}/>
                            <Cards_SelectCard_CardsList setSelectedCardIndex={setSelectedTheme}
                                                        selectedCardIndex={props.route.params.cardIndex}/>
                            <CardsList_CardsType setAddress={setAddress}/>
                            {/*<Cards_SelectCard_Features selectedCardIndex={selectedCardIndex}/>*/}
                        </View>
                        <Button label={'Select'} action={submit}
                                disabled={address.type === 'plastic' && address.address === null} type={'primary'}
                                style={{marginTop: 20}}/>
                    </PageContainer>
                </PageContainer>
                {
                    txnDetails !== null &&
                    <TransferProcess transferType={'issueNewCard'}
                                     sendTo={txnDetails} amount={0}
                                     close={closeTxn}/>
                }
            </>
        );
    }
;
