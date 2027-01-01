import {useCallback, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {PublicRoutes} from 'src/v2/routes/RoutesList';

export const useController = () => {
  const navigation = useNavigation();
  const {params} = useRoute();
  const [isLoading, setIsLoading] = useState(false);

  const {rules} = (params as any) || {};

  const onSubmit = useCallback(() => {
    setIsLoading(true);
    try {
      navigation.navigate(
        PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT as never
      );
    } finally {
      setIsLoading(false);
    }
  }, [navigation]);

  return {
    onSubmit,
    isLoading,
    rules,
  };
};
