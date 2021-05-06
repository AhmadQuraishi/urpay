// @flow
import * as React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import API from '../../api';
import style from './accountList.addNew.style';
import Card from '../../components/Card';
import {SliderModalNew} from '../../components/SliderModal.New';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Amount} from '../../components/Amount';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';

type Props = {
    vpan: string,
};
export const AccountsListAddNew = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [selectedCurrency, setSelectedCurrency] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [currenciesList, setCurrenciesList] = React.useState(null);

    React.useEffect(() => {
        //handle add account click
        const event = DeviceEventEmitter.addListener(Util.Constants.EVENTS_LIST.ADD_NEW_CURRENCY, () => {
            setIsModalOpen(true);
        });
        return (() => {
            event.remove();
        });
    }, []);

    React.useEffect(() => {
        if (isModalOpen === true) {
            getCurrenciesList();
        }
    }, [isModalOpen]);

    const getCurrenciesList = async () => {
        try {
            const response = await API.API_Calls.Cards.getCardAllowedCurrency({vpan: props.vpan});
            if (response.withError === true) {
                dispatch(SetToast('Not able to get currencies list', 'danger'));
                //close modal if we are not able to get the list
                setIsModalOpen(false);
                return;
            }
            const currencies = response.body.currenciesList.map(x => ({
                label: x.code.toUpperCase(),
                value: x.code,

            }));
            setCurrenciesList(currencies);
        } catch (e) {
            console.log(e);
        }
    };

    const optionsList = [
        {label: 'SAR', value: 'sar'},
        {label: 'USD', value: 'usd'},
        {label: 'UDB', value: 'udb'},
    ];

    const onCancel = () => {
        setIsModalOpen(false);
    };

    const onValueChanged = (value) => {
        setSelectedCurrency(value);
    };

    const onConfirm = () => {
        console.log('On Confirm');
    };

    return (
        <SliderModalNew isOpen={isModalOpen} close={onCancel} header={'Add New Currency'}>
            <View style={style.mainContainer}>
                <Card style={{marginBottom: 10, paddingVertical: 20}}>
                    <SelectInput selectedValue={selectedCurrency}
                                 label={'Select new account currency'} isLoading={currenciesList === null}
                                 options={currenciesList} onValueChange={onValueChanged} name={'newCurrency'}/>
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
