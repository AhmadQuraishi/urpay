// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {Form} from '../../components/Form';
import {Util} from '../../util';
import FormBody from '../../components/FormBody';
import {AppStyles} from '../../App.style';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import {useTranslation} from 'react-i18next';
import {reduceTreeBySelector} from 'enzyme/src/selectors';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SelectInput} from '../../components/inputFields/SelectInput';

type Props = {
    route: {
        params: { id: string, beneficiaryId: string, firstName: string, lastName: string }
    }
};
export const Moneygram_Amend = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();


    const goBack = () => {
        props.navigation.goBack();
    };

    const onSubmit = (values) => {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.MoneyGram.amendMoneygram({
                    walletNum: reduxState.UserDetails.wallets[0].id,
                    txnRef: props.route.params.id,
                    beneficiaryId: props.route.params.beneficiaryId,
                    firstName: values.firstName,
                    middleName: values.middleName,
                    lastName: values.lastName,
                    lastName2: values.secondLastName,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject();
                    return;
                }
                dispatch(SetToast('Cancel request has been sent successfully', 'success'));
                props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST}]});
            } catch (e) {
                reject();
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            }
        });
    };


    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader headerText={'Amend'} leftIcon={{icon: 'Back', action: goBack}}/>
            <Form initialValues={{firstName: props.route.params.firstName, lastName: props.route.params.lastName}}
                  onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting, resetForm}) => (
                        <FormBody backgroundColor={AppStyles.base_color_10} handleKeyboard={true}>
                            <View style={{backgroundColor: AppStyles.base_color_10}}>
                                <Field name={'firstName'} label={'First Name'}
                                       component={InputField} style={{marginVertical: 10}}/>
                                <Field name={'middleName'} label={'Middle Name'}
                                       component={InputField} style={{marginVertical: 10}}/>
                                <Field name={'lastName'} label={'Last Name'}
                                       component={InputField} style={{marginVertical: 10}}/>
                                <Field name={'secondLastName'} label={'Second Last Name'}
                                       component={InputField} style={{marginVertical: 10}}/>
                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-around',
                                    marginTop: 20,
                                }}>
                                    <Button label={'Amend'} action={handleSubmit}
                                            shape={'round'}
                                            type={'primary'}
                                            loading={isSubmitting}
                                            style={{flex: 1, marginLeft: 5}}
                                    />

                                </View>
                            </View>
                            <View flex={1}/>
                        </FormBody>
                    )
                }
            </Form>
        </PageContainer>
    );
};
