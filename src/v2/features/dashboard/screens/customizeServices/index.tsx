// @flow

import React, {memo, useCallback, useState} from 'react';
import {View} from 'react-native';
import useController from './controller';
import DraggableGrid from 'react-native-draggable-grid';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Link from 'src/v2/components/atoms/link';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import { Util } from 'urpay/utils/index';

const CustomizeServices: React.FC<any> = () => {
  const {data, onReset, onSave, onUpdate} = useController();
  const viewStyles = useStyle(styles);
  const [isDradding, setDragging] = useState(true);
  const width = getScreenWidth() * 0.3;
  const isKid = Util.Functions.isKidAccount();

  const renderItem = useCallback((item, index) => {
    if (item?.pageKey === 'empty') {
      return <View key={'empty' + item?.pageKey} style={{width: width}} />;
    }

    return (
      <View key={item?.pageKey}>
        <VerticalCellView
          title={item.label}
          iconName={item.iconName}
          fill={item.iconFill}
          backgroundColor={item.iconBg}
          imageName={item?.sourceUrl}
            size="medium"
            textSize="XS"
            withBgColor={!isKid}
        />
      </View>
    );
  }, []);

  return (
    <ScreenWithScroll
      scrollEnabled={!isDradding}
      refreshable={false}
      footerProps={{
        primaryButton: {
          label: {key: 'Save.Button'},
          onPress: onSave,
          disabled: isDradding,
        },
      }}
      headerProps={{
        type: 'default',
        headerLabel: {key: 'neopDashboard.Drag.Title'},
        subTitleLabel: {key: 'neopDashboard.Drag.Description'},
        rightComponent: (
          <Link
            label={{key: 'Reset.Button'}}
            onPress={onReset}
            textSize="XS"
          />
        ),
        closeIndicator: 'POP',
      }}>
      <View style={viewStyles.container}>
        <DraggableGrid
          key={'DraggableGrid'}
          data={data}
          numColumns={3}
          renderItem={renderItem}
          delayLongPress={0}
          itemHeight={data[0]?.item?.sourceHeight}
          onDragRelease={(item) => {
            onUpdate(item);
            setDragging(false);
          }}
          onDragItemActive={() => {
            setDragging(true);
          }}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default memo(CustomizeServices);
