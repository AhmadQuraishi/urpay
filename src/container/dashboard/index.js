// @flow
import * as React from 'react';
import {View} from "react-native";
import RText from "../../components/Typogrphy/RText";
import Icon from "../../components/Icons";

type Props = {

};
export const Dashboard = (props: Props) => {
    return (
        <View>
            <RText text='text'/>
            <Icon name='back' fill={'black'} height={20} width={20}/>
        </View>
    );
};
