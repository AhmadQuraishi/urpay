import {useIsFocused} from '@react-navigation/native';
import {useEffect, useRef} from 'react';
export const useAdViewability = ({adDetails, logViewEvent}) => {
  const isFocused = useIsFocused();
  const didCallView = useRef(false);
  useEffect(() => {
    if (adDetails && logViewEvent) {
      const callLogViewEvent = async () => {
        if (adDetails?.ad_id && isFocused && !didCallView.current) {
          if (logViewEvent) await logViewEvent();
          didCallView.current = true;
        }
      };
      callLogViewEvent().then();
    }
  }, [adDetails, isFocused]);
};
