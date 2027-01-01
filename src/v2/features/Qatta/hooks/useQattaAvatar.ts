import { useMemo } from 'react';
import { Util } from 'urpay/utils';

type AvatarSize = 'small' | 'medium' | 'large';

export type QattaAvatarProps = {
    size?: AvatarSize;
    svgXml?: string;
    iconName?: string;
    text?: string;
    imageName?: string;
    backgroundColor: string;
    stroke?: string;
    fill?: string;
};

/**
 * Unified avatar props generator - flexible API for both person and qatta avatars
 * 
 * @example Person avatar
 * getAvatarProps({ type: 'person', name: 'John Doe', profilePicture: 'base64...' })
 * 
 * @example Qatta icon avatar
 * getAvatarProps({ type: 'qatta', iconId: 'food', qattaIcons, qattaType: 'individual' })
 */
export const getAvatarProps = (
    config:
        | { type: 'person'; name: string; profilePicture?: string; size?: AvatarSize }
        | { type: 'qatta'; iconId?: string; qattaIcons: any; qattaType?: 'individual' | 'groups'; size?: AvatarSize }
): QattaAvatarProps => {
    if (config.type === 'person') {
        return getPersonAvatarProps(config.name, config.profilePicture, config.size);
    }
    return getQattaIconAvatarProps(
        config.iconId,
        config.qattaIcons,
        config.qattaType || 'individual',
        config.size
    );
};

/**
 * Utility function to generate avatar props for Qatta/Expense icons (SVG from qattaIcons)
 * Use this inside renderItem callbacks or where hooks can't be used
 * 
 * @param iconId - The expense/group icon ID
 * @param qattaIcons - The qattaIcons object from useQattaIcons hook
 * @param type - 'individual' for single qattas, 'groups' for group qattas
 * @param size - Avatar size (default: 'small')
 */
export const getQattaIconAvatarProps = (
    iconId: string | undefined,
    qattaIcons: any,
    type: 'individual' | 'groups' = 'individual',
    size: AvatarSize = 'small'
): QattaAvatarProps => {
    const fallbackIconId = type === 'groups' ? 'people' : 'receiptItem';
    const iconSvg = iconId
        ? qattaIcons?.[type]?.[iconId] || ''
        : qattaIcons?.[type]?.[fallbackIconId] || '';
    const iconBgColor = Util.Functions.GetNameBgColor(iconId || fallbackIconId);

    return {
        size,
        svgXml: iconSvg || undefined,
        iconName: !iconSvg ? (iconId || fallbackIconId) : undefined,
        backgroundColor: iconBgColor,
        stroke: 'white',
    };
};

/**
 * Utility function to generate avatar props for Person/User avatars
 * Use this for participants, sender info, contacts, etc.
 * 
 * @param name - Person's display name
 * @param profilePicture - Optional base64 or URL profile picture
 * @param size - Avatar size (default: 'small')
 */
export const getPersonAvatarProps = (
    name: string,
    profilePicture?: string,
    size: AvatarSize = 'small'
): QattaAvatarProps => ({
    size,
    text: name,
    iconName: profilePicture ? undefined : 'user',
    imageName: profilePicture
        ? Util.Functions.GetProfileImageURI(profilePicture)
        : undefined,
    backgroundColor: Util.Functions.GetNameBgColor(name),
});

/**
 * Hook version for Qatta icon avatars
 * Use this at component level when you have a stable iconId
 */
export const useQattaIconAvatar = (
    iconId: string | undefined,
    qattaIcons: any,
    type: 'individual' | 'groups' = 'individual',
    size: AvatarSize = 'small'
): QattaAvatarProps => {
    return useMemo(() =>
        getQattaIconAvatarProps(iconId, qattaIcons, type, size),
        [iconId, qattaIcons, type, size]
    );
};

/**
 * Hook version for Person avatars
 * Use this at component level when you have stable person data
 */
export const usePersonAvatar = (
    name: string,
    profilePicture?: string,
    size: AvatarSize = 'small'
): QattaAvatarProps => {
    return useMemo(() =>
        getPersonAvatarProps(name, profilePicture, size),
        [name, profilePicture, size]
    );
};
