// @flow
import * as React from 'react';
import {View, Modal, Animated} from 'react-native';
import style from './style';
import {TopupOptions_AmountSection} from './amtSection';
import {BlurContainer} from '../../components/BlurContainer';
import {TopupOptions_Types} from './types';
import {TopupOptions_CardHeader} from './cardHeader';
import type {TopupOptionsContextType} from './index.type';

type Props = {};
export const TopupOptionsContext: TopupOptionsContextType = React.createContext(null);
export const TopupOptions = React.forwardRef((props: Props, ref) => {
    const [isOpen, setIsOpen] = React.useState(true);
    const [selectedTopupOption, setSelectedTopupOption] = React.useState(null);
    const animation1Ref = React.useRef(Animated.Value(0)).current;

    React.useEffect(() => {
        setIsOpen(true);
    }, []);


    const modalRender = () => {
        return (
            <View>
                <TopupOptions_CardHeader/>
                <TopupOptions_AmountSection/>
                <TopupOptions_Types/>
            </View>
        );
    };

    return (
        <Modal visible={true} transparent={true} animationType={'slide'}>
            <BlurContainer blurAmount={1} type={'dark'}
                           style={{width: '100%', height: '100%', justifyContent: 'flex-end'}}>
                <TopupOptionsContext.Provider value={{topupOptions: {selectedTopupOption, setSelectedTopupOption}}}>
                    <View style={style.mainContainer}>
                        {
                            setIsOpen && modalRender()
                        }

                    </View>
                </TopupOptionsContext.Provider>
            </BlurContainer>
        </Modal>
    );
});
