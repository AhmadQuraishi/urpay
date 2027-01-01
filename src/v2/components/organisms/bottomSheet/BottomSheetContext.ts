import {createContext, useContext} from 'react';

export const BottomSheetContext = createContext<boolean>(false);

export const useIsInsideBottomSheet = () => useContext(BottomSheetContext);
