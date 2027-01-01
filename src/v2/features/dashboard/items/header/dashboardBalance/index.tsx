import * as React from 'react';
import {I18nManager, Pressable, View} from 'react-native';
import styles from './style';
import Icons from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import {BottomSheet} from 'src/features/sadad/components'; // should be updated with v2
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {t} from 'i18next';
import Button from 'src/v2/components/atoms/button';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {Util} from 'src/util';
import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';

const ProfileBalance = () => { // TODO ::  This component should be fixed moving the style outside...
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {
    showBalance,
    modalRef,
    availableBalance,
    onPressTopup,
    toggleBalanceVisibility,
    navToVCash,
  } = useController();

  const openModalAtTop = React.useCallback(() => {
    modalRef?.current?.open('top');
  }, [modalRef]);

  const renderBalanceText = () => {
    return !showBalance ? (
      <Text
        label="******"
        textSize="XXL"
        color={AppStylesV2.content_inverted}
      />
    ) : (
      <>
        <AmountLabel
          currency={t('general.sar')}
          amount={availableBalance > 0 ? availableBalance : 0}
          amountSize="XXXL"
          currencySize="XXXL"
          decimalSize="XL"
          textColor={AppStylesV2.content_inverted}
        />
        {availableBalance < 0 && (
          <View style={style.pendingBalance}>
            <Text
              textSize="M"
              label={{key: 'TransactionL.Urdash.Hint2'}}
              color={AppStylesV2.secondary_yellow}
            />
            <AmountLabel
              currency={t('general.sar')}
              amount={-availableBalance}
              amountSize="L"
              currencySize="L"
              decimalSize="L"
              textColor={AppStylesV2.secondary_yellow}
            />
            <Pressable hitSlop={15} onPress={openModalAtTop}>
              <Icons
                name={'Info'}
                width={16}
                height={16}
                fill={AppStylesV2.secondary_yellow}
                style={{marginLeft: 2}}
              />
            </Pressable>
          </View>
        )}
      </>
    );
  };

  
  return (
    <>
      <View style={style.container}>
        <View style={style.balanceComponent}>
        <Text
          textSize="XS"
          label={{key: 'Home.Label1'}}
          color={AppStylesV2.content_inverted}
        />
          <Button
            appearance="button_small"
            type="icon_button"
            iconName={showBalance ? 'EyeOpenIcon' : 'dashboard#EyeIcon'}
            onPress={toggleBalanceVisibility}
          />
        </View>

        <View style={style.balanceShowingContainer}>{renderBalanceText()}</View>
        <EntitlementWrapper pageKey={Util.Constants.ITEM_ENTITLEMENTS.V_CASH}>
          <CheckValidation>
            <Button
              type="icon_button"
              appearance="button_small"
              label={{key: 'GoTovCash.Button'}}
              iconName={I18nManager.isRTL ? 'ArrowLeft2' : 'ArrowRight2'}
              iconPosition="END"
              iconSize={12}
              style={style.vCashButton}
              onPress={navToVCash}
            />
          </CheckValidation>
        </EntitlementWrapper>
      </View>
      <BottomSheet // TODO : must be updated with the new Bottom Sheet
        modalRef={modalRef}
        title={t('TransactionL.Urdash.Title1')}
        description={t('TransactionL.Urdash.Description1', {
          value: Math.abs(availableBalance),
        })}
        icon={{name: 'MoneyIn'}}
        buttonTop={{
          label: t('NoThanks.Button'),
          action: () => modalRef?.current?.close(),
        }}
        buttonBottom={{
          label: t('TopUp.Button'),
          action: onPressTopup,
        }}
      />
    </>
  );
};

export default React.memo(ProfileBalance);
