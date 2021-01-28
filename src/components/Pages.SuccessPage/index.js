// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import Icon from '../Icons';
import Button from '../Button';
import {GradientContainer} from '../GradientContainer';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../AppHeader';


type Props = {
    amt: ?string,
    closeAction: ()=>void,
    type: 'topUp' | 'transfer',
    message: string,
    actionButton?: { label: string, action: ()=>void }[],
};
export const Pages_SuccessPage = (props: Props): any => {
    const {t} = useTranslation();

    return (
        <GradientContainer colors={AppStyles.gradiant_color_1} style={style.mainContainer}>
            {
                typeof props.closeAction === 'function' &&
                <AppHeader leftIcon={{icon: 'Cancel', action: props.closeAction}}
                           style={{backgroundColor: 'transparent'}}/>
            }
            <View style={style.animationIcon}>
                {
                    props.type === 'transfer' ?
                        <Icon name={'Animation_TransactionSuccess'}/>
                        :
                        <Icon name={'Animation_Payment_Success'}/>
                }

            </View>
            <Text size={9} weight={'bold'} style={style.bigText}>
                {
                    `${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t('successPage.wasSuccessful')}`
                }
            </Text>
            <View style={style.lineSeparator}/>
            <Text size={6} weight={'regular'} style={style.bigText}>
                {Util.Functions.DateTimeFormat(new Date())}

            </Text>
            {
                props.actionButton && props.actionButton.map((butt, index) => {
                    return (
                        <Button label={butt.label} type={'quaternary'} loading={false}
                                action={butt.action}
                                style={[style.backButt, {marginTop: index === 0 ? 100 : 0}]}/>
                    );
                })
            }
        </GradientContainer>
    );
};
