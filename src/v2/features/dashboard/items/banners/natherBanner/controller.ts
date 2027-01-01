// @flow

import {useCallback, useState} from 'react';
import {useSelector} from 'react-redux';
import {getUserCheckStatus} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';

const useController = () => {
  const checkUserStatus = useSelector(getUserCheckStatus);
  const [isShowNatherSlider, setIsShowNatherSlider] = useState(false);
  const isShow = Util.Constants.USER_STATUS.PREDEACTIVATED === checkUserStatus;

  const onUpdatePress = useCallback(() => {
    setIsShowNatherSlider(true);
  }, []);

  const close = useCallback(() => {
    setIsShowNatherSlider(false);
  }, []);

  return {
    isShow,
    isShowNatherSlider,
    onUpdatePress,
    close,
  };
};

export default useController;
