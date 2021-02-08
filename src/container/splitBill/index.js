// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Title} from '../../components/Title';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import {Tabs} from '../../components/Tabs';

type Props = {
    route: {
        params: { id: string }
    }
};
export const SplitBill = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [txnDetails, setTxnDetails] = React.useState<null | { txnId: string, type: string, date: string, merchantName: string, branchName?: string, amount: string }>(null);
    const [selectedTab, setSelectedTab] = React.useState<number>(0);

    React.useEffect(() => {
        getTxnDetails();
    }, []);

    const getTxnDetails = async () => {
        const {id} = props.route.params;
        console.log(reduxState.UserDetails.wallets[0].id);
        try {
            const response = await API.API_Calls.Transfers.transactionDetails({
                walletNumber: reduxState.UserDetails.wallets[0].id,
                trxRefNum: id,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            console.log('----> zz', Util.Functions.GetTxnType(response.body.transactionRequestType));
            console.log('----> zz', response.body.transactionRequestType);
            setTxnDetails({
                txnId: response.body.transactionReferenceId,
                merchantName: i18n.language === 'ar' ? response.body.counterpartPartyNameAr : response.body.counterpartPartyNameEn,
                amount: response.body.amount.value,
                type: response.body.transactionRequestType,
                date: response.body.transactionDateAndTime,
            });
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            goBack();
        }
    };

    const goBack = () => {
        props.navigation.goBack();
    };

    const onTabChange = (id: string) => {
        setSelectedTab(id);
    };

    const renderFirstRow = () => {
        return (
            {
                leftValue: `${txnDetails.merchantName} - ${txnDetails.branchName}`,
                rightValue: {
                    val: Util.Functions.MoneyFormat(txnDetails.amount),
                    currency: t('general.sar'),
                },
            }
        );
    };

    const renderSecondRow = () => {
        return (
            {
                leftValue: Util.Functions.GetTxnType(txnDetails.type),
                rightValue: Util.Functions.DateTimeFormat(txnDetails.date, false),
            }
        );
    };

    return (
        <PageContainer withPadding={false}>
            <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={t('splitBill.splitBill')}/>
            <PageContainer withScroll={true} style={{marginTop: 20}}>
                <Title title={t('splitBill.billDetails')} style={{marginBottom: 10}}/>
                {
                    txnDetails === null ?
                        <ActivityIndicator color={AppStyles.primary_color_2}/>
                        :
                        <ListView_FlatListItemTransactional iconType={'text'} id={txnDetails.txnId}
                                                            firstRow={renderFirstRow()}
                                                            secRow={renderSecondRow()}
                                                            transactionType={txnDetails.type}/>
                }
                <Title title={t('splitBill.splitBillBetween')} style={{marginBottom: 10}}/>
                <Tabs onPress={onTabChange} items={[t('splitBill.splitEven'), t('splitBill.byAmt')]} type={0}
                      activeTab={selectedTab}/>

            </PageContainer>

        </PageContainer>
    );
};
