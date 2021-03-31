// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Pages_SuccessPage} from '../../components/Pages.SuccessPage';
import {useTranslation} from 'react-i18next';
import {Beneficiaries_SendMoney} from '../sendMoney.beneficiaries.create';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';
import {Beneficiary_Send} from '../sendMoney.beneficiaries.send';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {
    route: {
        params: {
            id: string,
            name: string,
            data: BeneficiaryDataTobeSharedType
        }
    }
};
export const CreateBeneficiary_Success = (props: Props) => {
    const {t} = useTranslation();
    const [showSendMoney, setShowSendMoney] = React.useState(false);
    const amount = props.route.params.amt;

    const closePage = () => {
        props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
    };

    const sendMoney = () => {
        setShowSendMoney(true);
    };


    return (
        <>
            <Pages_SuccessPage amt={amount} closeAction={closePage} id={props.route.params.id} type={'beneficiary'}
                               message={t('beneficiaries.messages.6')} name={props.route.params.data.nickName}
                               actionButton={[
                                   {label: 'Done', action: closePage},
                               ]}
                               tabsActions={[
                                   ...props.route.params.data.bankCode ? [
                                       {label: 'Send', action: sendMoney, icon: 'SendMoney_Menu'}
                                   ] : [],
                               ]}/>
            {
                showSendMoney === true &&
                <Beneficiary_Send onClose={closePage}
                                  bankCode={props.route.params.data.bankCode}
                                  bankName={props.route.params.data.bankName}
                                  fullName={props.route.params.data.fullName}
                                  relationShip={props.route.params.data.relationship}
                                  iban={props.route.params.data.iban}/>
            }
        </>
    );
};
