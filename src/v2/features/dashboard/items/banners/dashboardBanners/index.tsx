import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import { AdContainer } from 'src/v2/features/advertisements';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import React from 'react';

const DashboardBanners = () => {
  const style = useStyle(styles);

  return (
    <DashboardItemView>
      <AdContainer
        limit={10}
        screenName={'DASHBOARD_BANNERS'}
        marginSize={32}
        bannerStyle={style.bannerStyle}
      />
    </DashboardItemView>
  );
};

export default React.memo(DashboardBanners);
