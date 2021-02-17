// @flow
import * as React from 'react';
import {View} from 'react-native';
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

type Props = {};
export const Addresses_Create = (props: Props) => {
    const dispatch = useDispatch();
    const [regionList, setRegionList] = React.useState([]);
    const [cityList, setCityList] = React.useState([]);
    const [districtList, setDistrictList] = React.useState([]);


    React.useEffect(() => {

    }, []);

    const getLOVDetails = async () => {
        try {
            // API.API_Calls.Cards.

        } catch (e) {
            // dispatch(API.);
        }
    };

    const goBack = () => {
        props.navigation.goBack();
    };

    const onSubmit = (values: any) => {
        console.log(values);
    };

    return (
        <PageContainer withPadding={false}>
            <AppHeader headerText={'Add New Address'} leftIcon={{icon: 'Back', action: goBack}}/>
            <Form initialValues={{}} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.registration}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true}>
                            <Field name={'region'} placeholder={'Select Region'}
                                   style={style.fieldStyle} options={[{label: 'xx', value: 'xx'}]}
                                   label={'Region'} component={SelectInput}/>
                            <Field name={'city'} placeholder={'Select City'}
                                   style={style.fieldStyle} options={[{label: 'xx', value: 'xx'}]}
                                   label={'City'} component={SelectInput}/>
                            <Field name={'district'} placeholder={'Select District'}
                                   style={style.fieldStyle} options={[{label: 'xx', value: 'xx'}]}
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


                            <Button label={'Save'} action={handleSubmit}/>
                        </FormBody>
                    )
                }
            </Form>
        </PageContainer>
    );
};
