// @flow
import * as React from 'react';
import {View} from 'react-native';
import Carousel from "../../components/Carousel";
import {AppHeader} from "../../components/AppHeader";
import {AppStyles} from "../../App.style";
import RoundButton from "../../components/buttons/RoundButton";
import StandardButton from "../../components/buttons/Button";

type Props = {};
export const Tour = (props: Props) => {

    const getStarted = React.useCallback(()=>{

    },[]);
    return (
        <>
            <Carousel
                data={[{
                    img: 'https://cdn.jpegmini.com/user/images/slider_puffin_jpegmini_mobile.jpg',
                    title: "No Hassle Payment"
                }, {
                    img: 'https://cdn.jpegmini.com/user/images/slider_puffin_jpegmini_mobile.jpg',
                    title: "No Hassle Payment"
                }]}
                height={'100%'} indicatorColor={AppStyles.color_1}/>
                <StandardButton label={'Get Started'} action={getStarted} color={"primary"} shape={"round"}/>
        </>
    );
};
