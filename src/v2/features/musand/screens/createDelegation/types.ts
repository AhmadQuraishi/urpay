import React from 'react';

export type DelegationEmployee = {
  id: string;
  laborName: string;
  payrollAmt: number;
  occupationNameEn?: string;
  image?: string;
  urpayUserFlag?: boolean;
  mobile?: string;
  [key: string]: any;
};

export type DelegationContact = {
  fullName: string;
  mobile: string;
  img?: string;
  [key: string]: any;
};

export type DelegationDuration = {
  startMonthIso: string;
  endMonthIso: string;
  note: string;
};

export type ContactItem = {
  mobile: string;
  fullName: string;
  img?: string;
  isURPay?: boolean;
  [key: string]: any;
};

export type DelegationPOIDetail = {
  poiNumber: string;
  poiType: string;
};

export type DelegationWritePayload = {
  delegatedMobileNumber: string;
  delegatedLaborersPOIDetails: DelegationPOIDetail[];
  description?: string;
  startMonth: string;
  endMonth: string;
};

export type CreateDelegationSharedState = {
  selectedEmployees: DelegationEmployee[];
  setSelectedEmployees: React.Dispatch<React.SetStateAction<DelegationEmployee[]>>;
  selectedContact: DelegationContact | null;
  setSelectedContact: React.Dispatch<React.SetStateAction<DelegationContact | null>>;
  duration: DelegationDuration | null;
  setDuration: React.Dispatch<React.SetStateAction<DelegationDuration | null>>;
  referenceNumber?: string;
  setReferenceNumber: React.Dispatch<React.SetStateAction<string | undefined>>;
};
