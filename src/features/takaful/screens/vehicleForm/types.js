//@flow

import * as React from 'react';

export type TTabs = Array<{text: string, icon?: string, iconSize?: number}>;

type TDimensions = {
  width: number,
  height: number,
};

type TModalItem = {
  title: string,
  image: string,
  dimensions: TDimensions,
};

export type TModalData = {
  [key: string]: TModalItem,
};

export type TCardModalProps = {
  activeTab: number,
  modalRef: any,
  onBottomPress: () => void,
};

export type TFormValuesCustom = {
  customsCardNumber: string,
  productionYear: string,
  startDate: string,
  usageType: string,
  haveTrailer: number,
  trailerValue: string,
};

export type TFromValuesRegistration = {
  sequenceNumber: string,
  startDate: string,
  expectedVehicleValue: string,
  haveTrailer: number,
  trailerValue: string,
  ownerID: string,
  transferOwnership: number,
};

export type TForm = {
  formRef?: any,
  onSubmit: (
    values: TFormValuesCustom & TFromValuesRegistration
  ) => Promise<void>,
  children: React.Node,
};

export type TPYears = Array<{label: string, value: string}>;
