// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {Form} from '../../components/Form';
import {Util} from '../../util';
import FormBody from '../../components/FormBody';
import style from '../sendMoney.beneficiaries.create/style';
import InputField from '../../components/inputFields/TextInputField';
import {Field} from 'formik';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {useDispatch} from 'react-redux';
import Button from '../../components/Button';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';

export type AddressCreationSubmitValuesType = {
    region: { label: string, value: string },
    city: { label: string, value: string },
    district: { label: string, value: string },
    buildingNo: string,
    streetName: string,
    postalCode: string,
    additionalNo: string,
    isDefault: boolean,
}
export type AddressCreationDetailsPropType = {
    region: string,
    city: string,
    district: string,
    buildingNo: string,
    streetName: string,
    postalCode: string,
    additionalNo: string,
    isDefault: boolean,

}
type Props = {
    addressDetails: AddressCreationDetailsPropType,
    close: ()=>void,
    onSubmit(values: AddressCreationSubmitValuesType): void,
};
export const Addresses_Create = (props: Props) => {
    const dispatch = useDispatch();
    const [regionList, setRegionList] = React.useState([{label: 'riyadh', value: 'ru'}]);
    const [cityList, setCityList] = React.useState([{label: 'riyadh', value: 'ru'}]);
    const [districtList, setDistrictList] = React.useState([{label: 'riyadh', value: 'ru'}]);


    React.useEffect(() => {

    }, []);

    const getLOVDetails = async () => {
        try {
            // API.API_Calls.Cards.

        } catch (e) {
            // dispatch(API.);
        }
    };


    const onSubmit = (values: any, actions) => {
        try {
            const region = _.find(regionList, {value: values.region});
            const city = _.find(cityList, {value: values.city});
            const district = _.find(districtList, {value: values.district});

            props.onSubmit({
                additionalNo: values.additionalNo,
                buildingNo: values.buildingNo,
                city: city,
                region: region,
                district: district,
                isDefault: values.isDefault === 'true',
                postalCode: values.postalCode,
                streetName: values.streetName,
            });
            actions.setSubmitting(false);
            props.close();
        } catch (e) {
            console.log(e);
            actions.setSubmitting(false);
        }
    };

    return (
        <PageContainer withPadding={false}>
            <AppHeader headerText={'Add New Address'} leftIcon={{icon: 'Back', action: props.close}}/>
            <Form initialValues={props.addressDetails ? props.addressDetails : {}} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true}>
                            <Field name={'region'} placeholder={'Select Region'}
                                   style={style.fieldStyle} options={regionList}
                                   label={'Region'} component={SelectInput}/>
                            <Field name={'city'} placeholder={'Select City'}
                                   style={style.fieldStyle} options={cityList}
                                   label={'City'} component={SelectInput}/>
                            <Field name={'district'} placeholder={'Select District'}
                                   style={style.fieldStyle} options={districtList}
                                   label={'District'} component={SelectInput}/>
                            <Field name={'buildingNo'} placeholder={'Enter building no.'}
                                   style={style.fieldStyle}
                                   label={'Building No.'} component={InputField}/>
                            <Field name={'streetName'} placeholder={'Enter street no.'}
                                   style={style.fieldStyle}
                                   label={'Street Name'} component={InputField}/>
                            <Field name={'postalCode'} placeholder={'Enter postal code'}
                                   style={style.fieldStyle}
                                   label={'Postal Code'} component={InputField}/>
                            <Field name={'additionalNo'} placeholder={'Optional'}
                                   style={style.fieldStyle}
                                   label={'Additional Number'} component={InputField}/>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                                <Text size={5}>Set as default</Text>
                                <Field name={'isDefault'}
                                       style={style.fieldStyle}
                                       label={'Additional Number'} component={Switcher}/>
                            </View>

                            <Button label={'Save'} action={handleSubmit} disabled={isSubmitting}/>
                        </FormBody>
                    )
                }
            </Form>
        </PageContainer>
    );
};
