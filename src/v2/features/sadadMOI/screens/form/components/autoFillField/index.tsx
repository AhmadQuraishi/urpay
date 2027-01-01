import React from 'react';
import {memo} from 'react';
import {useSelector} from 'react-redux';
import {Field, useFormikContext} from 'formik';

import SwitchButton from 'src/v2/components/atoms/switchButton';
import {MOIFormValuesT} from 'src/v2/features/sadadMOI/util/types';

import {PageSpace} from 'src/components';
import {getUserPoiNumber} from 'src/redux/redux.selectors';

type Props = {
  fieldId: string;
  loading?: boolean;
};

const AutoFillField: React.FC<Props> = (props) => {
  const {fieldId, loading} = props;

  const {setFieldValue, values} = useFormikContext<MOIFormValuesT>();
  const userPOINumber = useSelector(getUserPoiNumber);

  if (loading || !fieldId) {
    return null;
  }

  const isOn =
    values?.autoFillToggle === 'true' && userPOINumber === values[fieldId];

  return (
    <>
      <PageSpace size={8} />
      <Field
        label={{key: 'neoC&P.GVSer.Toggle1'}}
        name={'autoFillToggle'}
        component={SwitchButton}
        value={isOn}
        onValueChange={() => {
          setFieldValue('autoFillToggle', isOn ? 'false' : 'true');
          setFieldValue(fieldId, isOn ? '' : userPOINumber);
        }}
      />
      <PageSpace size={16} />
    </>
  );
};

export default memo(AutoFillField);
