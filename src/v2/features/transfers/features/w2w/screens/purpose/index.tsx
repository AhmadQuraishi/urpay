import React, {useMemo} from 'react';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import View from 'src/v2/components/atoms/view';
import InputField from 'src/v2/components/atoms/inputField';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const PurposeScreen: React.FC = () => {
  const style = useStyle(styles);

  const {note, setNote, radioGroupProps, footerProps} = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopRemit.PorpTran.Title1'},
      subTitleLabel: {key: 'neopRemit.PorpTran.Des1'},
      closeIndicator: 'BOTH'
    };
  }, []);

  return (
    <>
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
            onTextChange={setNote}
          />
        </View>
      </ScreenWithRadioGroup>
    </>
  );
};

export default React.memo(PurposeScreen);
