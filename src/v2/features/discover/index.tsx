import React, { memo, useMemo } from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import ShareCard from './components/shareCard';
import { useStyle } from 'src/Theme/useStyle';
import styles from './style';
import useController from './controller';
import EmptyView from 'src/v2/components/molecules/emptyView';
import View from 'src/v2/components/atoms/view';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import Card from 'src/v2/components/atoms/card';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { Util } from 'src/util';
import { CheckValidation } from 'src/v2/features/dashboard/components/checkValidation';

const DiscoverTab = () => {
  const {
    onSearch,
    createNewEsim,
    addNewFamilyMember,
    addNewCard,
    navToHelp,
    navToFamilyRequests,
    navToTakaful,
    navToEmkan,
    navToGameCenter,
    navToVCash,
    servicesData,
    isKid,
  } = useController();
  const viewStyle = useStyle(styles);

  const firstSection = [
    {
      id: '1',
      avatar: { iconName: 'discover_option_1' },
      title: { key: 'neopFamilyWallet.Services.Label1' },
      subtitle: { key: 'neopFamilyWallet.Services.Description2' },
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.CREATE_NEW_CARD,
      onPress: addNewCard,
    },
    {
      id: '2',
      avatar: {
        iconName: 'discover_option_2',
        fill: 'transparent',
        stroke: viewStyle.stroke,
      },
      title: { key: 'neopFamilyWallet.Services.Label2' },
      subtitle: { key: 'neopFamilyWallet.Services.Description3' },
      onPress: createNewEsim,
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.ESIM,
    },
    {
      id: '3',
      avatar: { iconName: 'discover_option_4' },
      title: { key: 'neopFamilyWallet.Services.Label3' },
      subtitle: { key: 'neopFamilyWallet.Services.Description4' },
      entitlementKey:
        Util.Constants.ITEM_ENTITLEMENTS.TAKAFUL_ALRAJHI_DASHBOARD,
      onPress: navToTakaful,
    },
    {
      id: '4',
      avatar: { iconName: 'discover_option_5' },
      title: { key: 'neopFamilyWallet.Services.Label4' },
      subtitle: { key: 'neopFamilyWallet.Services.Description5' },
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.EMKAN,
      onPress: navToEmkan,
    },
  ];

  const secondSection = [
    {
      id: '1',
      avatar: { iconName: 'discover_option_3' },
      title: { key: 'neopFamilyWallet.Services.Label5' },
      subtitle: { key: 'neopFamilyWallet.Services.Description6' },
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.FAMILY,
      onPress: addNewFamilyMember,
    },
    {
      id: '2',
      avatar: {
        iconName: 'family_requests_revamp',
      },
      title: { key: 'neopFamilyWallet.Services.Label6' },
      subtitle: { key: 'neopFamilyWallet.Services.Description7' },
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.FAMILY,
      onPress: navToFamilyRequests,
    },
  ];

  const thirdSection = [
    {
      id: '1',
      avatar: {
        iconName: 'game_revamp',
        fill: 'transparent',
        stroke: viewStyle.stroke,
      },
      title: { key: 'neopFamilyWallet.Services.Label7' },
      subtitle: { key: 'neopFamilyWallet.Services.Description8' },
      entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.GAME_CONTAINER,
      onPress: navToGameCenter,
    },
  ];

  const filterByEntitlement = (items: ICellViewProps[]) => {
    return items.filter(
      (item: any) =>
        Util.Functions.IsItemEntitled(item.entitlementKey)?.entitled
    );
  };

  const entitledFirstSection = filterByEntitlement(firstSection);
  const entitledSecondSection = filterByEntitlement(secondSection);
  const entitledThirdSection = filterByEntitlement(thirdSection);
  const gamesSection = useMemo<ICellViewProps[]>(
    () => [
      ...filterByEntitlement([
        {
          id: 'vCash',
          avatar: {
            imageName: 'VCashRulesAvatar',
            withBgColor: false,
            imageResizeMode: 'contain',
            style: viewStyle.vCashAvatar,
            iconStyle: viewStyle.vCashAvatar,
          },
          title: { key: 'neopVirtualMoney.Service.Header' },
          subtitle: { key: 'neopVirtualMoney.Service.Description1' },
          entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.V_CASH,
          onPress: navToVCash,
        } as ICellViewProps,
      ]),
      ...entitledThirdSection,
    ],
    [entitledThirdSection, navToVCash, viewStyle.vCashAvatar]
  );

  const currentView = useMemo(() => {
    if (servicesData === undefined) {
      return (
        <>
          <ShareCard />
          <CheckValidation>
            <CardDetails
              header={{
                label: { key: 'neopFamilyWallet.Services.Section3' },
              }}
              data={gamesSection}
            />
            {entitledFirstSection.length > 0 && (
              <CardDetails
                header={{
                  label: { key: 'neopFamilyWallet.Services.Section1' },
                }}
                data={entitledFirstSection}
              />
            )}

            {entitledSecondSection.length > 0 && (
              <CardDetails
                header={{
                  label: { key: 'neopFamilyWallet.Services.Section2' },
                }}
                data={entitledSecondSection}
              />
            )}
          </CheckValidation>
        </>
      );
    }

    if (servicesData && servicesData.length === 0) {
      return (
        <EmptyView
          iconName="disover_tab"
          titleKey={{
            key: 'neopStore.Results.Title',
          }}
          subTitleKey={{ key: 'neopStore.Results.Description' }}
        />
      );
    }

    // return services grid view to show only 3 columns
    return (
      <>
        {isKid && <ShareCard />}

        <View style={viewStyle.gridStyle}>
          {servicesData.map((item: any) => (
            <Card
              style={viewStyle.serviceItem}
              onPress={item?.action}
              analyticsLabel={item?.label}>
              <VerticalCellView
                key={item.id}
                title={item.label}
                iconName={item.iconName}
                fill={item.iconFill}
                backgroundColor={item.iconBg}
                imageName={item?.sourceUrl}
                size="medium"
                textSize="XS"
                withBgColor={!isKid}
              />
            </Card>
          ))}
        </View>
      </>
    );
  }, [
    servicesData,
    isKid,
    viewStyle,
    entitledFirstSection,
    entitledSecondSection,
    gamesSection,
  ]);

  return (
    <ScreenWithScroll
      refreshable={false}
      style={viewStyle.screenStyle}
      contentStyle={viewStyle.footerStyle}
      headerProps={
        isKid
          ? {
              closeIndicator: 'CUSTOM',
              rightActions: [
                { iconName: 'questionBubble_revamp', onPress: navToHelp },
              ],
            }
          : {
              closeIndicator: 'NONE',
            }
      }
      footerProps={{ style: viewStyle.footerStyle }}
      searchProps={
        isKid
          ? undefined
          : {
              rightIcon:
                servicesData?.length >= 0
                  ? undefined
                  : { name: 'questionBubble_revamp' },
              onSearchChange: onSearch,
              onRightIcon: navToHelp,
            }
      }
    >
      {currentView}
    </ScreenWithScroll>
  );
};

export default memo(DiscoverTab);
