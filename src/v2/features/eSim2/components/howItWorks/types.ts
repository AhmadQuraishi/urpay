import { LabelTranslationType } from 'src/v2/components/atoms/text';

/**
 * Represents a single step in the How It Works carousel
 */
export interface IHowItWorksStep {
    id: string;
    preTitle: LabelTranslationType; // Label text (e.g., "Step")
    title: LabelTranslationType;
    description: LabelTranslationType;
    imageName?: string; // Icon/image name for the step
}

/**
 * Tab identifiers for the How It Works component
 */
export type HowItWorksTabId = 'automatic' | 'qrCode' | 'manual';

/**
 * Configuration for a single tab
 */
export interface IHowItWorksTab {
    id: HowItWorksTabId;
    label: LabelTranslationType;
    steps: IHowItWorksStep[];
    hasCarousel: boolean; // false for QR Code tab
}

/**
 * Props for the HowItWorks component
 */
export interface IHowItWorksProps {
    isVisible: boolean;
    onClose: () => void;
}

/**
 * Ref interface for the HowItWorks component
 */
export interface IHowItWorksRef {
    open: () => void;
    close: () => void;
}
