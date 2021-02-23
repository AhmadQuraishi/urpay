// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Card from '../../components/Card';
import {Util} from '../../util';
import {SliderModal} from '../../components/SliderModal';
import type {AddressCreationSubmitValuesType} from '../addresses.create';
import {Addresses_Create} from '../addresses.create';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';

export type CardType = 'digital' | 'plastic'
export type SetAddressPropType = {
    type: CardType,
    address: null | AddressCreationSubmitValuesType
}
type Props = {
    setAddress(data: SetAddressPropType): void,
};
export const CardsList_CardsType = (props: Props): * => {
        const [selectedItem, setSelectedItem] = React.useState<CardType>('digital');
        const [address, setAddress] = React.useState<AddressCreationSubmitValuesType>(null);
        const reduxState: ReducerTypes = useSelector(state => state);
        const addressModalRef = React.useRef();
        const [showAddress, setShowAddress] = React.useState(false);

        React.useEffect(() => {
            props.setAddress({type: 'digital', address: null});
        }, []);

        const addressToggle = () => {
            if (showAddress === true) {
                addressModalRef.current.onClose();
            } else {
                setShowAddress(true);
            }
        };

        const closeAddress = () => {
            setShowAddress(false);
        };

        const onItemPressed = (id: string) => {
            Util.Functions.LayoutAnimation('easeInEaseOut');
            setSelectedItem(id);
            props.setAddress({type: id, address: address});
        };


        function onAddressSubmit(values: AddressCreationSubmitValuesType) {
            setAddress(values);
            props.setAddress({type: selectedItem, address: values});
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
                            {
                                address === null ?
                                    <View style={style.selectAddressContainer}>
                                        <Text size={5} weight={'bold'} style={{color: AppStyles.primary_color_2}}>
                                            Select Address
                                        </Text>
                                    </View>
                                    :
                                    <>
                                        <Text weight={'bold'} size={4} style={style.addressText}>
                                            {reduxState.UserDetails.consumerName.en}
                                        </Text>
                                        <Text weight={'bold'} size={4} style={style.addressText}>
                                            {reduxState.UserDetails.mobile}
                                        </Text>
                                        <Text size={3} style={[{color: AppStyles.base_color_4}, style.addressText]}>
                                            Building no.{address.buildingNo}, {address.streetName}</Text>
                                        <Text size={3} style={[{color: AppStyles.base_color_4}, style.addressText]}>
                                            {address.city.label}, {address.region.label}, {address.postalCode}</Text>
                                    </>
                            }
                        </Card>
                    }
                </View>
                {
                    showAddress === true &&
                    <SliderModal ref={addressModalRef} heightSizes={[Util.Functions.GetDeviceDimensions().height]}
                                 selectedHeightIndex={1}
                                 animationType={'slide'} isModal={true} onClose={closeAddress}>
                        <Addresses_Create close={addressToggle}
                                          addressDetails={{
                                              streetName: address?.streetName,
                                              additionalNo: address?.additionalNo,
                                              buildingNo: address?.buildingNo,
                                              city: address?.city.value,
                                              district: address?.district.value,
                                              isDefault: address?.isDefault === true ? 'true' : 'false',
                                              postalCode: address?.postalCode,
                                              region: address?.region.value,
                                          }}
                                          onSubmit={onAddressSubmit}/>
                    </SliderModal>
                }
            </>
        );
    }
;
;
