// @flow
import * as React from 'react';
import {View, ScrollView, Modal} from 'react-native';
import style from './style';
import API from '../../api';
import Icon from "../../components/Icons";
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import {useDispatch, useSelector} from "react-redux";
import {sub} from "react-native-reanimated";
import {Nafath} from "./nafath";
import {SetToast} from "../../redux/redux.actions/setToast";
import {AppStyles} from "../../App.style";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";


type Props = {
    close: (upgrade: boolean)=>void,
};
export const IsRajhiCustomer = (props: Props) => {
    const dispatch = useDispatch();
    const {UserDetails} = useSelector(state => state);
    const {poiNumber, mobile} = useSelector(state => state.UserDetails);
    const [submitting, setSubmitting] = React.useState(false);
    const [showNafath, setShowNafath] = React.useState(false);
    const [gettingNafathLink, setGetNafathLink] = React.useState(false);
    const [nafathLink, setNafathLink] = React.useState(null);

    const submit = React.useCallback(async () => {
        console.log(poiNumber);
        try {
            setSubmitting(true);
            const {found, data} = await API.API_Calls.AlRajhi.CheckIfUserAvailable(poiNumber);
            if (found) {
                props.navigation.push("UpgradeOTP", {found: true, userData: data, mobile: mobile})
            } else {
                props.navigation.push("UpgradeOTP", {found: false, mobile: mobile})
            }
            setSubmitting(false);
        } catch (e) {
            setSubmitting(false);
            console.log(e);
        }
    }, []);

    const close = React.useCallback(() => {
        props.navigation.navigate("dashboard");
    }, []);


    const getNafathLink = React.useCallback(async () => {
        setGetNafathLink(true);
        try {
            const link = await API.API_Calls.AlRajhi.GetNafathLink();
            setNafathLink(link);
            setGetNafathLink(false);
        } catch (e) {
            console.log(e);
            setGetNafathLink(false);
            dispatch(SetToast('Not able to get nafath link', 'danger'));
        }

    }, []);

    const closeNafathLink = async (success: boolean, data) => {
        console.log('data', data);
        if (success === true) {
            await API.API_Calls.TierManage(null, UserDetails.poiNumber, null, UserDetails.walletNumber, data)
            const walletDts = await API.API_Calls.WalletManage.getWalletDts({walletId: UserDetails.walletNumber});
            dispatch(SetUserDetails(walletDts));
            props.navigation.navigate("KYC");
            setNafathLink(null);
        } else {
            setNafathLink(null);
        }
    }

    return (
        <>
            <AppHeader headerText={""} rightIcon={[{icon: "Cancel", action: close, type: 'text'}]}/>
            <ScrollView alwaysBounceVertical={false} style={style.mainContainer}
                        contentContainerStyle={style.containerStyle}>
                <View style={{width: 300, height: 300}}>
                    <Icon name={'Animation_Rajhi_Search'}/>
                </View>
                <View style={style.textContainer}>
                    <Text style={style.header}>
                        Welcome to Alrajhi customer
                    </Text>
                    <Text style={style.paragraph}>
                        Do you want to use your info from {"\n"} Alrajhi account?
                    </Text>
                </View>
                <View>
                    <StandardButton label={'Use my Alrajhi info'} loading={submitting} action={submit}
                                    style={[style.butt]} disabled={submitting}/>
                    <StandardButton label={'No'} loading={gettingNafathLink} action={getNafathLink}
                                    style={[style.buttSecondary]} spinnerColor={AppStyles.button_primary}
                                    fontStyle={style.buttSecondaryFont} disabled={submitting}/>
                </View>
            </ScrollView>
            <Modal visible={nafathLink !== null} animationType={'slide'}>
                <Nafath close={closeNafathLink} url={nafathLink}/>
            </Modal>
        </>
    );
};
