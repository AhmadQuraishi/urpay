// @flow
import * as React from 'react';
import {View, Text} from "react-native";
import RText from "../../components/Typogrphy/RText";
import Icon from "../../components/Icons";
import {AppHeader} from "../../components/AppHeader";

type Props = {};
export const Dashboard = (props: Props) => {

    /**
     * Will be used on android only
     * @type {unknown}
     */
    const menuToggle = React.useCallback(() => {

    }, []);
    return (
        <AppHeader headerText={'khaled'} leftIcon={{icon: 'Profile', action: menuToggle}}/>
    );
};
