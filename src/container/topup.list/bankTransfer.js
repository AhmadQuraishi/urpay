// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import {MyIBANDetails} from '../../components/MyIBANDetails';
import {SliderModal} from '../../components/SliderModal';
import {AppStyles} from '../../App.style';
import CustomToast from '../../components/customToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

type Props = {
    onClose: ()=>void,
};
export const TopupList_BankTransfer = (props: Props) => {
    const sliderRef = React.useRef();
    const {i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const language = i18n.language;

    const getName = () => {
        const name = reduxState.UserDetails.consumerName[language];
        if (name) {
            return name;
        } else {
            return reduxState.UserDetails.consumerName.en;
        }
    };
    return (
        <Modal visible={true} transparent={true}>
            <CustomToast isParent={false}>
                <SliderModal ref={sliderRef} onClose={props.onClose} isModal={false} heightSizes={[400]}
                             selectedHeightIndex={1} showClose={true} title={''} closeIconColor={AppStyles.base_color_1}
                             titleContainerStyle={{backgroundColor: 'transparent'}}>
                    <View style={{flex: 1, padding: AppStyles.page_padding}}>
                        <MyIBANDetails logo={'AlrjahiLOGO'} name={getName()}
                                       iban={reduxState.UserDetails.virtualIBAN || '---'}
                                       bankAccount={'234234'}/>
                    </View>
                </SliderModal>
            </CustomToast>
        </Modal>
    );
};
