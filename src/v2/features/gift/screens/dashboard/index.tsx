import React, {useCallback, useMemo, useRef} from 'react';
import useController from './controller';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {GiftRequestType} from 'src/v2/features/gift/apis/types';
import GiftTypeBottomSheet from 'src/v2/features/gift/components/giftTypeBottomSheet';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import GiftRequestCard from 'src/v2/features/gift/components/giftRequestCard';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const DashboardScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    fetchGiftData,
    chipsList,
    selectedTab,
    handleTabChange,
    handleGiftPress,
    version,
  } = useController();

  const giftTypeSheetRef = useRef<BottomSheetRef>(null);

  // Render each gift item as card
  const renderItem = useCallback(
    (item: GiftRequestType): React.ReactElement => {
      return (
        <GiftRequestCard
          key={item.requestId}
          item={item}
          isSent={selectedTab === 0}
          onPress={handleGiftPress}
        />
      );
    },
    [selectedTab, handleGiftPress]
  );

  const handleSendGiftPress = useCallback(() => {
    giftTypeSheetRef.current?.open();
  }, []);

  const filterPropsConfig = useMemo(
    () => ({
      chipsList: chipsList.map((chip, index) => ({
        ...chip,
        payload: {...chip, index},
      })),
      initialIndex: 0,
      onPress: (payload: any) => {
        const chipIndex =
          payload?.index ??
          payload?.payload?.index ??
          (payload?.type === 'sent' ? 0 : 1);
        handleTabChange(chipIndex);
      },
      skeleton: false,
      variant: 'segment' as const,
      isFullWidth: true,
    }),
    [chipsList, handleTabChange]
  );

  const emptyViewProps = useMemo(
    () => ({
      iconName: 'RevampGift',
      iconSize: 52,
      titleKey:
        selectedTab === 1
          ? ({key: 'neopGifts.EmptyRece.Title1'} as const)
          : ({key: 'neopGifts.Empty.Title1'} as const),
      subTitleKey:
        selectedTab === 1
          ? ({key: 'neopGifts.EmptyRece.Description1'} as const)
          : ({key: 'neopGifts.Empty.Description1'} as const),
      cta:
        selectedTab === 0
          ? {
              label: {key: 'SendGift.Button'},
              onPress: handleSendGiftPress,
              appearance: 'button_medium' as const,
              type: 'primary_default' as const,
              iconName: 'RevampGift',
            }
          : undefined,
    }),
    [selectedTab, handleSendGiftPress]
  );

  return (
    <>
      <ScreenWithListView<GiftRequestType>
        headerProps={{
          headerLabel: {key: 'neopGifts.Empty.Title2'},
          subTitleLabel: {key: 'neopGifts.Empty.Description2'},
          closeIndicator: 'POP',

          rightComponent: (
            <Button
              type="icon_action"
              iconName={'plus'}
              iconFill={viewStyle.content_action}
              onPress={handleSendGiftPress}
            />
          ),
        }}
        filterProps={filterPropsConfig}
        fetchData={fetchGiftData}
        renderItem={renderItem}
        emptyViewProps={emptyViewProps}
        footerProps={{
          primaryButton: {
            label: {key: 'SendNewGift.Button'},
            onPress: handleSendGiftPress,
          },
        }}
        refreshable
        version={`${version}`}
        withoutBackground
      />
      <GiftTypeBottomSheet ref={giftTypeSheetRef} />
    </>
  );
};

export default React.memo(DashboardScreen);
