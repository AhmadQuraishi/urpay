// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import {MyIBANDetails} from "../../components/MyIBANDetails";
import {SliderModal} from "../../components/SliderModal";
import {AppStyles} from "../../App.style";
import CustomToast from "../../components/customToast";

type Props = {
    onClose: ()=>void,
};
export const TopupList_BankTransfer = (props: Props) => {
    const sliderRef = React.useRef();
    return (
        <Modal visible={true} transparent={true}>
            <CustomToast isParent={false}>
                <SliderModal ref={sliderRef} onClose={props.onClose} isModal={false} heightSizes={[400]}
                             selectedHeightIndex={1} showClose={true}>
                    <View style={{flex: 1, padding: AppStyles.page_padding, paddingTop: 60}}>
                        <MyIBANDetails logo={'AlrjahiLOGO'} name={'Khaled Wail Jabari'} iban={'234234'}
                                       bankAccount={'234234'}/>
                    </View>
                </SliderModal>
            </CustomToast>
        </Modal>
    );
};