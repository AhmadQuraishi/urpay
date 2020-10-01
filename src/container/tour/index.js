// @flow
import * as React from 'react';
import {Text} from 'react-native';
import Carousel from "../../components/Carousel";
import {AppStyles} from "../../App.style";
import Icon from "../../components/Icons";

type Props = {};
export const Tour = (props: Props) => {

    const getStarted = React.useCallback(()=>{

    },[]);
    return (
        <>
            <Carousel
                data={[{
                    img: require('../../assets/img/make_money.png'),
                    title: "No Hassle Payment"
                }, {
                    img: require('../../assets/img/make_money.png'),
                    title: "No Hassle Payment"
                }]}
                indicatorColor={AppStyles.color_1}/>
                {/*<StandardButton label={'Get Started'} action={getStarted} color={"primary"} shape={"round"}/>*/}

        </>
    );
};
