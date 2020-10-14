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

    const getStarted = React.useCallback(() => {
        props.navigation.push('Registration');
    }, []);

    return (
        <>
            <Carousel
                action={getStarted}
                data={[{
                    img: require('../../assets/img/make_money.png'),
                    title: "No Hassle Payment",
                    subTitle: 'Conveniently make payment for product and services'
                },
                    {
                        img: require('../../assets/img/TourB.png'),
                        title: "Send money fast",
                        subTitle: "Transfer money as simple as pulling up your contacts"
                    },
                    {
                        img: require('../../assets/img/TourC.png'),
                        title: "Best of both worlds",
                        subTitle: "No compromise on your preferred payment method"
                    },

                ]}
                indicatorColor={AppStyles.color_1}/>
        </>
    );
};
//0508017386
//2120568888
