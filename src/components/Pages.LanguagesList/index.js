// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {Languages_Item} from './item';
import {SliderModal} from '../SliderModal';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';

type Props = {
    selectedLanguage: (lang: string)=>void,
    close: ()=>void,
};
export const Pages_LanguagesList = (props: Props) => {
    const {height} = Util.Functions.GetDeviceDimensions();
    const {i18n} = useTranslation();
    const modalRef = React.useRef();


    const onClose = () => {
        modalRef.current.onClose();
    };

    const isSelected = (lang) => {
        return (lang === i18n.language);
    };
    return (
        <SliderModal ref={modalRef} onClose={props.close} showClose={false} closeOnClickOutside={false}
                     heightSizes={[height]}
                     selectedHeightIndex={1}>
            <PageContainer withPadding={false}>
                <AppHeader headerText={'Languages'} leftIcon={{icon: 'Back', action: onClose}}/>
                <PageContainer withPadding={true} withScroll={true} style={{paddingTop: 20}}>
                    <Languages_Item lang={Util.Constants.LANGUAGES.AR}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.AR)}/>
                    <Languages_Item lang={Util.Constants.LANGUAGES.EN}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.EN)}/>
                    <Languages_Item lang={Util.Constants.LANGUAGES.UR}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.UR)}/>
                    <Languages_Item lang={Util.Constants.LANGUAGES.TL}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.TL)}/>
                    <Languages_Item lang={Util.Constants.LANGUAGES.HI}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.HI)}/>
                    <Languages_Item lang={Util.Constants.LANGUAGES.BN}
                                    isSelected={isSelected(Util.Constants.LANGUAGES.BN)}/>
                </PageContainer>
            </PageContainer>
        </SliderModal>
    );
};
