// @flow
import * as React from 'react';
import Carousel from "../../components/Carousel";
import {AppStyles} from "../../App.style";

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
                {/*<StandardButton label={'Get Started'} action={getStarted} color={"primary"} shape={"round"}/>*/}
        </>
    );
};
