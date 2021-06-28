// @flow
import * as React from 'react';
import {
  View,
  Modal,
  Animated,
  TouchableOpacity,
  StatusBar,
  DeviceEventEmitter,
} from 'react-native';
import style from './style';
import {TopupOptions_AmountSection} from './amtSection';
import {BlurContainer} from '../../components/BlurContainer';
import {TopupOptions_Types} from './types';
import {TopupOptions_CardHeader} from './cardHeader';
import type {TopupOptionsContextType} from './index.type';
import {ToupOptions_SectionsContainer} from './sectionsContainer';
import {Util} from '../../util';
import Toast from '../../redux/redux.reducers/toasts';
import CustomToast from '../../components/customToast';
import {useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';

type Props = {};
export const TopupOptionsContext: TopupOptionsContextType =
  React.createContext(null);
export const TopupOptions: * = React.forwardRef((props: Props, ref): * => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedTopupOption, setSelectedTopupOption] = React.useState(null);
  const [enteredAmt, setEnteredAmt] = React.useState(0);
  const paddingHorizontal = React.useRef(10).current;
  const [leftButton, setLeftButton] = React.useState('close');

  React.useEffect(() => {
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.TOPUP_OPTIONS,
      () => {
        open();
      },
    );
    return () => {
      event.remove();
    };
  }, []);

  const open = () => {
    setIsOpen(true);
  };
  const close = async () => {
    //clear data before close
    setSelectedTopupOption(null);
    setEnteredAmt(0);
    enteredAmt.current = 0;

    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsOpen(false);

    try {
      await Util.SharedProcess.GetWalletDetails(
        reduxState.UserDetails.wallets[0].id,
      );
    } catch (e) {
      //do nothing
    }
  };

  React.useImperativeHandle(ref, () => ({
    open: open,
    close: close,
  }));

  return (
    <Modal visible={isOpen} transparent={true} animationType={'slide'}>
      <CustomToast isParent={false}>
        <BlurContainer
          blurAmount={1}
          type={'dark'}
          withBlure={true}
          style={{width: '100%', height: '100%', position: 'absolute'}}>
          <View
            style={{width: '100%', height: '100%', justifyContent: 'flex-end'}}>
            <TouchableOpacity
              style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                top: 0,
                left: 0,
              }}
              onPress={close}
            />
            <TopupOptionsContext.Provider
              value={{
                paddingHorizontal: paddingHorizontal,
                amt: enteredAmt,
                leftButton: leftButton,
                setLeftButton: setLeftButton,
                setEnteredAmt: setEnteredAmt,
                topupOptions: {selectedTopupOption, setSelectedTopupOption},
              }}>
              <View style={[style.mainContainer]}>
                {isOpen && <ToupOptions_SectionsContainer close={close} />}
              </View>
            </TopupOptionsContext.Provider>
          </View>
        </BlurContainer>
      </CustomToast>
    </Modal>
  );
});
