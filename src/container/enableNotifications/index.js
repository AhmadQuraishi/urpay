// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import StandardButton from "../../components/buttons/Button";
import {useDispatch} from "react-redux";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux.actions/setLoginStatus";


type Props = {};
export const EnableNotifications = (props: Props) => {
    const dispatch = useDispatch();

    const skip = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);

    const enableBio = React.useCallback(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }, []);
    return (
        <>
            <AppHeader rightIcon={[{icon: 'Skip', action: skip, type: 'text'}]} headerText={""}/>
            <View style={style.mainContainer}>
                <ScrollView alwaysBounceVertical={false} contentContainerStyle={{alignItems: 'center'}}>
                    <View style={style.animationContainer}>
                        <Icon name={'Animation_Notifications'}/>
                    </View>
                    <View style={{width: '80%', alignItems: 'center'}}>
                        <Text style={style.bigText}>
                            Allow Push Notifications
                        </Text>
                        <Text style={style.smallText}>
                            To know about your transactions{"\n"}and latest offers
                        </Text>

                        <StandardButton label={'Allow'} loading={false} action={enableBio} style={style.enableButt}/>
                    </View>
                </ScrollView>
            </View>
        </>
    );
};
