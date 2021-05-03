// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {Banner} from '../../components/Banner';
import {ActivityIndicator} from '../../components/ActivityIndicator';

type Props = {};
export const Dashboard_Banner = (props: Props) => {
    const [promotions, setPromotions] = React.useState<{ img: string, text1: string, text2: string }[]>(null);

    React.useEffect(() => {
        getPromo();
    }, []);

    const getPromo = async (): * => {
        try {
            let promo = await API.API_Calls.General.getPromotionsList();
            if (promo && promo.length) {
                promo = promo.map(item => ({
                    bg: item.img,
                    text1: item.text_1,
                    text2: item.text_2,
                    bgType: 'img',
                }));
                Util.Functions.LayoutAnimation("easeInEaseOut");
                setPromotions(promo);
            }
        } catch (e) {
            Util.Functions.Logging(e, 'info');
        }
    };
    return (
        <View style={{paddingHorizontal: AppStyles.page_padding}}>
            {
                promotions === null ?
                    <ActivityIndicator size={'large'} color={AppStyles.primary_color_1}/>
                    :
                    <Banner
                        items={promotions}
                        style={{}} action={() => {
                    }}/>
            }
        </View>
    );
};
