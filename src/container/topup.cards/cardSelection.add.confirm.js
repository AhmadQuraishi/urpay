// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './cardSelection.add.confirm.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Text from '../../components/Text';

type Props = {};
export const _AddCardConfirmation = (props: Props) => {
    const Topup_CardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
    return (
        <View style={style.row}>
            <Text>

            </Text>
        </View>
    );
};
