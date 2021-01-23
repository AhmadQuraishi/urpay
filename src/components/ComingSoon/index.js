// @flow
import * as React from 'react';
import {View, TouchableOpacity, Animated} from 'react-native';
import {Modalize} from 'react-native-modalize';
import {AppStyles} from '../../App.style';
import style from './style';
import {Topup_CardManagementAddCard} from '../../container/topup.cardManagement/addCard';
import {SliderModal} from '../SliderModal';
import {GradientContainer} from '../GradientContainer';
import Icon from '../Icons';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

type Props = {};
export const ComingSoon = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const modalRef = React.useRef<Modalize>(null);

    const onClose = () => {
        modalRef.current.onClose();
    };

    const onClosedFinished = () => {
        dispatch(SetComingSoon(false));
    };

    return (
        <SliderModal ref={modalRef} onClose={onClosedFinished} isModal={true} closeOnClickOutside={true}
                     showClose={true} heightSizes={[350]}
                     selectedHeightIndex={1} titleContainerStyle={{backgroundColor: 'transparent'}}>
            <View style={{height:350}}>
                <TouchableOpacity onPress={onClose} hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
                                  style={style.closeIcon}>
                    <Icon name={'Cancel'} width={20} height={20} fill={AppStyles.base_color_10}/>
                </TouchableOpacity>
                <GradientContainer colors={AppStyles.gradiant_color_5}
                                   style={style.bodyContainer}>
                    <Text style={style.titleText} weight={'bold'} size={10}>
                        {t('general.comingSoon')}
                    </Text>
                    <Text style={style.messageText} weight={'regular'} size={6}>
                        {t('general.messages.9')}
                    </Text>
                    <Animated.View style={style.animationView}>
                        <Icon name={'Animation_ComingSoon'} fill={'#fff'}/>
                    </Animated.View>
                </GradientContainer>
            </View>
        </SliderModal>
    );
};
