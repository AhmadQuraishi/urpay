import { IHowItWorksTab, HowItWorksTabId } from './types';

/**
 * Tab configurations for the How It Works component
 * Each tab contains its steps directly
 */
export const HOW_IT_WORKS_TABS: IHowItWorksTab[] = [
    {
        id: 'automatic',
        label: { key: 'Automatically.Tab' },
        hasCarousel: true,
        steps: [
            {
                id: 'auto_1',
                preTitle: { key: 'neoC&P.ActivateSim.Title' },
                title: { key: 'neoC&P.ActivateSim.Title' },
                description: { key: 'neoC&P.ActivateSim.Description' },
                imageName: 'revamp_esim_HIW_auto01',
            },
            {
                id: 'auto_2',
                preTitle: { key: 'neoC&P.NameeSim.Label' },
                title: { key: 'neoC&P.NameeSim.Title' },
                description: { key: 'neoC&P.NameeSim.Description' },
                imageName: 'revamp_esim_HIW_auto02',
            },
            {
                id: 'auto_3',
                preTitle: { key: 'neoC&P.DataeSim.Label' },
                title: { key: 'neoC&P.DataeSim.Title' },
                description: { key: 'neoC&P.DataeSim.Description' },
                imageName: 'revamp_esim_HIW_auto03',
            },
            {
                id: 'auto_4',
                preTitle: { key: 'neoC&P.TurneSim.Label' },
                title: { key: 'neoC&P.TurneSim.Title' },
                description: { key: 'neoC&P.TurneSim.Desription' },
                imageName: 'revamp_esim_HIW_auto04',
            },
        ],
    },
    {
        id: 'qrCode',
        label: { key: 'QRCode.Tab' },
        hasCarousel: false,
        steps: [
            {
                id: 'qr_1',
                preTitle: { key: 'neoC&P.Scan.Label' },
                title: { key: 'neoC&P.Scan.Title' },
                description: { key: 'neoC&P.Scan.Description' },
                imageName: 'revamp_esim_HIW_qr',
            },
        ],
    },
    {
        id: 'manual',
        label: { key: 'Manually.Tab' },
        hasCarousel: true,
        steps: [
            {
                id: 'manual_1',
                preTitle: { key: 'neoC&P.Manual.Label' },
                title: { key: 'neoC&P.Manual.Title' },
                description: { key: 'neoC&P.Manual.Description' },
                imageName: 'revamp_esim_HIW_manually01',
            },
            {
                id: 'manual_2',
                preTitle: { key: 'neoC&P.Plan.Label' },
                title: { key: 'neoC&P.Plan.Title' },
                description: { key: 'neoC&P.Plan.Description' },
                imageName: 'revamp_esim_HIW_manually02',
            },
            {
                id: 'manual_3',
                preTitle: { key: 'neoC&P.ActivatePl.Label' },
                title: { key: 'neoC&P.ActivatePl.Title' },
                description: { key: 'neoC&P.ActivatePl.Description' },
                imageName: 'revamp_esim_HIW_manually03',
            },
            {
                id: 'manual_4',
                preTitle: { key: 'neoC&P.Finish.Label' },
                title: { key: 'neoC&P.Finish.Title' },
                description: { key: 'neoC&P.Finish.Description' },
                imageName: 'revamp_esim_HIW_manually04',
            },
        ],
    },
];

/**
 * Get tab configuration by ID
 */
export const getTabById = (tabId: HowItWorksTabId): IHowItWorksTab | undefined => {
    return HOW_IT_WORKS_TABS.find((tab) => tab.id === tabId);
};

/**
 * Default selected tab
 */
export const DEFAULT_TAB_ID: HowItWorksTabId = 'automatic';

