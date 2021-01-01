// @flow
import * as React from 'react';
import {View} from 'react-native';
import {QuickTransfers} from '../../components/QuickTransfers';
import {AppStyles} from '../../App.style';
import {Dashboard_Headers} from './headers';

type Props = {};
export const Dashboard_QuickTransfers = (props: Props) => {

    const addNewAction = () => {

    };

    const onClick = (id) => {
        console.log(id);
    };


    return (
        <View style={{marginTop: 35}}>
            <Dashboard_Headers title={'Quick Transfers'} />
            <QuickTransfers style={{paddingLeft: AppStyles.page_padding}} addAction={addNewAction}
                            data={[{id: '1', name: 'khaled Jabari', action: onClick}, {
                                id: '1',
                                name: 'khaled Jabari',
                                action: onClick,
                            }, {id: '1', name: 'khaled Jabari', action: onClick}]}/>
        </View>
    );
};
