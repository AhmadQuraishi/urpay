// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import moment from 'moment';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import style from './style';
import Text from '../../components/Text';
import {ListView} from '../../components/ListView';
import {Loader} from '../../components/Loader';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Tabs} from '../../components/Tabs';
import {TransactionSearch} from './search';
import type {SearchValuesType} from './search';
import {CardsSlider} from '../../components/Cards.Slider';
import {_AccountsList} from './accountsList';
import {_WalletTransactions} from './walletTransactions';
import PageContainer from '../../components/PageContainer';
import {_AccountTransactions} from './accountTransactions';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SliderModalNew} from '../../components/SliderModal.New';

type Props = {};
export const TransactionsList = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const [isWalletAccountSelected, setIsWalletAccountSelected] = React.useState(true);
    const [cardId, setCardId] = React.useState(null);
    const [cardList, setCardList] = React.useState(null);
    //used to show the loader over the page(on clear all for example)
    const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);


    const goBack = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    }, []);

    const viewCard = () => {
        props.navigation.navigate(PrivateRoutes.CARDS.CARD_DETAILS, {
            cards: cardList,
        });
    };

    return (
        <View style={{backgroundColor: AppStyles.body_bg_color_4, flex: 1}}>
            <AppHeader headerText={t('transactions.transactions')} leftIcon={{icon: 'Back', action: goBack}}
                       style={{backgroundColor: AppStyles.primary_color_2}}/>
            <_AccountsList setIsWallet={setIsWalletAccountSelected} setCardId={setCardId} setCardList={setCardList}/>

            <PageContainer withScroll={false}>
                <Card onPress={viewCard} style={{
                    marginBottom: 10, paddingVertical: 20, paddingHorizontal: 10,
                    flexDirection: 'row',
                    justifyContent: 'space-between', alignItems: 'center',
                }}>
                    <View>
                        <Text size={6} type={'label'} style={{color: AppStyles.supporting_color_4}}>View Cards</Text>
                    </View>
                    <Icon name={'RightArrow'} width={20} height={20}
                          fill={AppStyles.primary_color_3}/>
                </Card>
                {
                    isWalletAccountSelected === true ?
                        <_WalletTransactions/>
                        : <_AccountTransactions cardId={cardId}/>
                }
            </PageContainer>
            <Loader visible={isLoaderShowing}/>
        </View>
    );
};
