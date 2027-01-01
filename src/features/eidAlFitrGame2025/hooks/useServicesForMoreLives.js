import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import useServicesList from 'src/hooks/useServiceList';
import useServiceListKid from 'src/hooks/useServiceListKid';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import GameContext from '../context/GameContext';

export const useServicesForMoreLives = () => {
  const topupModelRef = useRef();
  const requestMoneyRef = useRef();
  const giftRequestCount = React.useRef(false);
  const tierCode = useSelector(getUserTierCode);

  const [servicesForEarnMoreLives, setServicesForEarnMoreLives] = useState([]);
  const {servicesListV2} = useServicesList({
    isSearch: true,
    topupModelRef,
  });
  const isKid = [
    Util.Constants.TIER_CODES.FAMILY,
    Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
  ].includes(tierCode);
  const {servicesList: servicesListKid} = useServiceListKid({
    giftRequestCount,
    requestMoneyRef,
    isSearch: true,
  });

  const servicesList = isKid ? servicesListKid : servicesListV2;

  const getServicesForEarnMoreLives = useCallback(async () => {
    const moreLives = GameContext.getMoreLivesServices() || [];
    const updatedServices = servicesList
      .map((service) => {
        const serviceForlive = moreLives.find(
          (m) => m.pageKey === service.pageKey
        );
        return serviceForlive ? {...service, ...serviceForlive} : null;
      })
      .filter((service) => service !== null)
      .sort((a, b) => a.priority - b.priority);

    setServicesForEarnMoreLives(updatedServices);
  }, [servicesListV2]);

  useEffect(() => {
    getServicesForEarnMoreLives();
  }, []);
  return {
    servicesForEarnMoreLives,
    topupModelRef,
    requestMoneyRef,
  };
};
