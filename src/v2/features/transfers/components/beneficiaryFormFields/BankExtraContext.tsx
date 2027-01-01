import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface BankExtraContextValue {
  /** Extra data related to searchable / bank fields, keyed by fieldName. */
  extraDataByField: Record<string, any | undefined>;
  /** Save or clear extra data for a specific field (e.g. IFSC response, dropdown option object). */
  setExtraDataForField: (fieldName: string, data: any | undefined) => void;
}

const BankExtraContext = createContext<BankExtraContextValue | undefined>(
  undefined
);

export const BankExtraProvider: React.FC<{children: ReactNode}> = ({
  children,
}) => {
  const [extraDataByField, setExtraDataByField] = useState<
    Record<string, any | undefined>
  >({});

  const setExtraDataForField = useCallback(
    (fieldName: string, data: any | undefined) => {
      setExtraDataByField((prev) => ({
        ...prev,
        [fieldName]: data,
      }));
    },
    []
  );

  return (
    <BankExtraContext.Provider
      value={{
        extraDataByField,
        setExtraDataForField,
      }}>
      {children}
    </BankExtraContext.Provider>
  );
};

export const useBankExtraContext = (): BankExtraContextValue => {
  const ctx = useContext(BankExtraContext);
  if (!ctx) {
    throw new Error('useBankExtraContext must be used within BankExtraProvider');
  }
  return ctx;
};

