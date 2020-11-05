// @flow
import * as React from 'react';
import {View, Dimensions} from 'react-native';
import {Modalize} from "react-native-modalize";
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import {Cards_CreditCard} from "../../components/Cards.CreditCard";
import PageContainer from "../../components/PageContainer";
import Icon from "../../components/Icons";
import {Button_IconButton} from "../../components/Button.IconButton";
import {Topup_CardManagementAddCard} from "./addCard";
import {AppStyles} from "../../App.style";


type Props = {};
export const Topup_CardManagement = (props: Props) => {
    const modalRef = React.useRef<Modalize>(null);
    const deviceHeight = React.useRef(Dimensions.get('window').height).current;

    const goBack = React.useCallback(() => {

    }, []);

    const addNewCardAction = React.useCallback(() => {
        modalRef.current?.open();
    }, []);

    const closeAddNewCard = React.useCallback(() => {
        modalRef.current?.close();
    }, []);

    return (
        <View style={style.pageContainer}>
            <AppHeader headerText={'Cards'} leftIcon={{icon: 'back', action: goBack}}/>
            <View style={style.topHeader}/>
            <View style={{width: '90%', alignSelf: 'center'}}>
                <Cards_CreditCard type={'VISA'} cardNum={'4111 1111 1111 1111'} userName={'KHALED WAIL JABARI'}
                                  style={{marginTop: -100}}/>
            </View>
            <PageContainer>
                <Button_IconButton width={null} text={'Add New Card'} onPress={addNewCardAction}/>
            </PageContainer>
            <Modalize ref={modalRef} modalHeight={deviceHeight - 100}
                      modalStyle={{flex: 1, backgroundColor: AppStyles.body_bg_color_1}} childrenStyle={{flex: 1}}
                      scrollViewProps={{scrollEnabled: false, contentContainerStyle: {flex: 1}}}>
                <Topup_CardManagementAddCard close={closeAddNewCard}/>
            </Modalize>
        </View>
    );
};
