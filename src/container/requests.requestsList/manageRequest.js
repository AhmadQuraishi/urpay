// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import {SliderModal} from '../../components/SliderModal';
import {AppStyles} from '../../App.style';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import style from '../transactions.list/style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/Button';
import {SelectInput} from '../../components/inputFields/SelectInput';
import InputField from '../../components/inputFields/TextInputField';
import {Util} from '../../util';
import CustomToast from '../../components/customToast';
import {AppHeader} from '../../components/AppHeader';

type Props = {
    id: string,
    type: 'approve' | 'reject' | 'cancel',
    onClose: ()=>void,
    refresh: ()=>void,
};
export const ManageRequest = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const {height} = React.useRef(Util.Functions.GetDeviceDimensions()).current;
    const dispatch = useDispatch();
    const modalRef = React.useRef();


    const onSubmit = React.useCallback(async (values) => {
        const comment = values.comment;
        try {
            const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
                moneyRequestId: props.id,
                moneyRequestUpdateDetails: {
                    action: getActionType(),
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    receiverComments: comment,
                },
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
            } else {
                dispatch(SetToast(getSuccessMessage(), 'success'));
                modalRef.current.onClose();
                props.refresh();
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger', false));
        }
    }, []);


    const getSuccessMessage = () => {
        if (props.type === 'approve') {
            return t('requests.messages.1');
        } else if (props.type === 'reject') {
            return t('requests.messages.2');
        } else {
            return t('requests.messages.3');
        }
    };

    const getActionType = (): string => {
        if (props.type === 'approve') {
            return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE;
        } else if (props.type === 'reject') {
            return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT;
        } else {
            return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.CANCEL;
        }
    };

    /**
     * Render modal title based on the request type
     * @returns {string}
     */
    const titleRender = () => {
        if (props.type === 'approve') {
            return t('requests.approve');
        } else if (props.type === 'reject') {
            return t('requests.reject');
        } else {
            return t('requests.cancel');
        }
    };

    const onClose = () => {
        modalRef.current.onClose();
    };

    return (
        <CustomToast isParent={false}>
            <SliderModal ref={modalRef} onClose={props.onClose} isModal={true} showClose={false}
                         bgColor={AppStyles.base_color_10}
                         heightSizes={[height]} selectedHeightIndex={1}>
                <View style={{flex: 1}}>
                    <AppHeader headerText={titleRender()} rightIcon={[{icon: 'Cancel', action: onClose}]}/>
                    <Form initialValues={{comment: ''}} validateSchema={Util.FormValidations.requestMoney}
                          onSubmit={onSubmit}>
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
                                            <Button label={titleRender()} action={handleSubmit}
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
                </View>
            </SliderModal>
        </CustomToast>
    );
};
