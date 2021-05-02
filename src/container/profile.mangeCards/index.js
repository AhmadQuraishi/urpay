//@flow

import React from 'react';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/native';
import {Animated, Easing, View, I18nManager, TouchableOpacity, ScrollView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import API from '../../api';
import style from '../../components/TopupProcess/style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {ActionSheet} from '../../components/ActionSheet';
import {CardRow} from './cardRow';
import {Loader} from '../../components/Loader';
import {SliderModal} from '../../components/SliderModal';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {}

export const MangeCards = (props: Props) => {
    const [loading, setLoading] = React.useState(false);
    const [savedCards, setSavedCards] = React.useState([]);
    const reduxState: ReducerTypes = useSelector(state => state);
    const [openModal, setOpenModal] = React.useState(false);
    const selectedCard = React.useRef(null);
    const [nickName, setNickName] = React.useState('');
    const modalRef = React.useRef();
    const dispatch = useDispatch();
    const {t} = useTranslation();

    React.useEffect(() => {
        console.log('here is useEffect');
        getSavedList();
    }, []);


    const onAddCard = React.useCallback(() => {
        props.navigation.push('ProfileManageCardsAddCard');
    }, []);


    const getSavedList = async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.Payments.getConsumerSavedCard({
                consumerPartyId: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                setLoading(false);
                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            let savedCardList = response.body;
            let defaultCard;
            savedCardList.find((element, index) => {
                if (element.isPrimary === true) {
                    console.log('we are inside logic', element, index);
                    defaultCard = element;
                    delete savedCardList[index];
                    return ({elm: element, index: index});
                }
            });

            console.log('here is the primary', defaultCard);
            if (defaultCard !== undefined) {
                savedCardList.unshift(defaultCard);
            }

            setSavedCards(savedCardList);
            setLoading(false);

        } catch (e) {
            console.log('e', e);
            setLoading(false);
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));

        }
    };


    const remove = async (cardId) => {
        try {
            console.log('we are in remove carss', cardId);
            selectedCard.current = cardId;
            setLoading(true);
            const response = await API.API_Calls.Payments.deleteSavedCard({
                consumerId: reduxState.UserDetails.consumerId,
                savedCardId: selectedCard.current,

            });
            if (response.withError === true) {
                selectedCard.current = null;
                setLoading(false);
                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }

            setLoading(true);
            selectedCard.current = null;
            await getSavedList();
            return dispatch(SetToast('the chad has been deleted', 'success'));

        } catch (e) {
            setLoading(false);
            selectedCard.current = null;
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));

        }
    };
    const cardRemoveAlert = (card) => {
        console.log('here is your card ', card);
        Util.Functions.Alert('Remove card', ` Are you sure yuo want to remove ${card.cardAlias} ?`, '0', 'Yes', 'Cancel', (id, isSuccess) => {
            if (isSuccess === true) {
                console.log('here is your card ', card);
                remove(card.savedCardId);
            }
        });
    };


    const setDefault = async (id, value) => {

        try {

            setOpenModal(false);
            setLoading(true);
            selectedCard.current = id;
            console.log('here is the id', selectedCard.current);
            const response = await API.API_Calls.Payments.updateSavedCard({
                isPrimary: value,
                savedCardId: selectedCard.current,
            });
            if (response.withError === true) {
                selectedCard.current = null;
                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

            }
            selectedCard.current = null;
            getSavedList();
            return dispatch(SetToast('card has been set primary', 'success'));
        } catch (e) {
            setLoading(false);
            selectedCard.current = null;

            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };
    const updateCardName = (id) => {

        selectedCard.current = id;

        setOpenModal(true);
        console.log('here is fine the element id', selectedCard.current);
    };

    const updateCard = async () => {
        try {
            console.log('here is fine updateCard ', selectedCard.current);
            setOpenModal(false);
            setLoading(true);
            const response = await API.API_Calls.Payments.updateSavedCard({
                cardAlias: nickName,
                savedCardId: selectedCard.current,
            });
            if (response.withError === true) {
                selectedCard.current = null;

                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            selectedCard.current = null;

            getSavedList();
            return dispatch(SetToast('card has been updated seccssfully', 'success'));

        } catch (e) {
            setLoading(false);
            selectedCard.current = null
            ;
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }


    };

    const goBack = () => {
        props.navigation.reset({
            index: 0,
            routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}, {name: PrivateRoutes.DASHBOARD.PROFILE}],
        });
    };

    const onClose = () => {
        modalRef.current.close;
    };
    return (
        <View>
            <AppHeader headerText={t('profile.mangeCards')}
                       leftIcon={{icon: 'Back', action: goBack}}
                       rightIcon={[{icon: 'Plus', action: onAddCard}]}
            />

            {
                loading && <Loader visible={true}/>
            }
            {loading ? null : savedCards.length === 0 ?
                <Icon name={'Empty_Saved_Cards'} style={{width: 300, height: 300, alignSelf: 'center'}}/> :
                <ScrollView contentContainerStyle={{paddingHorizontal: 10}}>
                    {savedCards.map((element, index) =>
                        <CardRow element={element} updateCardName={updateCardName} setDefault={setDefault}
                                 cardRemoveAlert={cardRemoveAlert}/>,
                    )}
                </ScrollView>}
            {openModal &&
            <SliderModal ref={modalRef} onClose={() => modalRef.current.onClose()} bgColor={AppStyles.base_color_10}
                         isModal={false}
                         heightSizes={[500]} selectedHeightIndex={1}>
                <View style={{justifyContent: 'space-between', paddingTop: 30, paddingHorizontal: 20}}>
                    <TouchableOpacity onPress={onClose} hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
                                      style={style.closeIcon}>
                        <Icon name={'Cancel'} width={20} height={20} fill={AppStyles.base_color_10}/>
                    </TouchableOpacity>
                    <InputField
                        name={'nickName'}
                        label={'Nick Name'}
                        value={nickName}
                        styleType={1}
                        placeholder={'Nick Name'}
                        onChange={(value) => setNickName(value)}
                        type={'text'}
                        maxLength={15}/>

                    <Button label={'Submit'} action={updateCard} type={'primary'}
                            style={{marginTop: 30}}/>
                </View>
            </SliderModal>}

        </View>
    );
};
