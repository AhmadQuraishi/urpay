// @flow
import * as React from 'react';
import {Text} from 'react-native';
import Carousel from "../../components/Carousel";
import {AppStyles} from "../../App.style";
import Icon from "../../components/Icons";
import StandardButton from "../../components/buttons/Button";
import {useDispatch} from "react-redux";
import {SetToast} from "../../redux.actions/setToast";
import {Loader} from "../../components/Loader";

type Props = {};
export const Tour = (props: Props) => {

    const getStarted = React.useCallback(()=>{
        props.navigation.push('Registration');
    },[]);

    return (
        <>
            <Carousel
                action={getStarted}
                data={[{
                    img: require('../../assets/img/make_money.png'),
                    title: "No Hassle Payment"
                }, {
                    img: require('../../assets/img/make_money.png'),
                    title: "No Hassle Payment"
                }]}
                indicatorColor={AppStyles.color_1}/>
        </>
    );
};
//0508017386
//2120568888
