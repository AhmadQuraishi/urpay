// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './cardSelection.add.confirm.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {TopupOptionsContext} from '../topup.options';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {TxnConfirmationCalculations} from '../../components/TxnConfirmationCalculations';

type Props = {};
export const _AddCardConfirmation = (props: Props): * => {
    const topupOptionContextState: TopupOptionsContextType = React.useContext(TopupOptionsContext);
    const topup_CardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);


    return (
        <TxnConfirmationCalculations data={[
            {
                label: 'Amount',
                value: topupOptionContextState?.amt,
                type: 'amount',
            },
            {
                label: 'Fees',
                value: topup_CardsContextState?.cardManage.validation.validationData.fees,
                type: 'amount',
            },
            {
                label: 'Vat',
                value: topup_CardsContextState?.cardManage.validation.validationData.vat,
                type: 'amount',
            },
            {
                label: 'Total',
                value: topup_CardsContextState?.cardManage.validation.validationData.total,
                type: 'amount',
                isTotal: true,
            },
        ]}/>
    );
};
