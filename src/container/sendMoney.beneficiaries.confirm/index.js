// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import style from './style';
import API from '../../api';
import {useDispatch, useSelector} from 'react-redux';
import {DetailsScreen_Item} from './item';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {CircleIconView} from '../../components/CircleIconView';
import {AppHeader} from '../../components/AppHeader';
import {GradientContainer} from '../../components/GradientContainer';
import Button from '../../components/Button';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SliderModal} from '../../components/SliderModal';
import {PrivateRoutes} from '../../routes/RoutesList';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';
import {Loader} from '../../components/Loader';
import type {ReducerTypes} from '../../redux/redux.reducers';

type Props = {
    route: {
        params: {
            type: 'local' | 'moneygram',
            pageTitle: string,
            profileShowingName: string,
            profileShowingLetters: string,
            details: { label: string, value: string }[],
            dataToSend: BeneficiaryDataTobeSharedType,
        }
    }
};
export const Beneficiaries_SendMoney_Confirm = (props: Props): * => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const params = props.route.params;
    const [loading, setLoader] = React.useState(false);

    React.useEffect(() => {

    }, []);

    const goBack = () => {
        props.navigation.goBack();
    };

    const onConfirm = async () => {
        //navigate to otp
        try {
            setLoader(true);
            const response = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
            });
            setLoader(false);
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            API.setHeaderData({otpToken: response.body.OTPToken});
            props.navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM_OTP, {
                type: props.route.params.type,
                otpRef: response.body.OTPReference,
                data: props.route.params.dataToSend,
            });
        } catch (e) {
            setLoader(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }

    };


    return (
        <>
            <PageContainer withPadding={false}>
                <GradientContainer colors={AppStyles.gradiant_color_1}
                                   style={{paddingBottom: 40}}>
                    <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={params.pageTitle}
                               style={{backgroundColor: 'transparent'}}/>
                    <View style={style.profileHeaderContainer}>
                        <CircleIconView style={{marginBottom: 10}} icon={{color: '#fff'}}
                                        bg={Util.Functions.GetNameBgColor(params.profileShowingLetters)}
                                        type={'text'}
                                        label={params.profileShowingLetters} size={70}/>
                        <Text size={8} style={style.profileHeaderLabel}>{params.profileShowingName}</Text>
                    </View>
                </GradientContainer>
                <ScrollView showsVerticalScrollIndicator={false} style={[style.main]} contentContainerStyle={{flex: 1}}>
                    <View style={{flex: 1}}>
                        {
                            params.details.map((item, index) => {
                                return (
                                    <DetailsScreen_Item key={index} title={item.label}
                                                        subTitle={item.value}/>
                                );
                            })
                        }
                    </View>

                    <View>
                        <Button label={t('moneyGram.confirm')} action={onConfirm} type={'primary'}
                                style={{marginBottom: 10, marginTop: 50,alignSelf:'center'}}/>
                    </View>
                </ScrollView>
            </PageContainer>
            <Loader visible={loading}/>
        </>
    );
};
