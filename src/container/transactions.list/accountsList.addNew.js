// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import style from './accountList.addNew.style';
import Card from '../../components/Card';
import {SliderModalNew} from '../../components/SliderModal.New';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Amount} from '../../components/Amount';
import {ConfirmSlider} from '../../components/ConfirmSlider';

type Props = {};
export const AccountsListAddNew = (props: Props) => {
    const [selectedCurrency, setSelectedCurrency] = React.useState(null);

    React.useEffect(() => {
        // API.API_Calls.Cards.getCardAllowedCurrency({vpan:})
    }, []);

    const optionsList = [
        {label: 'SAR', value: 'sar'},
        {label: 'USD', value: 'usd'},
        {label: 'UDB', value: 'udb'},
    ];

    const onCancel = () => {
        console.log('----> Cancel');
    };

    const onValueChanged = (value) => {
        setSelectedCurrency(value);
    };

    const onConfirm = () => {
        console.log('On Confirm');
    };

    return (
        <SliderModalNew header={'Add New Currency'}>
            <View style={style.mainContainer}>
                <Card style={{marginBottom: 10, paddingVertical: 20}}>
                    <SelectInput selectedValue={selectedCurrency} onCancel={onCancel}
                                 label={'Select new account currency'}
                                 options={optionsList} onValueChange={onValueChanged} name={'newCurrency'}/>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 20,
                    }}>
                        <Text size={5} weight={'bold'} color={AppStyles.base_color_4}>
                            Fees
                        </Text>
                        <Amount amount={'1.00'} amountSize={5} currencySize={1}/>
                    </View>
                </Card>
                <ConfirmSlider isDisabled={false} onConfirm={onConfirm}/>
            </View>

        </SliderModalNew>
    );
};
