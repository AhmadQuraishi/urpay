// @flow
import * as React from 'react';
import {View, Image} from 'react-native';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
//import Icon from "../../components/Icons";
import {Util} from '../../util';
import Switcher from '../../components/inputFields/Switcher';
import Card from '../../components/Card';
import {AppStyles} from '../../App.style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';


type Props = {
    vPan: string,
    accountNumber: string,
    priority: string,

};
export const Cards_Management = (props: Props) => {
    const {t} = useTranslation();
    const {height, width} = Util.Functions.GetDeviceDimensions();
    const [switchAuto, setSwitchAuto] = React.useState();
    const [switchControl, setSwitchControl] = React.useState();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);

    React.useEffect(() => {
        if (props.priority === 1) {
            setSwitchAuto(true);
        } else {
            setSwitchAuto(false);
        }
        // changeAuto()
    }, []);


    const changeAuto = async () => {
        let l;
        if (!switchAuto) {
            l = 1;
        } else {
            l = -1;
        }
        setSwitchAuto(!switchAuto);
        try {
            console.log('API BEGINING OF CALL');

            const response = await API.API_Calls.Cards.cardFailoverManage({
                Vpan: props.vPan,
                CustomerCode: reduxState.UserDetails.consumerId,
                AccountPriorityEntryList: [
                    {
                        AccountIdentifier: {
                            AccountNumber: props.accountNumber,
                            InstitutionCode: '0001',
                        },
                        Priority: l,
                    },
                ],
            });
            console.log('API AFTER THE CALL');
            if (response.withError === true) {
                // console.log("API FAIL OVER DIDNT WORK");
                setSwitchAuto(!switchAuto);
                // props.route.params.setPriority(l);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                dispatch(SetToast('Auto funding has been changed successfully', 'success'));
                // props.route.params.setPriority(l);
                console.log('API FAIL OVER WORKED');
            }
        } catch (e) {
            console.log('API CALL ERROR');
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            reject();

            return;
        }


    };


    return (
        <View style={{marginHorizontal: 5, margin: 5}}>
            {/*<Card onPress={()=>{}} style={{marginBottom:10}}>*/}
            {/*    <View style={{*/}
            {/*        flexDirection: 'row',*/}
            {/*        justifyContent: 'space-between',*/}
            {/*        alignItems: 'center',*/}
            {/*        // marginBottom: 20,*/}
            {/*        padding: 10,*/}
            {/*    }}><View style={{width:"80%"}}>*/}
            {/*        <Text size={6} type={'label'} style={{paddingBottom:10,}}>Payment Control</Text>*/}
            {/*        <Text size={2} type={'label'} style={{color:AppStyles.base_color_4,}}>{t("cards.messages.19")}</Text>*/}
            {/*    </View>*/}

            {/*        <Switcher value={switchControl}*/}
            {/*                  upperFunction={()=>{}}/>*/}
            {/*    </View>*/}
            {/*</Card>*/}
            <Card onPress={() => {
            }} style={{marginBottom: 10, padding: 10}}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    // marginBottom: 20,
                    padding: 10,
                }}><View style={{width: '80%'}}>
                    <Text size={6} type={'label'} style={{paddingBottom: 10}}>Automatic Conversion</Text>
                    <Text size={2} type={'label'}
                          style={{color: AppStyles.base_color_4}}>{t('cards.messages.18')}</Text>
                </View>

                    <Switcher value={switchAuto}
                              upperFunction={changeAuto}/>
                </View>
            </Card>
        </View>
    );
};
