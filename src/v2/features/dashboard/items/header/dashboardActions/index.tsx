import React, { memo, useRef, useCallback } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/core';
import useController from './controller';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';
import { CheckValidation } from 'src/v2/features/dashboard/components/checkValidation';
import IconButton from 'src/v2/components/molecules/iconButton';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import CellView from 'src/v2/components/molecules/cellView';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import { ACTIONS, ActionKey, CELLS_LIST_DATA, CellData } from './constants';
import SheetWithListView from 'src/v2/components/templates/sheets/sheetWithListView';
import Sheet from 'src/v2/components/templates/sheets/sheet';

const ProfileActions = () => {
  const viewStyle = useStyle(styles);
  const navigation = useNavigation<any>();

  const {
    openPayModalMain,
    navigateToTransfers,
    navigateToTransations,
    isKid,
  } = useController();

  const sheetRef = useRef<React.ElementRef<typeof BottomSheet>>(null);
  const handleCellPress = useCallback(
    (route: string, params?: string) => {
      sheetRef.current?.close();
      navigation.navigate(route, params);
    },
    [navigation]
  );

  const renderItem = useCallback(
    (item: CellData) => (
      <CellView
        {...item}
        cellViewStyle={viewStyle.cellViewStyle}
        onPress={() => handleCellPress(item.route, item.params)}
      />
    ),
    [handleCellPress, viewStyle.cellViewStyle]
  );

  const actionHandlers: Record<ActionKey, () => void> = {
    openPayModalMain,
    navigateToTransfers,
    navigateToTransations,
    openBottomSheet: () => sheetRef.current?.open(),
  };

  const fetchData = useCallback(
    async (_?: ListViewRequest): Promise<ListViewResponse<CellData>> => ({
      data: CELLS_LIST_DATA,
      pagination: {
        total: CELLS_LIST_DATA.length,
        limit: 0,
        offset: 0,
        // isComplected: true,
      },
    }),
    []
  );

  const actionsList = isKid
    ? ACTIONS.filter((action) => action?.isHiddenInKidMode !== true).map(
        (action) =>
          // kids don't top up their own wallet — this button asks a parent
          // to send money instead (matches the old kid dashboard's first
          // action button, KidHome.RequestMoney)
          action.onPressKey === 'openPayModalMain'
            ? {...action, labelKey: 'KidHome.RequestMoney'}
            : action
      )
    : ACTIONS;

  return (
    <>
      <View style={viewStyle.container}>
        {actionsList.map(({ labelKey, iconName, onPressKey }) => (
          <CheckValidation key={labelKey}>
            <IconButton
              label={{ key: labelKey }}
              iconName={iconName}
              onPress={actionHandlers[onPressKey]}
              appearance="button_large"
            />
          </CheckValidation>
        ))}
      </View>

      <Sheet sheetSize="M" ref={sheetRef}>
        <CardWithDetails
          header={{ label: { key: 'neopWalletVas.Options.Title' } }}
          data={CELLS_LIST_DATA}
          style={{ paddingHorizontal: 0 }}
          onItemPress={(id: string) => {
            const action = CELLS_LIST_DATA.find(
              (action) => action.id === id
            ) as CellData;
            handleCellPress(action.route, action.params);
          }}
        />
      </Sheet>
      {/* 
      <BottomSheet sheetSize="S" ref={sheetRef}>
        <ScreenWithListView<CellData>
          skipScreenPaddingTop
          headerProps={{headerLabel: {key: 'neopWalletVas.Options.Title'}}}
          fetchData={fetchData}
          style={viewStyle.listView}
          contentStyle={viewStyle.contentStyle}
          renderItem={renderItem}
        />
      </BottomSheet> */}
    </>
  );
};

export default memo(ProfileActions);
