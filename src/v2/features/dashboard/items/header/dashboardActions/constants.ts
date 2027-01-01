import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

/* -------------------------------------------------------------------------- */
/*                                   Actions                                  */
/* -------------------------------------------------------------------------- */

export const ACTIONS = [
  {
    labelKey: 'AddMoney.IconicButton',
    iconName: 'addMoney_revamp',
    onPressKey: 'openPayModalMain',
    isHiddenInKidMode: false,
  },
  {
    labelKey: 'Transfer.IconicButton',
    iconName: 'transferIcon',
    onPressKey: 'navigateToTransfers',
    isHiddenInKidMode: false,
  },
  {
    labelKey: 'Transactions.IconicButton',
    iconName: 'billIcon',
    onPressKey: 'navigateToTransations',
    isHiddenInKidMode: false,
  },
  {
    labelKey: 'More.IconicButton',
    iconName: 'threeDots',
    onPressKey: 'openBottomSheet',
    isHiddenInKidMode: true,
  },
] as const;

export type ActionKey = (typeof ACTIONS)[number]['onPressKey'];

/* -------------------------------------------------------------------------- */
/*                                   Cells                                    */
/* -------------------------------------------------------------------------- */

export type CellData = ICellViewProps & {
  route: string;
  params?: string,
};

export const CELLS_LIST_DATA: CellData[] = [
  {
    id: '1',
    avatar: {iconName: 'walletv2'},
    title: {key: 'neopWalletVas.Options.Option1'},
    subtitle: {key: 'neopWalletVas.Options.Description1'},
    route: PrivateRoutes.DASHBOARD.WALLET_DETAILS,
  },
  {
    id: '2',
    avatar: {iconName: 'dashboardFamily'},
    title: {key: 'neopWalletVas.Options.Option2'},
    subtitle: {key: 'neopWalletVas.Options.Description2'},
    route: PrivateRoutes.FAMILY_ROUTES.FAMILY,
    params : PrivateRoutes.FAMILY_ROUTES.FAMILY_MEMBERS_DASHBOARD
  },
  {
    id: '3',
    avatar: {iconName: 'theme#revamp'},
    title: {key: 'neopWalletVas.Options.Option3'},
    subtitle: {key: 'neopWalletVas.Options.Description3'},
    route: PrivateRoutes.DASHBOARD.THEMES,
  },
];
