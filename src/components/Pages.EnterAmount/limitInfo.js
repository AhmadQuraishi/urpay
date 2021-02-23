// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import {style} from './style';
import {SliderModal} from '../SliderModal';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import type {InfoLimitsType} from './index';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';

type Props = {
    onClose: ()=>void,
    infoLimit: InfoLimitsType
};
export const EnterAmount_LimitInfo = (props: Props) => {
    const {t} = useTranslation();

    return (
        <SliderModal onClose={props.onClose} isModal={true} showClose={true} closeOnClickOutside={true}
                     title={'Transaction Limit'} heightSizes={[400]} selectedHeightIndex={1}>
            <View style={{padding: AppStyles.page_padding}}>
                <Text size={6} weight={'regular'} style={{textAlign: 'left', color: AppStyles.base_color_3}}>For
                    security & regulatory purpose we
                    have defined the following monthly limits for this type of
                    transactions</Text>

                <View style={style.limitInfo_tb_container}>
                    <View style={style.limitInfo_tb_row}>
                        <Text size={6} weight={'regular'}>Group incoming</Text>
                        <Text
                            size={6}
                            weight={'bold'}>{Util.Functions.MoneyFormat(props.infoLimit.groupInMaxLimit)}/{t('general.perMonth')}</Text>
                    </View>
                    <View style={style.limitInfo_tb_row}>
                        <Text size={6} weight={'regular'}>Group outgoing</Text>
                        <Text
                            size={6}
                            weight={'bold'}>{Util.Functions.MoneyFormat(props.infoLimit.groupOutMaxLimit)}/{t('general.perMonth')}</Text>
                    </View>
                    <View style={style.limitInfo_tb_row}>
                        <Text size={6} weight={'regular'}>Total wallet incoming</Text>
                        <Text
                            size={6}
                            weight={'bold'}>{Util.Functions.MoneyFormat(props.infoLimit.walletInLimit)}/{t('general.perMonth')}</Text>
                    </View>
                    <View style={style.limitInfo_tb_row}>
                        <Text size={6} weight={'regular'}>Total wallet outgoing</Text>
                        <Text
                            size={6}
                            weight={'bold'}>{Util.Functions.MoneyFormat(props.infoLimit.walletOutLimit)}/{t('general.perMonth')}</Text>
                    </View>
                </View>
            </View>
        </SliderModal>
    );
};
