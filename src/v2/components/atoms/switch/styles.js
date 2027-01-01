import { StyleSheet } from 'react-native';
import { SWITCH_STATES, SWITCH_SIZE, SWITCH_HORIZANTAL_ALIGN, SWITCH_TYPES } from './constants';
const styles = (AppStylesV2) => StyleSheet.create({
    // Base container
    switchContainer: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    container: {
        flexDirection: 'row',
        alignItems: "center",
        minHeight: 44,
        gap: 8
    },

    [SWITCH_HORIZANTAL_ALIGN.END]: {
        flexDirection: 'row',

    },
    [SWITCH_HORIZANTAL_ALIGN.START]: {
        flexDirection: 'row-reverse',

    },

    // Size configurations
    [SWITCH_SIZE.SMALL]: {
        width: 36,
        height: 20,
        thumbSize: 14,
        thumbOffset: 9,
        borderRadius: 10
    },
    [SWITCH_SIZE.MEDIUM]: {
        width: 40,
        height: 24,
        thumbSize: 16,
        thumbOffset: 16,
        borderRadius: 13
    },
    [SWITCH_SIZE.LARGE]: {
        width: 52,
        height: 32,
        thumbSize: 22,
        thumbOffset: 22,
        borderRadius: 16
    },

    [SWITCH_TYPES.PRIMARY]: {
        // State-based container styles
        [SWITCH_STATES.ACTIVE]: (sizeConfig) => ({
            closedBackground: AppStylesV2.primary,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.INACTIVE]: (sizeConfig) => ({
            closedBackground: AppStylesV2.primary,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.DISABLED]: (sizeConfig) => ({
            closedBackground: AppStylesV2.neutrals_200,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            opacity: 0.5,
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.neutrals_300,
                left: 2,
                opacity: 0.5,
            }

        }),
    },
    [SWITCH_TYPES.SECONDARY]: {
        // State-based container styles
        [SWITCH_STATES.ACTIVE]: (sizeConfig) => ({
            closedBackground: AppStylesV2.primary_50,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.INACTIVE]: (sizeConfig) => ({
            closedBackground: AppStylesV2.button_disabled,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.DISABLED]: (sizeConfig) => ({
            closedBackground: AppStylesV2.neutrals_200,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            opacity: 0.5,
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.neutrals_300,
                left: 2,
                opacity: 0.5,
            }

        }),
    },
    [SWITCH_TYPES.HERO]: {
        // State-based container styles
        [SWITCH_STATES.ACTIVE]: (sizeConfig) => ({
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            closedBackground: '#F9A72D',
            backgroundColor: AppStylesV2.button_primary,
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.INACTIVE]: (sizeConfig) => ({
            closedBackground: AppStylesV2.neutrals_200,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.content_inverted,
                left: 2,
            }
        }),
        [SWITCH_STATES.DISABLED]: (sizeConfig) => ({
            closedBackground: AppStylesV2.neutrals_200,
            backgroundColor: AppStylesV2.neutrals_200,
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.borderRadius,
            paddingHorizontal: 2,
            justifyContent: 'center',
            thumb: {
                position: 'absolute',
                width: sizeConfig.thumbSize,
                height: sizeConfig.thumbSize,
                borderRadius: sizeConfig.thumbSize / 2,
                backgroundColor: AppStylesV2.neutrals_300,
                left: 2,
            }

        }),
    },



});

export default styles;