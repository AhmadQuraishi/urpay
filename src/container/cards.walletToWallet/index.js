// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import style from './style';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import PageContainer from '../../components/PageContainer';
import Text from '../../components/Text';
import {Cards_WalletToWallet_Select} from './selectWallet';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import {Cards_WalletToWallet_SelectionField} from './selectionField';


export const Card_WalletToWallet = (props: Props) => {
        const reduxState: ReducerTypes = useSelector(state => state);
        const [showWallet, setShowWallet] = React.useState(false);
        const modalRef = React.useRef();
        const {t} = useTranslation();

        const goBack = () => {
            props.navigation.goBack();
        };

        const closeWalletSelection = (isModal: boolean) => {
            if (isModal === true) {
                setShowWallet(false);
            } else {
                modalRef.current.onClose();
            }
        };


        const onSubmit = (values: any) => {
            console.log(values);
        };

        return (
            <>
                <PageContainer withPadding={false} withScroll={false}>
                    <AppHeader headerText={t('cards.walletToWallet')} leftIcon={{icon: 'Back', action: goBack}}
                               style={{backgroundColor: AppStyles.primary_color_2}}/>
                    <PageContainer withScroll={true} withPadding={true} style={{paddingTop: 20}}>
                        <Cards_WalletToWallet_SelectionField label={'From'} currency={'USD'} countryCode={'US'}/>
                        <Cards_WalletToWallet_SelectionField label={'To'} currency={'SAR'} countryCode={'SA'}/>
                    </PageContainer>
                </PageContainer>
                {
                    showWallet &&
                    <SliderModal ref={modalRef} onClose={closeWalletSelection} isModal={false}
                                 heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                        <Cards_WalletToWallet_Select close={closeWalletSelection}/>
                    </SliderModal>
                }
            </>
        );
    }
;
