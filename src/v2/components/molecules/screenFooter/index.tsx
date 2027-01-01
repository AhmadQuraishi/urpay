import React, {useState, useMemo} from 'react';
import {t} from 'i18next';
import Button from '../../atoms/button';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Title from '../../atoms/title';
import Link from '../../atoms/link';
import {LabelTranslationType} from '../../atoms/text';

// Resolve a translation label to plain text and trim surrounding whitespace so
// leading/trailing spaces in translations don't stack with the style gap.
const resolveTrimmedLabel = (label?: LabelTranslationType): string => {
  if (!label) return '';
  if (typeof label === 'string') return label.trim();
  return (
    label.interpolationMap ? t(label.key, label.interpolationMap) : t(label.key)
  ).trim();
};
import InsufficientBalanceModal from '../../templates/sheets/InsufficientBalanceModal';
import useScreenFooterController from './controller';
import type {IScreenFooterRequired} from './controller';
import CheckView from '../../atoms/checkView';

type Action = {
  iconName?: string;
  label: LabelTranslationType;
  interpolationMap?: Record<string, unknown>;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  amount?: {
    value: number;
    currency?: string;
    textColor?: string;
    kidAction?: () => void;
    onPressAddMoney?: () => void;
    hideAmount?: boolean;
    skipBalanceCheck?: boolean;
  };
};

export interface IScreenFooterProps {
  children?: React.ReactNode;
  bottomChildren?: React.ReactNode;
  primaryButton?: Action;
  secondaryButton?: Action;
  style?: StyleProp<ViewStyle>;
  acceptancelinks?: {
    label?: LabelTranslationType;
    buttonLabel: LabelTranslationType;
    link: string;
    onPress?: () => void;
  }[];
  horizontal?: boolean;
  required?: IScreenFooterRequired;
  inKeyboardAvoidingView?: boolean;
}

const ScreenFooter: React.FC<IScreenFooterProps> = ({
  primaryButton,
  secondaryButton,
  style,
  horizontal,
  acceptancelinks,
  children,
  bottomChildren,
  required,
}) => {
  const viewStyle = useStyle(styles);
  const {modalRef, onPressPrimaryButton, isUserKid} = useScreenFooterController(
    {
      kidAction: primaryButton?.amount?.kidAction,
      required,
    }
  );

  const combinedStyle = React.useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle.container, style]);

  const horizontalStyle = useMemo(
    () => [
      horizontal && viewStyle.horizontalButtonsContainer,
      viewStyle.buttonsContainer,
    ],
    [
      horizontal && viewStyle.horizontalButtonsContainer,
      viewStyle.buttonsContainer,
    ]
  );
  // Initialize acceptanceChecked state
  const [acceptanceChecked, setAcceptanceChecked] = useState<boolean[]>(
    acceptancelinks ? acceptancelinks.map(() => false) : []
  );

  // All checked if every acceptanceChecked is true, or if no acceptancelinks, then true
  const allAccepted = useMemo(() => {
    if (!acceptancelinks || acceptancelinks.length === 0) return true;
    return acceptanceChecked.every(Boolean);
  }, [acceptancelinks, acceptanceChecked]);

  // Compose the disabled state for the primary button
  const primaryButtonDisabled =
    (primaryButton?.disabled ?? false) || !allAccepted;

  return (
    <View style={combinedStyle}>
      {children}
      <View>
        {acceptancelinks?.map((link, idx) => (
          <CheckView
            style={viewStyle.linkContainer}
            key={`${link}#${idx}`}
            checked={acceptanceChecked[idx]}
            onChange={() => {
              setAcceptanceChecked((prev) => {
                const updated = [...prev];
                updated[idx] = !updated[idx];
                return updated;
              });
            }}>
            <View style={viewStyle.linkContent}>
              <Title
                textSize="S"
                label={resolveTrimmedLabel(link.label) || t('Accept.Label').trim()}
              />
              <Link
                textSize="S"
                // If a custom onPress is provided, use that instead of direct URL linking
                link={link.onPress ? undefined : link.link}
                label={resolveTrimmedLabel(link.buttonLabel)}
                onPress={() => {
                  link.onPress?.();
                }}
              />
            </View>
          </CheckView>
        ))}
      </View>
      {bottomChildren}
      {(primaryButton || secondaryButton) && (
        <View style={horizontalStyle}>
          {secondaryButton && (
            <Button
              appearance="button_large"
              type={
                secondaryButton.disabled
                  ? 'secondary_disabled'
                  : 'secondary_default'
              }
              {...secondaryButton}
              style={horizontal && viewStyle.button}
            />
          )}
          {primaryButton && (
            <Button
              appearance="button_large"
              type={
                primaryButtonDisabled ? 'primary_disabled' : 'primary_default'
              }
              style={horizontal && viewStyle.button}
              {...primaryButton}
              amount={
                primaryButton?.amount?.hideAmount
                  ? undefined
                  : primaryButton.amount
              }
              onPress={() => onPressPrimaryButton(primaryButton)}
              disabled={primaryButtonDisabled}
            />
          )}
        </View>
      )}
      <InsufficientBalanceModal
        ref={modalRef}
        onPressAddMoney={primaryButton?.amount?.onPressAddMoney}
        isKid={isUserKid}
      />
    </View>
  );
};

export default React.memo(ScreenFooter);
