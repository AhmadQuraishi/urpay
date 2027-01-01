import React from 'react';

const useBankImageFromCode = () => {
  return React.useCallback((code) => {
    switch (code) {
      case 'NCBKSAJE':
        return 'banksAlahli';
      case 'ALBISARI':
        return 'banksAlbilad';
      case 'BSFRSARI':
        return 'banksAlfaranci';
      case 'INMASARI':
        return 'banksAlinma';
      case 'BJAZSAJE':
        return 'banksAljazirah';
      case 'RJHISARI':
        return 'banksAlrajhi';
      case 'ARNBSARI':
        return 'banksANB';
      case 'RIBLSARI':
        return 'banksRiyadBank';
      case 'SABBSARI':
        return 'banksSAB';
      case 'SIBCSARI':
        return 'banksSaib';
      default:
        return 'cross';
    }
  }, []);
};
export default useBankImageFromCode;
