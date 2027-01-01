import Env from 'urpay/env';
import {getFirestore, doc, onSnapshot} from '@react-native-firebase/firestore';
import moment from 'moment';
import i18n from 'i18next';
import {useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

type MaintenanceConfig = {
  maintenance: boolean;
  time: {
    from: string;
    to: string;
  };
};

const getLocale = () =>  'en';

const formatDateTime = (date?: string) =>
  date ? moment(date).locale(getLocale()).format('hh:mm A') : '';

const formatDay = (date?: string) =>
  date ? moment(date).locale(getLocale()).format('dddd') : '';

const getMaintenanceMessage = (config: MaintenanceConfig | null) => {
  const fromDate = config?.time?.from;
  const toDate = config?.time?.to;

  if (!fromDate || !toDate) {
    return '';
  }

  return i18n.t('neopRegistration.SchedMaint.Hint', {
    value1: formatDay(fromDate),
    value2: formatDateTime(fromDate),
    value3: formatDateTime(toDate),
  });
};

const isCurrentTimeInMaintenanceTime = (config: MaintenanceConfig | null) => {
  const fromDate = config?.time?.from;
  const toDate = config?.time?.to;

  if (!config?.maintenance || !fromDate || !toDate) {
    return false;
  }

  return moment().isBetween(moment(fromDate), moment(toDate), undefined, '[]');
};

const useController = () => {
  const [config, setConfig] = useState<MaintenanceConfig | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  const {t} = useTranslation();

  const closeMaintenanceMsg = () => {
    setIsDismissed(true);
  };

  const isMaintenanceActive = useMemo(
    () => isCurrentTimeInMaintenanceTime(config),
    [config]
  );

  const message = useMemo(() => {
    return isMaintenanceActive
      ? t('neopRegistration.ServeDown.Hint')
      : getMaintenanceMessage(config);
  }, [config, isMaintenanceActive, t]);
  const isHidden = !config?.maintenance || isDismissed || !message;

  useEffect(() => {
    const db = getFirestore();
    const docRef = doc(db, Env.MAINTENANCE_MSG_MODE, Env.MAINTENANCE_MSG_DOC);
    return onSnapshot(
      docRef,
      (snapshot) => {
        setConfig((snapshot.data() as MaintenanceConfig) || null);
        setIsDismissed(false);
      },
      (error) => {
        setConfig(null);
        setIsDismissed(false);
        console.error('Failed to get maintenance status:', error);
      },
    );
  }, []);

  return {
    closeMaintenanceMsg,
    isHidden,
    message,
  };
};

export default useController;
