import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {
  InternationalRechargeContextType,
  InternationalCountryType,
  InternationalProviderType,
  InternationalProductType,
  InternationalContactType,
  InternationalExecuteDataType,
} from './types';

const InternationalRechargeContext =
  createContext<InternationalRechargeContextType | null>(null);

interface ProviderProps {
  children: React.ReactNode;
}

export const InternationalRechargeContextProvider: React.FC<ProviderProps> =
  React.memo(({children}) => {
    const [country, setCountry] = useState<InternationalCountryType | null>(
      null,
    );
    const [mobileNumber, setMobileNumber] = useState<string | null>(null);
    const [provider, setProvider] = useState<InternationalProviderType | null>(
      null,
    );
    const [product, setProduct] = useState<InternationalProductType | null>(
      null,
    );
    const [products, setProducts] = useState<InternationalProductType[]>([]);
    const [contact, setContact] = useState<InternationalContactType | null>(
      null,
    );
    const [executeData, setExecuteData] =
      useState<InternationalExecuteDataType | null>(null);
    const [isReorder, setIsReorder] = useState<boolean>(false);

    const resetFlow = useCallback(() => {
      setCountry(null);
      setMobileNumber(null);
      setProvider(null);
      setProduct(null);
      setProducts([]);
      setContact(null);
      setExecuteData(null);
      setIsReorder(false);
    }, []);

    const contextValue = useMemo<InternationalRechargeContextType>(
      () => ({
        country,
        mobileNumber,
        provider,
        product,
        products,
        contact,
        executeData,
        isReorder,
        setCountry,
        setMobileNumber,
        setProvider,
        setProduct,
        setProducts,
        setContact,
        setExecuteData,
        setIsReorder,
        resetFlow,
      }),
      [
        country,
        mobileNumber,
        provider,
        product,
        products,
        contact,
        executeData,
        isReorder,
        resetFlow,
      ],
    );

    return (
      <InternationalRechargeContext.Provider value={contextValue}>
        {children}
      </InternationalRechargeContext.Provider>
    );
  });

export const useInternationalRechargeContext =
  (): InternationalRechargeContextType => {
    const context = useContext(InternationalRechargeContext);
    if (!context) {
      throw new Error(
        'useInternationalRechargeContext must be used within an InternationalRechargeContextProvider',
      );
    }
    return context;
  };

export default InternationalRechargeContext;

