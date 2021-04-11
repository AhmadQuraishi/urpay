// @flow
import * as React from 'react';
import {ScrollView, View,FlatList} from 'react-native';
import API from '../../api';
import {Util} from '../../util';
import {Topup_Loyalty_Confirm} from './confirm';
import Amount_Card from '../../components/Cards.AmountCard';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import style from './style';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';
import {useEffect} from 'react';


type Props = {
    route: {
        params: {
            topUpOptionId: string
        }
    }
};

const Topup_LoyeltyCards = (props) => {
    const {t} = useTranslation();
    const [enteredAmt,setEnteredAmt] =React.useState(null);
    const [showLoyaltyConfirm,setshowLoyaltyConfirm] =React.useState(false)


    const setAmountAction = async (value) => {
        setEnteredAmt(value)
        setshowLoyaltyConfirm(true)
            }


    const closePaymentProcess = () => {
        setshowLoyaltyConfirm(false);
    };


    const onSuccess = (amount: string) => {
        setshowLoyaltyConfirm(false);
        props.navigation.navigate('TopupSuccess', {amt: Util.Functions.MoneyFormat(amount)});
    };

    const onClose = () => {
        props.navigation.goBack();
    };

    const renderItem = ({ item, index }) => (
        <View style={style.singleCardView} key={index}>
            <Amount_Card topContent={item.amount} bottomContent={item.currency} onPress={()=>setAmountAction(item.amount)}/>
        </View>
    )

    const amounts=[{amount:'50',currency:'SAR'},{amount:'150',currency:'SAR'},{amount:'500',currency:'SAR'},{amount:'50',currency:'SAR'},{amount:'50',currency:'SAR'},{amount:'50',currency:'SAR'},{amount:'50',currency:'SAR'}]

        return (
          <View style={{flex: 1,backgroundColor: AppStyles.body_bg_color_4}}>
                    <AppHeader headerText={t('topUp.addMoney')} leftIcon={{icon:'Back', action: onClose}}/>
                    <ScrollView contentContainerStyle={{padding:AppStyles.page_padding}}>
                      <Text size={5} weight={'light'} style={style.topText}>{t('topUp.messages.6')}</Text>
                  <FlatList
                      data={amounts}
                      horizontal={false}
                      numColumns={3}
                      renderItem={renderItem}
                      keyExtractor={(item) => item.amount}
                  />
                    </ScrollView>
                    {
                        showLoyaltyConfirm === true &&
                        <Topup_Loyalty_Confirm amt={enteredAmt} onSuccess={onSuccess} onClose={closePaymentProcess}/>
                    }
                </View>
        );

}




export default Topup_LoyeltyCards;
