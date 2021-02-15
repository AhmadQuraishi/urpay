// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {Form} from '../../components/Form';
import {Util} from '../../util';
import FormBody from '../../components/FormBody';
import style from '../sendMoney.beneficiaries.create/style';
import InputField from '../../components/inputFields/TextInputField';
import {Field} from 'formik';
import {SelectInput} from '../../components/inputFields/SelectInput';

type Props = {};
export const Addresses_Create = (props: Props) => {
    const [regionList, setRegionList] = React.useState([]);
    const [cityList, setCityList] = React.useState([]);
    const [districtList, setDistrictList] = React.useState([]);

    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader headerText={'Add New Address'}/>
            <Form initialValues={{}} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.registration}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true} containerStyle={{flex: 1}}>
                            <Field name={'region'} placeholder={'Select Region'}
                                   style={style.fieldStyle} options={[{label:'xx', value:'xx'}]}
                                   label={'Region'} component={SelectInput}/>
                            <Field name={'city'} placeholder={'Select City'}
                                   style={style.fieldStyle} options={[{label:'xx', value:'xx'}]}
                                   label={'City'} component={SelectInput}/>
                            <Field name={'district'} placeholder={'Select District'}
                                   style={style.fieldStyle} options={[{label:'xx', value:'xx'}]}
                                   label={'District'} component={SelectInput}/>


                        </FormBody>
                    )
                }
            </Form>
        </PageContainer>
    );
};
