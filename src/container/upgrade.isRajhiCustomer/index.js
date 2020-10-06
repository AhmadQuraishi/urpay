// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import API from '../../API';
import Icon from "../../components/Icons";
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import StandardButton from "../../components/buttons/Button";
import {useSelector} from "react-redux";
import {sub} from "react-native-reanimated";


type Props = {
    close: (upgrade: boolean)=>void,
};
export const IsRajhiCustomer = (props: Props) => {
    const {poiNumber, mobile} = useSelector(state => state.UserDetails);
    const [submitting, setSubmitting] = React.useState(false);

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
    return (
        <>
            <AppHeader headerText={""} rightIcon={[{icon: "Cancel", action: close, type: 'text'}]}/>
            <ScrollView alwaysBounceVertical={false} style={style.mainContainer}
                        contentContainerStyle={style.containerStyle}>
                <View style={{width: 300, height: 300}}>
                    <Icon name={'Animation_Profile_Searching'}/>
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
                    <StandardButton label={'No'} loading={false} action={props.close} style={[style.buttSecondary]}
                                    fontStyle={style.buttSecondaryFont} disabled={submitting}/>
                </View>
            </ScrollView>
        </>
    );
};
