// @flow
import React from 'react';
import {View} from 'react-native';
import API from '../../api';
import {Promotions} from '../../components/Promotions';
import axios from 'axios';
import {Util} from '../../util';


type Props = {};
export const Dashboard_Promotions = (props: Props) => {
    const [promo, setPromo] = React.useState([]);

    React.useEffect(() => {
        console.log('here start');
        try {
            console.log('entering');
            getPromo();
        } catch (e) {
            console.log(e);
        }
    }, []);
    const getPromo = async () => {
        try {
            const promo = await API.API_Calls.General.getPromotionsList();
            console.log('TESTIN: ', promo);
            if (promo && promo.length) {
                setPromo(promo);
            }
        } catch (e) {
            Util.Functions.Logging(e, 'info');
        }


    };
    return (
        <View>
            <Promotions promotions={promo}/>
        </View>
    );
};
