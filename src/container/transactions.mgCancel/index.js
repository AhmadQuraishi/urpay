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

type Props = {
    route: {
        params: { id: string }
    }
};
export const Moneygram_Cancel = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();

    const goBack = () => {
        props.navigation.goBack();
    };

    const onSubmit = (values) => {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.MoneyGram.canelMoneygram({
                    walletNum: reduxState.UserDetails.wallets[0].id,
                    txnRef: props.route.params.id,
                    reason: values.comment,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                dispatch(SetToast('Cancel request has been sent successfully', 'success'));
                props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST}]});
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            }
        });
    };


    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader headerText={'Cancel Request'} leftIcon={{icon: 'Back', action: goBack}}/>
            <Form initialValues={{comment: ''}} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting, resetForm}) => (
                        <FormBody backgroundColor={AppStyles.base_color_10} handleKeyboard={true}>
                            <View style={{backgroundColor: AppStyles.base_color_10}}>
                                <Field name={'comment'} component={InputField}
                                       keyboardType={'default'} multiline={true} numberOfLines={5}
                                       label={t('requests.comment')}
                                       placeholder={t('requests.pleaseEnter')}
                                       style={{marginBottom: 20}} inputFieldStyle={{height: 100}}/>
                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-around',
                                    marginTop: 20,
                                }}>
                                    <Button label={'Cancel'} action={handleSubmit}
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
