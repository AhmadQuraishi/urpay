import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Avatar from 'src/v2/components/atoms/avatar';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import { useController } from './controller';
import styles from './styles';
import CloseGroupSheet from './components/CloseGroupSheet';
import LeaveGroupSheet from './components/LeaveGroupSheet';
import UnpaidBalanceSheet from './components/UnpaidBalanceSheet';
import RemoveMemberSheet from './components/RemoveMemberSheet';
import InputField from 'src/v2/components/atoms/inputField';
import { useMemo } from 'react';
import { getMemberDisplayName } from '../../utils/transformers';
import { getAvatarProps } from '../../hooks/useQattaAvatar';
import mem from 'src/components/IconsV2/mem';

const EditGroup = () => {
    const style = useStyle(styles);
    const {
        loading,
        groupName,
        setGroupName,
        groupIcon,
        handleIconSelect,
        members,
        isGroupOwner,
        isIconSelectionVisible,
        setIsIconSelectionVisible,
        handleUpdateGroup,
        handleRemoveMember,
        handleCloseGroupPress,
        handleLeaveGroupPress,
        confirmCloseGroup,
        confirmLeaveGroup,
        canBeClosedImmediately,
        sheets,
        qattaIcons,
        onPayUnpaid,
        confirmRemoveMember,
        handleAddMember,
        isSaveDisabled
    } = useController();

    const selectedIconSvg = qattaIcons?.[groupIcon];
    const admin = members.find(m => m.isGroupOwner);
    const otherMembers = members.filter(m => !m.isGroupOwner);

    const footerProps = useMemo(() => {
        if (isGroupOwner) {
            return {
                primaryButton: {
                    label: { key: 'CloseGroup.Button' },
                    type: 'negative_state',
                    onPress: handleCloseGroupPress,
                }
            };
        } else {
            return {
                primaryButton: {
                    label: { key: 'ExitGroup.Button' },
                    type: 'negative_state',
                    onPress: handleLeaveGroupPress,
                }
            };
        }
    }, [isGroupOwner, handleCloseGroupPress, handleLeaveGroupPress]);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'QattaN.EditGroup.Header' },
                closeIndicator: 'POP'
            }}
            footerProps={footerProps}
        >
            <View skeleton={loading && !groupName}>
                {/* Group Icon */}
                <TouchableOpacity
                    style={style.iconContainer}
                    onPress={() => setIsIconSelectionVisible(!isIconSelectionVisible)}
                    disabled={!isGroupOwner}
                >
                    <Avatar
                        svgXml={selectedIconSvg}
                        size="large"
                        backgroundColor={style.avatar.backgroundColor}
                        stroke={style.avatar.stroke}
                    />
                    {isGroupOwner && (
                        <View style={style.editIcon}>
                            <Icon name="Edit" width={16} height={16} fill={style.editIconFill.fill} />
                        </View>
                    )}
                </TouchableOpacity>

                {/* Group Name Input */}
                {isGroupOwner ? (
                    <InputField
                        placeholder={{ key: 'QattaN.GroupDet.Label' }}
                        value={groupName}
                        onTextChange={setGroupName}
                        style={{ marginBottom: 16 }}
                        skeleton={loading && !groupName}
                        maxLength={25}
                        endElement={
                            <Button
                                label={{ key: 'General.Save' }}
                                onPress={handleUpdateGroup}
                                disabled={loading || isSaveDisabled}
                                appearance={'input_field_button' as any}
                            />
                        }
                    />
                ) : (
                    <View style={{ marginBottom: 8 }}>
                        <Text
                            label={groupName}
                            textSize="L"
                            weight="bold"
                            align="center"
                        />
                    </View>
                )}

                {/* Admin */}
                {admin && (
                    <View>
                        <Text label={{ key: 'neopQatta.Edit.Section1' }} weight="bold" style={style.sectionTitle} />
                        <CellView
                            id={admin.memberId}
                            title={getMemberDisplayName(admin.fullName, admin.isMe)}
                            subtitle={admin.mobile}
                            avatar={{
                                ...getAvatarProps({
                                    type: 'person',
                                    name: admin.fullName,
                                }),
                                badgeIconName: admin.isURPay ? 'UrpayBadge' : undefined,
                                badgeSize: 'small' as const,
                            }}
                            noBorderRadius
                            cellViewStyle={{ backgroundColor: 'transparent' }}
                            contentStyle={{ paddingHorizontal: 0 }}
                        />
                    </View>
                )}

                {/* Members Section */}
                <SectionHeader
                    header={{ label: { key: 'neopQatta.Edit.Section2' } }}
                    skeleton={loading && !groupName}
                    tailIcon={isGroupOwner ? {
                        name: 'userAdd',
                        onPress: handleAddMember,
                        type: 'text_action'
                    } : undefined}
                />

                {otherMembers.length > 0 && (
                    <View>
                        {otherMembers.map((member) => (
                            <CellView
                                key={member.memberId}
                                id={member.memberId}
                                title={getMemberDisplayName(member.fullName, member.isMe,member.mobile)}
                                subtitle={member.mobile}
                                avatar={{
                                    ...getAvatarProps({
                                        type: 'person',
                                        name: member.fullName,
                                    }),
                                    badgeIconName: member.isURPay ? 'UrpayBadge' : undefined,
                                    badgeSize: 'small' as const,
                                }}
                                contentStyle={{ paddingHorizontal: 0 }}
                                cellViewStyle={{ backgroundColor: 'transparent' }}
                                button={isGroupOwner ? {
                                    id: member.memberId,
                                    label: { key: 'Remove.Button' },
                                    onPress: (id) => handleRemoveMember(id),
                                    type: 'text_action',
                                    appearance: 'button_small',
                                } : undefined}
                            />
                        ))}
                    </View>
                )}
            </View>

            {/* Icon Selection Overlay */}
            {isIconSelectionVisible && isGroupOwner && (
                <View style={style.iconOverlay}>
                    <TouchableOpacity
                        style={style.overlayBackdrop}
                        onPress={() => setIsIconSelectionVisible(false)}
                        activeOpacity={1}
                    />
                    <View style={style.iconSelectionContainer}>
                        <Text
                            label={{ key: 'neopQatta.GrIcon.Section' }}
                            textSize="M"
                            color={style.iconGridTitleColor.color}
                            style={style.iconGridTitle}
                        />
                        <View style={style.iconGridWrapper}>
                            <View style={style.iconGrid}>
                                {Object.keys(qattaIcons || {}).map((key) => {
                                    const svg = qattaIcons[key];
                                    return (
                                        <TouchableOpacity
                                            key={key}
                                            onPress={() => handleIconSelect(key)}
                                        >
                                            <Avatar
                                                svgXml={svg}
                                                size="medium"
                                                stroke={groupIcon !== key ? style.iconStrokeUnselected.stroke : style.iconStrokeSelected.stroke}
                                                backgroundColor={'transparent'}
                                            />
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    </View>
                </View>
            )}

            {/* Sheets */}
            <CloseGroupSheet
                sheetRef={sheets.closeGroupSheetRef}
                onConfirm={confirmCloseGroup}
                onCancel={() => {}}
                canCloseImmediately={canBeClosedImmediately || false} // Provide fallback
            />
            <LeaveGroupSheet
                sheetRef={sheets.leaveGroupSheetRef}
                onConfirm={confirmLeaveGroup}
                onCancel={()=>{}}
            />
            <UnpaidBalanceSheet
                sheetRef={sheets.unpaidBalanceSheetRef}
                onPay={onPayUnpaid}
                onCancel={() => sheets.unpaidBalanceSheetRef.current?.close()}
            />
            <RemoveMemberSheet
                sheetRef={sheets.removeMemberSheetRef}
                onConfirm={confirmRemoveMember}
                onCancel={() => sheets.removeMemberSheetRef.current?.close()}
            />
        </ScreenWithScroll>
    );
};

export default EditGroup;
