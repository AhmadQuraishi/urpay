// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import style from './style';
import API from '../../api';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {GradientContainer} from '../GradientContainer';
import {CircleIconView} from '../CircleIconView';
import {AppStyles} from '../../App.style';
import type {ContactItemPropsType} from './item';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ContactDetails_Item} from './contactDetails.item';
import {ActivityIndicator} from '../ActivityIndicator';
import {Util} from '../../util';
import Text from '../Text';
import Button from '../Button';
import {TransferProcess} from '../TransferProcess';
import {Beneficiary_Send} from '../../container/sendMoney.beneficiaries.send';
import {useTranslation} from 'react-i18next';

type Props = { close: ()=>void, delete: ()=>void } & ContactItemPropsType;
export const ContactDetails = (props: Props) => {
    const [details, setDetails] = React.useState<{ nickName: string, fullName: string, iban: string, bankName: string, bankCode: string, status: string, relationship: string, type: string, }>(null);
    const [showSend, setShowSend] = React.useState(false);
    const dispatch = useDispatch();
    const {t} = useTranslation();

    React.useEffect(() => {
        if (props.type === 'beneficiaries' || props.type === 'internationalBenef') {
            getBenDetails();
        }
    }, []);

    const getBenDetails = async () => {
        try {
            const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({beneficiaryId: props.id});
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                props.close();
                return;
            }
            if (props.type === 'beneficiaries') {
                setDetails({
                    nickName: response.body.nickName,
                    fullName: response.body.accountHolderName,
                    iban: response.body.iban,
                    bankName: response.body.bankName,
                    status: response.body.status,
                    bankCode: response.body.bankCode,
                    type: response.body.type,
                    relationship: response.body.relationShip,
                });
            } else {
                setDetails({
                    nickName: response.body.nickName,
                    fullName: `${response.body.firstName} ${response.body.lastName}`,
                    iban: response.body.iban,
                    bankName: response.body.branchName,
                    status: response.body.status,
                    bankCode: '',
                    type: response.body.type,
                    relationship: response.body.relationShip,
                });
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            props.close();
        }
    };

    const onClose = () => {
        setShowSend(false);
    };

    const sendMoneyToggle = () => {
        setShowSend(true);
    };

    const onDelete = () => {
        props.delete();
    };

    if (details === null) {
        return (
            <PageContainer withPadding={false}>
                <GradientContainer colors={AppStyles.gradiant_color_1} style={{paddingBottom: 40}}>
                    <AppHeader leftIcon={{icon: 'Back', action: props.close}} headerText={t('contacts.details')}
                               style={{backgroundColor: 'transparent'}}/>
                </GradientContainer>
                <ScrollView showsVerticalScrollIndicator={false} style={[style.main]} contentContainerStyle={{flex: 1}}>
                    <ActivityIndicator/>
                </ScrollView>
            </PageContainer>
        );
    }

    return (
        <>
            <PageContainer withPadding={false}>
                <GradientContainer colors={AppStyles.gradiant_color_1}
                                   style={{paddingBottom: 40}}>
                    <AppHeader leftIcon={{icon: 'Back', action: props.close}} headerText={t('contacts.details')}
                               style={{backgroundColor: 'transparent'}}/>
                    <View style={style.profileHeaderContainer}>
                        <CircleIconView style={{marginBottom: 10}} icon={{color: '#fff'}}
                                        bg={Util.Functions.GetNameBgColor(details.fullName)}
                                        type={'text'}
                                        label={details.fullName} size={70}/>
                        <Text size={8} style={style.profileHeaderLabel}>{details.nickName}</Text>
                    </View>
                </GradientContainer>
                <ScrollView showsVerticalScrollIndicator={false} style={[style.main]} contentContainerStyle={{flex: 1}}>
                    <View style={{flex: 1,marginLeft:10}}>
                        <ContactDetails_Item title={t('contacts.contactName')}
                                             subTitle={details.fullName}/>
                        <ContactDetails_Item title={t('contacts.bankName')} subTitle={details.bankName}/>
                        <ContactDetails_Item title={t('contacts.iban')} subTitle={details.iban}
                                             copyValue={details.iban}/>
                    </View>

                    <View style={{marginLeft:10}}>
                        <Button label={t('contacts.sendMoney')} action={sendMoneyToggle} type={'primary'}
                                style={{marginBottom: 10, marginTop: 50}}/>
                        <Button label={t('contacts.delete')} action={onDelete} type={'tertiary'}
                                fontStyle={{color: AppStyles.secondary_color_3}} style={style.deleteButton}/>
                    </View>
                </ScrollView>
            </PageContainer>
            {
                showSend === true &&
                <Beneficiary_Send onClose={onClose} bankCode={details.bankCode}
                                  bankName={details.bankName}
                                  fullName={details.fullName}
                                  relationShip={details.relationship}
                                  iban={details.iban}/>
            }
        </>
    );
};
