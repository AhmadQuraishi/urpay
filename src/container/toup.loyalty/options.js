import React from 'react';
import {DeviceEventEmitter, FlatList, ScrollView, View} from 'react-native';
import Text from '../../components/Text';
import style from './style';
import Amount_Card from '../../components/Cards.AmountCard';
import {useTranslation} from 'react-i18next';

type Props = {
    amounts: string
}

export const Options = (props: Props) => {
    const {t} = useTranslation();
    React.useEffect(() => {
        const eventListener = DeviceEventEmitter.addListener('eventKey', props.onCancel);
        return (() => {
            eventListener.remove();
        });
    }, []);
    const renderItem = ({item, index}) => (
        <View style={style.singleCardView} key={index}>
            <Amount_Card topContent={item.amount} bottomContent={item.currency}
                         onPress={() => props.setEnteredAmt(item.amount)}/>
        </View>
    );
    return (
        <ScrollView style={{width: props.screenSize.width}}
                    contentContainerStyle={{padding: 0, width: props.screenSize.width}}>
            <Text size={5} weight={'light'} style={style.topText}>
                {t('topUp.messages.6')}
            </Text>
            <FlatList
                data={props.amounts}
                horizontal={false}
                numColumns={3}
                renderItem={renderItem}
                keyExtractor={(item) => item.amount}
            />
        </ScrollView>
    );

};
