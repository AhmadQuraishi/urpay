import React, {useMemo} from 'react';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import View from 'src/v2/components/atoms/view';
import InputField from 'src/v2/components/atoms/inputField';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';

const PurposeScreen: React.FC = () => {
  const style = useStyle(styles);

  const {
    note,
    onChangeNote,
    validateNote,
    noteError,
    radioGroupProps,
    footerProps,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopLocal.Purpose.Title'},
      subTitleLabel: {key: 'neopLocal.Purpose.Descripiton'},
      // 'BOTH' shows back arrow + close (X) button.
      // Back arrow: calls navigation.goBack() → returns to Amount screen (previous in stack).
      // Close (X): calls popToTop → exits entire local transfer flow.
      // No onDismiss needed — the default header behavior handles both correctly.
      closeIndicator: 'BOTH',
    };
  }, []);

  return (
    <ScreenWithRadioGroup
      headerProps={headerProps}
      footerProps={footerProps}
      enableKeyboardAvoidance={true}
      radioGroupProps={radioGroupProps}>
      <View style={style.inputContainer}>
        <InputField
            placeholder={{key: 'neopRemit.PorpTran.Option5'}}
          value={note}
          numberOfLines={4}
          maxLength={150}
          multiline
          focusable
          minHeight={100}
          errorKey={noteError}
          onChangeText={onChangeNote}
          onBlur={validateNote}
        />
        {/* <Card>
          <SwitchGroup
            options={[
              {
                label: {key: 'neopLocal.Toggle'},
                value: 'fees',
                iconColor: 'People',
              },
            ]}
            values={{fees: feesPayer}}
            onValuesChange={handleFeesChange}
            size="medium"
          />
        </Card> */}
      </View>
    </ScreenWithRadioGroup>
  );
};

export default React.memo(PurposeScreen);
