// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {Modalize} from 'react-native-modalize';
import {AppStyles} from '../../App.style';
import style from './style';
import {Topup_CardManagementAddCard} from '../../container/topup.cardManagement/addCard';
import {SliderModal} from '../SliderModal';
import {GradientContainer} from '../GradientContainer';
import Icon from '../Icons';
import Text from '../Text';
import {useTranslation} from 'react-i18next';

type Props = {
    onClose: ()=>void,
};
export const ComingSoon = (props: Props) => {
    const {t} = useTranslation();
    const modalRef = React.useRef<Modalize>(null);

    const onClose = () => {
        modalRef.current.onClose();
    };

    return (
        <SliderModal ref={modalRef} onClose={props.onClose} isModal={true} showClose={true} heightSizes={[350]}
                     selectedHeightIndex={1} titleContainerStyle={{backgroundColor: 'transparent'}}>
            <TouchableOpacity onPress={onClose}
                              style={style.closeIcon}>
                <Icon name={'Cancel'} width={20} height={20} fill={AppStyles.base_color_10}/>
            </TouchableOpacity>
            <GradientContainer colors={AppStyles.gradiant_color_5}
                               style={style.bodyContainer}>
                <Icon name={'ComingSoon'} width={100} height={100} fill={'#fff'}/>
                <Text style={style.titleText} weight={'bold'} size={10}>
                    {t('general.comingSoon')}
                </Text>
                <Text style={style.messageText} weight={'regular'} size={6}>
                    {t('general.messages.9')}
                </Text>
            </GradientContainer>
        </SliderModal>
    );
};
