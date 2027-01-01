import React, {useCallback, useEffect, useRef, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useFocusEffect} from '@react-navigation/core';
import {isBlocked} from '../../utils/util';
import {
  DASHBOARD_MODAL_HANDLER,
  DASHBOARD_MODALS,
  DASHBOARD_MODALS_AUTO,
} from '../../constants';

let isShown = false;
const ModalContainer = () => {
  const [modalIndex, setModalIndex] = useState<any>(0);
  const [Modal, setModal] = useState<any>(null);
  const modalRef = useRef<any>();
  const blocked = isBlocked();

  const modals = !blocked ? DASHBOARD_MODALS_AUTO : [];

  const [isDismiss, setIsDismiss] = useState(false);
  const [isOnDemand, setIsOnDemand] = useState(false);

  const nextModal = () => {
    const nextIndex = modalIndex + 1;
    if (nextIndex < modals?.length) {
      setModalIndex(nextIndex);
    } else {
      isShown = true;
    }
  };

  const onDismiss = () => {
    setTimeout(() => {
      if (isDismiss) {
        nextModal();
      }
    }, 100);
  };

  const onShow = () => {};

  const handleOnSuccess = () => {
    const canShow = modalRef.current?.canShow();

    if (canShow) {
      modalRef.current?.show();
    } else {
      nextModal();
    }
  };

  const handleOnError = () => {
    nextModal();
  };

  useEffect(() => {
    setModal(modals?.[modalIndex]);
  }, [modalIndex, modals]);

  useEffect(() => {
    if (Modal && modalRef.current && isDismiss && !isShown) {
      modalRef.current?.loadData().then(handleOnSuccess).catch(handleOnError);
    }
  }, [Modal, isDismiss]);

  useEffect(() => {
    const prepareModal = async () => {
      if (isOnDemand) {
        modalRef.current.reset?.();
        setIsOnDemand(false);
      }
      modalRef.current?.loadData().then(handleOnSuccess).catch(handleOnError);
    };

    if ((Modal && modalRef.current && isDismiss && !isShown) || isOnDemand)
      prepareModal();
  }, [Modal, isDismiss, isOnDemand]);

  useEffect(() => {
    const event = DeviceEventEmitter.addListener(
      DASHBOARD_MODAL_HANDLER,
      (modalName) => {
        if (DASHBOARD_MODALS?.[modalName]) {
          setIsOnDemand(true);
          setModal(() => DASHBOARD_MODALS[modalName]);
        }
      }
    );

    return () => {
      event.remove();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      setIsOnDemand(false);
      setIsDismiss(true);

      return () => {
        setIsDismiss(false);
      };
    }, [])
  );

  if (!Modal) {
    return null;
  }

  return <Modal ref={modalRef} onShow={onShow} onDismiss={onDismiss} />;
};

export default React.memo(ModalContainer);
