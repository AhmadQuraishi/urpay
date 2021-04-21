// @flow
import * as React from 'react';
import {View, ScrollView, RefreshControl, Animated} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Dashboard_TopSection} from './topSection';
import {Dashboard_QuickTransfers} from './quickTransfers';
import {Dashboard_MarketPlace} from './marketPlace';
import {Promotions} from '../../components/Promotions';
import {Dashboard_Promotions} from './promotions';
import {Dashboard_TransactionsList} from './transactionList';
import {Dashboard_Tier} from './tier';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {Dashboard_NotificationPermission} from './notificationPermission';
import {DashboardHeader} from './header';
import {Card_Main_Container} from "../../components/Card.Main.Container";
import Button from "../../components/Button";
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import FormBody from "../../components/FormBody";
import {Form} from "../../components/Form";
import style from "../sendMoney.beneficiaries.create/style";
import {CircleIconView} from "../../components/CircleIconView";
import {Section_Container} from "../../components/Section.Container";
import CardNew from "../../components/CardNew";
import {Cards_Management} from "../cards.management";
import {Cards_Actions} from "../cards.actions";



type Props = {};
export const Dashboard = (props: Props): any => {
    const currentOffset = React.useRef(0);
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [refreshing, setRefreshing] = React.useState(false);
    const disableTxnModalSlider = React.useRef(false);
    //used to show and hide txn list
    const modalRef = React.useRef();
    // const dispatch =


    React.useEffect(() => {
        const unsubscribe = props.navigation.addListener('focus', () => {
            dispatch(SetIsTabsShowing(true));
        });
        return unsubscribe;
    }, []);

    const onRefresh = async () => {
        try {
            //todo check with business if we have to show an error message in case of not able to get data while refreshing
            setRefreshing(true);
            await Util.SharedProcess.GetWalletDetails(reduxState.UserDetails.wallets[0].id);
            setRefreshing(false);
        } catch (e) {
            setRefreshing(false);
        }
    };

    /**
     * used to check if the transaction list is empty, if yes then we are not going to show it in
     * scroll
     * @param isEmpty
     */
    const transactionsListStatus = (isEmpty: booelan) => {
        if (isEmpty === false) {
            disableTxnModalSlider.current = true;
        }
    };

    return (
        <>
            <DashboardHeader animationVar={yAnimatedValue}/>
            <ScrollView horizontal={false} pagingEnabled={false} bounces={true} scrollEventThrottle={16}
                        onScroll={Animated.event([{nativeEvent: {contentOffset: {y: yAnimatedValue}}}])}
                        refreshControl={<RefreshControl style={{backgroundColor: AppStyles.body_bg_color_4}}
                                                        tintColor={ AppStyles.primary_color_2}
                                                        colors={[AppStyles.primary_color_2]}
                                                        refreshing={refreshing}
                                                        onRefresh={onRefresh}/>}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingBottom: 200 + AppStyles.tabs_height,
                            backgroundColor: AppStyles.body_bg_color_4,
                        }}>
                {/*<Dashboard_TopSection/>*/}
                {/*{*/}
                {/*    reduxState.UserDetails.isNotificationAlertShowing &&*/}
                {/*    <Dashboard_NotificationPermission/>*/}
                {/*}*/}
                {/*{*/}
                {/*    reduxState.UserDetails.wallets[0].tier !== Util.Constants.TIERS_LIST.C &&*/}
                {/*    <Dashboard_Tier/>*/}
                {/*}*/}
                <View style={{marginTop:40}}/>
                <Dashboard_QuickTransfers/>
                <Dashboard_MarketPlace/>
                <Card_Main_Container iconAction={()=>{}} height={33} leftTitleBottom={"33,33,222"}
                                     rightTitleTop={"864795830"} leftTitleBottomExt={"SAR"} leftTitleTop={"Main Account"}/>
                {/*<Dashboard_Promotions/>*/}
                <Button label={"Fahad Muhammad Aldughaiyem"} action={()=>{}} icon={"More"}/>
               {/*<View>*/}
               {/* <Form initialValues={{ reasonForDispute: "", disputeDescription: "" }} onSubmit={()=>{}} >*/}
               {/*     {({ handleSubmit, submitting }) => (*/}
               {/*         <FormBody handleKeyboard={false} backgroundColor={"transparent"} >*/}

               {/*             <Field name={'iban'} placeholder={'whatever'} type={'password'}*/}
               {/*                    keyboardType={'default'} style={style.fieldStyle}*/}
               {/*                    label={'beneficiaries'} component={InputField} />*/}
               {/*             <Button label={"Confirm"} action={handleSubmit} disabled={submitting} style={"primary"} />*/}
               {/*         </FormBody>*/}
               {/*     )*/}
               {/*     }*/}
               {/* </Form>*/}


               {/*    <Section_Container currency={"Sar"} amount={"22"}*/}
               {/*                       status={"Paid"} title={"StarBucks"} icon={{type:"text",bg:'pink',label:"modhi",withShadow:true,icon2:{name:"More",color:"black"},bg2:"grey"}}/>*/}

              {/* /!*</View>*!/*/}
              {/*  <CardNew cardNum={"2345543245679876"} expireyDate={"October 13, 2014 11:13:00"}*/}
              {/*           cardHolderName={"Modhi Muhammad"} securityCode={"322"}*/}
              {/*/>*/}
               <Cards_Management/>
               <Cards_Actions/>
            </ScrollView>
            {/*<Dashboard_TransactionsList modalRef={modalRef} txnListStatus={transactionsListStatus}/>*/}
        </>
    );
};
