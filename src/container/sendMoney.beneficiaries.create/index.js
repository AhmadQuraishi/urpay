// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Tabs} from '../../components/Tabs';
import {LocalTransfer_URPay} from './local.urPay';
import {AppStyles} from '../../App.style';
import {LocalTransfer_OtherBanks} from './local.otherBanks';
import {useDispatch} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {InternationalTransfer} from './international';

type Props = {};
export type Beneficiaries_SendMoney_Context_Type = {
    selectedTransferType: number,
    selectedLocalTransferType: number,
}
export const Beneficiaries_SendMoney_Context: Beneficiaries_SendMoney_Context_Type = React.createContext(null);
export const Beneficiaries_SendMoney = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [selectedTransferType, setSelectedTransferType] = React.useState(0);
    const [selectedLocalTransferType, setSelectedLocalTransferType] = React.useState(0);

    React.useEffect(() => {
        dispatch(SetIsTabsShowing(false));
        return (() => {
            dispatch(SetIsTabsShowing(true));
        });
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const changeSelectedTransferType = React.useCallback((itemIndex) => {
        setSelectedTransferType(itemIndex);
    }, []);

    const changeSelectedLocalTransferType = React.useCallback((itemIndex) => {
        setSelectedLocalTransferType(itemIndex);
    }, []);


    return (
        <View style={{flex: 1, backgroundColor: AppStyles.base_color_10}}>
            <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={t('beneficiaries.newTrans')}
                       style={{backgroundColor: AppStyles.body_bg_color_1}}>
                <View style={{flex: 1}}>
                    <Tabs type={1} activeTab={selectedTransferType} onPress={changeSelectedTransferType}
                          items={[t('beneficiaries.local'), t('beneficiaries.international')]}
                          color={AppStyles.base_color_10}/>
                </View>
            </AppHeader>
            {
                selectedTransferType === 0 &&
                <>
                    <Tabs type={0} activeTab={selectedLocalTransferType} onPress={changeSelectedLocalTransferType}
                          items={[t('general.urPay'), t('beneficiaries.otherBanks')]}
                          style={{marginTop: 40, marginHorizontal: 20, marginBottom: 10}}/>
                </>
            }

            <Beneficiaries_SendMoney_Context.Provider value={{
                selectedTransferType: selectedTransferType,
                selectedLocalTransferType: selectedLocalTransferType,
            }}>
                <LocalTransfer_URPay/>
                <LocalTransfer_OtherBanks/>
                <InternationalTransfer/>
            </Beneficiaries_SendMoney_Context.Provider>
        </View>
    );
};
