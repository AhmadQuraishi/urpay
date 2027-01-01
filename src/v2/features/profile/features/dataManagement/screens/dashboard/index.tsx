import React, { useMemo } from 'react';

import { useStyle } from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import type { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';

import useController from './controller';
import styles from './styles';

const DataManagementDashboard: React.FC = () => {
  const { options } = useController();
  const viewStyle = useStyle(styles);

  const headerProps = useMemo<IScreenHeaderProps>(
    () => ({
      headerLabel: { key: 'neopProfile.DataM.Header' },
      subTitleLabel: { key: 'neopProfile.DataM.Description1' },
      closeIndicator: 'POP',
    }),
    []
  );

  return (
    <ScreenWithScroll headerProps={headerProps} refreshable={false}>
      <View style={viewStyle.cards}>
        {options.map((option) => (
          <CellView
            type="bordered-secondary"
            key={option.id}
            withArrow
            {...option}
          />
        ))}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(DataManagementDashboard);
