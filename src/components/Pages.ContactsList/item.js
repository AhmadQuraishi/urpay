// @flow
import * as React from 'react';
import {View, Image} from 'react-native';
import CountriesISO from 'country-iso-3-to-2';
import API from '../../api';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Button from '../Button';
import {ActionSheet} from '../ActionSheet';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';
import Flag from 'react-native-flags';
import Env from '../../../env';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useDispatch} from 'react-redux';
import {Loader} from '../Loader';
import {SliderModal} from '../SliderModal';
import {ContactDetails} from './contactDetails';

export type ContactItemPropsType = {
    id: string,
    name: string,
    type: 'mobile' | 'beneficiaries' | 'internationalBenef',
    countryCode?: string,
    secondRow: string,
    img?: string,
    isUrPay: boolean,
    refreshBeneficiaries: ()=>void,
};
export const SendMoney_Item = (props: ContactItemPropsType) => {
    const dispatch = useDispatch();
    const [loading, setLoader] = React.useState(false);
    const [contactDetails, setContactsDetails] = React.useState(null);
    const contactModalRef = React.useRef();

    const getNameChar = () => {
        return Util.Functions.GetCharsFromString(props.name);
    };

    const invite = () => {
        Util.Functions.Share(Env.iosStoreURL);
    };

    const deleteBeneficiary = async () => {
        Util.Functions.Alert('Delete',
            'Are you sure you want to delete the beneficiary',
            'deleteBen', 'Yes', 'Cancel',
            async (id, isSuccess) => {
                if (isSuccess) {
                    try {
                        setLoader(true);
                        const response = await API.API_Calls.Beneficiaries.deleteBeneficiary({id: props.id});
                        if (response.withError === true) {
                            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                            setLoader(false);
                            return;
                        }
                        setLoader(false);
                        dispatch(SetToast('Beneficiary has been deleted successfully', 'success'));
                        props.refreshBeneficiaries();
                    } catch (e) {
                        setLoader(false);
                        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                    }
                }
            });

    };

    const closeModal = () => {
        contactModalRef.current?.onClose();
    };

    const closeContacts = () => {
        setContactsDetails(null);
    };


    //this will will be used to show contacts and beneficiary details
    const showContactDetail = () => {
        setContactsDetails('');
    };

    const getActionsList = () => {
        if (props.type === 'beneficiaries' || props.type === 'internationalBenef') {
            return ([
                {label: 'Details', action: showContactDetail},
                {label: 'Delete', action: deleteBeneficiary},
            ]);
        } else {
            return null;
        }
    };

    return (
        <>
            <View style={style.item}>
                <CircleIconView type={props.img ? 'img' : 'text'} icon={props.img ? {name: props.img} : {color: '#fff'}}
                                size={40}
                                bg={Util.Functions.GetNameBgColor(props.name)}
                                label={props.name}/>
                <View style={style.item_name}>
                    <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                        {props.name}
                    </Text>
                    {
                        props.secondRow ?
                            <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                                {props.secondRow}
                            </Text>
                            : null
                    }
                </View>
                <View style={style.item_leftIconsContainer}>
                    {
                        getActionsList() === null ? null :
                            <ActionSheet type={'native'} iconWidth={15} actions={getActionsList()}/>
                    }
                    {
                        props.isUrPay === true &&
                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                            <Icon name={'URPay'} width={30} height={30} fill={AppStyles.primary_color_2}/>
                            <Flag size={24} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                        </View>
                    }
                    {
                        props.isUrPay === false && props.type === 'mobile' &&
                        <Button label={'Invite'} action={invite} type={'tertiary'} style={style.actionButt}/>
                    }
                    {
                        props.type === 'beneficiaries' &&
                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                            <Icon name={'SarieLogo'} width={25} height={25} fill={AppStyles.primary_color_2}/>
                            <Flag size={24} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                        </View>
                    }
                    {
                        props.type === 'internationalBenef' &&
                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                            <Icon name={'Moneygram'} width={25} height={25} fill={AppStyles.primary_color_2}/>
                            <Flag size={24} code={CountriesISO(props.countryCode)} type={'flat'}
                                  style={{marginLeft: 5}}/>
                        </View>
                    }
                </View>
            </View>
            <Loader visible={loading}/>
            {
                contactDetails !== null &&
                <SliderModal ref={contactModalRef} onClose={closeContacts} isModal={true}
                             heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                    <ContactDetails close={closeModal} delete={deleteBeneficiary} {...props}/>
                </SliderModal>
            }
        </>
    );
};
