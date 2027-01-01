import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import Button from 'src/v2/components/atoms/button';
import Title from 'src/v2/components/atoms/title';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import noop from 'lodash/noop';
import {useController} from './controller';
import styles from './styles';

const ConnectedServicesScreen: React.FC = () => {
  const {
    filterProps,
    emptyViewProps,
    fetchData,
    renderItem,
    showConnectionPopup,
    openConnectionPopup,
    closeConnectionPopup,
    onBack,
    openFilter,
    isFilterActive,
    version,
  } = useController();
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  const headerView = React.useMemo(
    () => (
      <View style={viewStyle.headerSection}>
        <Title textSize="M" label={{key: 'OB.AISDashboard.Section'}} style={viewStyle.subtitle} />
      </View>
    ),
    [viewStyle]
  );

  const filterButton = React.useMemo(
    () => (
      <View style={viewStyle.filterButtonWrapper}>
        <Button
          type="header_default_icon"
          appearance="button_small"
          iconName="FilterOutline#Revamp"
          iconFill={AppStylesV2.content_tabBar}
          onPress={openFilter}
          style={viewStyle.filterButton}
        />
        {isFilterActive && <View style={viewStyle.filterDot} />}
      </View>
    ),
    [viewStyle, AppStylesV2, openFilter, isFilterActive]
  );

  return (
    <>
      <ScreenWithListView
        key={version}
        headerProps={{
          headerLabel: {key: 'OB.AISDashboard.Header'},
          closeIndicator: 'POP',
          onDismiss: onBack,
          rightActions: [
            {
              iconName: 'squareWarning_revamp',
              iconColor: AppStylesV2.content_tabBar,
              onPress: openConnectionPopup,
            },
          ],
          rightComponent: filterButton,
        }}
        // Keep the header expanded: actions row on top, title on its own line below.
        disableAutoHeaderHidden
        fetchData={fetchData}
        renderItem={renderItem}
        filterProps={filterProps}
        headerView={headerView}
        emptyViewProps={emptyViewProps}
        version={version}
        pageCount={20}
      />
      <InfoModal
        isOpen={showConnectionPopup}
        // The button only closes the sheet; onClose then runs closeConnectionPopup,
        // so it fires once whether the user taps or swipes down.
        onClose={closeConnectionPopup}
        sheetSize="S"
        icon={{
          name: 'Link2',
          color: AppStylesV2.primary,
          backgroundColor: AppStylesV2.primary_50,
        }}
        titleLabel={{key: 'OB.ConnectionPopup.Title'}}
        messageLabel={{key: 'OB.ConnectionPopup.Description'}}
        primaryButton={{
          label: {key: 'GotIt.Button'},
          type: 'primary_default',
          action: noop,
        }}
      />
    </>
  );
};

export default React.memo(ConnectedServicesScreen);
