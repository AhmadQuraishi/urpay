// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Card from '../../components/Card';
import {Util} from '../../util';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SliderModal} from '../../components/SliderModal';
import {Addresses_Create} from '../addresses.create';

export type AddressType = {
    region: string,
    city: string,
    district: string,
    buildingNo: string,
    streetName: string,
    postalCode: string,
    additionalNumber: string,
}
type Props = {};
export const CardsList_CardsType = (props: Props): * => {
        const [selectedItem, setSelectedItem] = React.useState<'digital' | 'plastic'>('digital');
        const [selectedAddress, setSelectedAddress] = React.useState<AddressType>(null);
        const addressModalRef = React.useRef();
        const [showAddress, setShowAddress] = React.useState(false);
        const navigation = useNavigation();

        const addressToggle = () => {
            if (showAddress === true) {
                addressModalRef.current.onClose();
            } else {
                setShowAddress(true);
            }
        };

        const onItemPressed = (id: string) => {
            Util.Functions.LayoutAnimation('easeInEaseOut');
            setSelectedItem(id);
        };

        const selectionItemRender = (id: string, label: string, icon: string) => {
            return (
                <TouchableOpacity onPress={onItemPressed.bind(this, id)}
                                  style={[
                                      style.cardType_selectItem_container,
                                      selectedItem === id ? {backgroundColor: AppStyles.primary_color_2} : null,
                                  ]}>
                    <Icon name={icon} width={35} height={35}
                          fill={selectedItem === id ? AppStyles.base_color_10 : AppStyles.base_color_2}/>
                    <Text size={4}
                          style={[{marginTop: 5}, selectedItem === id ? {color: AppStyles.base_color_10} : null]}>{label}</Text>
                </TouchableOpacity>
            );
        };

        return (
            <>
                <View style={{flexDirection: 'column'}}>
                    <View style={{flexDirection: 'row'}}>
                        {selectionItemRender('digital', 'Digital', 'DigitalCard')}
                        {selectionItemRender('plastic', 'Plastic', 'PlasticCard')}
                    </View>
                    {
                        selectedItem === 'plastic' &&
                        <Card onPress={addressToggle}
                              style={{with: '100%', minHeight: 60, marginTop: 20, paddingHorizontal: 20}}>
                            <Text weight={'bold'} size={4} style={style.addressText}>Omair Ahmed Sidiq</Text>
                            <Text weight={'bold'} size={4} style={style.addressText}>+966508017823</Text>
                            <Text size={3} style={[{color: AppStyles.base_color_4}, style.addressText]}>Building no. 6834,
                                Street therbit iban udye</Text>
                            <Text size={3} style={[{color: AppStyles.base_color_4}, style.addressText]}>Riyadh, Saudi
                                Arabia,
                                11353</Text>
                        </Card>
                    }
                </View>
                {
                    showAddress === true &&
                    <SliderModal ref={addressModalRef} heightSizes={[Util.Functions.GetDeviceDimensions().height]}
                                 selectedHeightIndex={1}
                                 animationType={'slide'} isModal={false} onClose={addressToggle}>
                        <Addresses_Create close={addressToggle}/>
                    </SliderModal>
                }
            </>
        );
    }
;
