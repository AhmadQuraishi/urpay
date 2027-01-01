import {useNavigation} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useMoneyRequestContext} from '../../context';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {FIELD_TYPES} from 'src/v2/components/organisms/formBuilder/constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const {requestNote, setRequestNote, isEditing} = useMoneyRequestContext();

  const formConfig: FormConfig = useMemo(
    () => ({
      sections: [
        {
          fields: [
            {
              name: 'notes',
              type: FIELD_TYPES.TEXTAREA,
              label: {key: 'neopMoneyReq.NewReq.Section2'},
              placeholder: {key: 'neopMoneyReq.NewReq.Placeholder'},
              numberOfLines: 4,
            },
          ],
        },
      ],
    }),
    []
  );

  const initialValues = useMemo(
    () => ({
      notes: requestNote || '',
    }),
    [requestNote]
  );

  const handleSubmit = useCallback(
    (values: {notes: string}) => {
      setRequestNote(values.notes || '');

      // If editing, go back to confirmation
      if (isEditing) {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION);
      } else {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION);
      }
    },
    [navigation, setRequestNote, isEditing]
  );

  return {
    formConfig,
    handleSubmit,
    initialValues,
  };
};

export default useController;
