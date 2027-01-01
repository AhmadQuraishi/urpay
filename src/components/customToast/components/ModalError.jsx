//@flow
import * as React from 'react';
import {useEffect, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Linking, Keyboard} from 'react-native';
import {useSelector} from 'react-redux';

import ActionSheet from 'src/features/sadad/components/actionSheet';
import BottomSheet from 'src/features/sadad/components/bottomSheet';
import {getToastConfig} from 'src/redux/redux.selectors/toast.selector';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';
import AppContext from 'src/util/AppContext';
import type {ErrorConfigType} from 'src/components/customToast/types';
import type {ToastType} from 'src/redux/types';

import type {ActionButton} from '../types';

type Props = {
  config: ErrorConfigType | null,
  onClose: () => void,
  visible: boolean,
};

const ButtonType = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  CANCEL: 'secondary',
};

const ModalError = ({config, onClose, visible}: Props): React.Node => {
  const {t} = useTranslation();

  const popupModalRef = useRef<any>();
  const sliderModalRef = useRef<any>();

  const toastState: ToastType = useSelector(getToastConfig);

  const {actionButtons, errorType, iconUrl, titleId} = config || {};
  const message = toastState?.message || '';

  const modalRef = errorType === 'POPUP' ? popupModalRef : sliderModalRef;

  useEffect(() => {
    if (visible) {
      Keyboard.dismiss();
      setTimeout(() => {
        Keyboard.dismiss();
      }, 500);
      modalRef.current.open('top');
    } else {
      modalRef.current.close();
    }
  }, [modalRef, visible]);

  const buttons = useMemo(() => {
    const handleButtonAction = async (button: ActionButton) => {
      try {
        modalRef.current.close();
        if (button.type === 'CANCEL') {
          Util.Functions.navigation.reset({
            index: 0,
            routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
          });
          return;
        }
        if (!(await Linking.canOpenURL(button.screenUrl))) {
          return;
        }
        const destinationRoute = button.screenUrl
          .split('urpay://')[1]
          .split('?')[0]
          .split('/')
          .filter(Boolean)
          .pop();
        if (destinationRoute !== AppContext.getCurrentRoute()) {
          await Linking.openURL(button.screenUrl);
        }
      } catch (e) {
        console.error({e, message: e?.message});
      }
    };

    return (
      actionButtons
        ?.sort((a, b) => a.order - b.order)
        ?.map((button) => ({
          label: t(button.textId),
          type: ButtonType[button.type],
          action: () => handleButtonAction(button),
        })) || []
    );
  }, [actionButtons, modalRef, t]);

  const sliderButtons = useMemo(() => {
    if (!buttons.length) {
      return {};
    }
    return {
      buttonTop: buttons[0],
      buttonMiddle: buttons.length === 3 ? buttons[1] : undefined,
      buttonBottom: buttons.length > 3 ? buttons[2] : buttons[1] || undefined,
    };
  }, [buttons]);

  return (
    <>
      <BottomSheet
        modalRef={sliderModalRef}
        title={t(titleId)}
        description={message}
        onClose={onClose}
        image={{source: {uri: iconUrl}}}
        {...sliderButtons}
      />
      <ActionSheet
        modalRef={popupModalRef}
        title={t(titleId)}
        description={message}
        onClose={onClose}
        image={{source: {uri: iconUrl}}}
        buttons={buttons}
      />
    </>
  );
};

export default ModalError;
