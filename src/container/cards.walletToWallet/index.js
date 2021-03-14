// @flow
import * as React from "react";
import { Animated, View ,TouchableOpacity } from "react-native";
import Passcode from "../../components/Passcode";
import { Loader } from "../../components/Loader";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { PrivateRoutes, PublicRoutes } from "../../routes/RoutesList";
import { AppStyles } from "../../App.style";
import { AppHeader } from "../../components/AppHeader";
import { Tabs } from "../../components/Tabs";
import { Cards_CreditCard2 } from "../../components/Cards.CreditCard2";
import style from "../cards/style";
import {Cards_Pockets} from '../cards.pockets';
import Text from '../../components/Text'
import Switcher from '../../components/inputFields/Switcher';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {useRef} from "react";
import {Amount} from '../../components/Amount';


export const Card_WalletToWallet = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
    const [walletTab, setWalletTab] = React.useState(0);
    const textRef = useRef(t('cards.TransferFrom'))


    const onTabChanged = React.useCallback(async (selectedIndex) => {
        if (selectedIndex !== selectedTabIndex) {
            setSelectedTabIndex(selectedIndex);
            switch (selectedIndex) {
                case 0:
                    textRef.current = t('cards.TransferFrom')
                    break;
                case 1:
                    textRef.current = t('cards.TransferTo')
                    break;
            }
        }
    }, [selectedTabIndex]);

    const onWalletTabChange = React.useCallback(async (selectedIndex) => {
        if (selectedIndex !== walletTab) {
            setWalletTab(selectedIndex);
        }
    }, [walletTab]);


    const goBack = () => {
        props.navigation.goBack();
    };

    return (
        <View style={{flex:1}}>
            <AppHeader headerText={t("cards.walletToWallet")} leftIcon={{ icon: "Back", action: goBack }}
                       style={{ backgroundColor: AppStyles.primary_color_2 }}>
                <View style={{flex: 1, justifyContent: 'flex-end'}}>
                    <Tabs type={1} items={[t('cards.TransferIn'), t('cards.TransferOut')]}
                          onPress={onTabChanged}
                          activeTab={selectedTabIndex}
                          color={AppStyles.base_color_10}/>
                </View>
            </AppHeader>
            <View style={{paddingVertical:20}}>
                <Text size={6} weight={'bold'} style={{color:AppStyles.base_color_5,marginLeft:20,padding:15}}>SELECTED CARD</Text>
                <View>
                    <Cards_CreditCard2 type={"VISA"}
                                       cardNum={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                       userName={props.route.params.cardDetails.cardDetailsList[0].cardDetails.embossingName}
                                       maskPan={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan}
                                       style={style.cards} key={0}
                    />
                    <Cards_Pockets isAmount={true} backgroundcolor={AppStyles.body_bg_color_5} cardInfo={props.route.params.cardDetails.cardDetailsList[0]} />
                </View>
            </View>
            <View style={{borderTopWidth:1,marginTop:100,borderTopColor:AppStyles.base_color_7,padding:15}}>
                <Text size={6} weight={'bold'} style={{color:AppStyles.base_color_4,padding:15}}>{textRef.current}</Text>
                <Tabs type={0} items={[t('cards.myWallet'), t('cards.cardWallet')]}
                      onPress={onWalletTabChange}
                      activeTab={walletTab}
                      color={AppStyles.base_color_10}/>
                {
                    walletTab === 0 &&
                        <>
                    <View style={{flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginVertical: 10,
                        padding: 10,borderBottomWidth:1,borderBottomColor:AppStyles.base_color_8}}>
                        <Text size={6} >Main Wallet</Text>
                        <Amount amount={Util.Functions.MoneyFormat(20000)} currency={'SAR'}
                                amountStyle={{fontSize: Util.Functions.FontSize(6)}}/>

                    </View>
                    <Button
                    label={t('authentication.next')}
                    type={'primary'}
                    action={()=>console.log('1')}
                    style={{width: '100%', marginTop: 30}}
                    />
</>
                }
                {
                    walletTab === 1 &&
                        <Form initialValues={{}}  onSubmit={()=>console.log('')}>
                            {
                                ({handleSubmit, isSubmitting}) => (
                                    <FormBody backgroundColor={'transparent'} handleKeyboard={false}>
                                        <Field name={'selectWallet'}
                                               placeholder={t('cards.selectCardWallet')}
                                               component={SelectInput} style={{marginVertical: 10}}
                                               options={[{label:'1',value:'1'},{ label: '2', value:'2' },{ label: '3', value:'3' }]}/>
                                        <Button
                                            label={t('authentication.next')}
                                            type={'primary'}
                                            action={handleSubmit}
                                            loading={isSubmitting}
                                            style={{width: '100%', marginTop: 30}}
                                            disabled={isSubmitting}
                                        />
                                    </FormBody>
                                )
                            }
                        </Form>
                }
            </View>
        </View>
    );
};
