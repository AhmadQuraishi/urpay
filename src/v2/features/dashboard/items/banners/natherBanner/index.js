// @flow

import getTestId from 'urpay/utils/getTestId';
import {t} from 'i18next';
import InfoModel from 'src/components/InfoModel';
import useController from './controller';
import {DashboardBanner} from 'src/components/DashboardBanner';
import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import {memo} from 'react';

const NatherBanner = () => {
  const {isShow, isShowNatherSlider, onUpdatePress, close} = useController();

  return (
    <>
      {isShow && (
        <DashboardItemView>
          <DashboardBanner
            text={t('Nather.Cashout.Hint')}
            onUpdatePress={onUpdatePress}
            buttonLabel={t('general.details')}
            iconName="CircleInfo"
          />
        </DashboardItemView>
      )}

      <InfoModel
        {...getTestId('InfoModel.dc61938f-2d76-43e9-ad35-c6ac05b6305a')}
        onClose={close}
        title={t('Nather.Cashout.Title')}
        message={t('Nather.Cashout.Description')}
        iconName={'cashOut'}
        primaryButtonLabel={t('General.Done')}
        primaryAction={close}
        isOpen={isShowNatherSlider}
      />
    </>
  );
};

export default memo(NatherBanner);
