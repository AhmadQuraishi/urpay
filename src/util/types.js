// @flow

import Constants from './constants';

export interface FunctionsInterface {
    FontSize(size: number): number,

    HexToRgb(hex: string): string | null,

    MoneyFormat(amount: number, decimalCount: number, decimal: string, thousands: string): string | false,

    GetIDType(ID: string): IDTypeTyps,

    BioAuthentication(options: any): Promise<{ username: string, password: string } | null>,

    GetValue(value?: string): string,

    IsDeviceSupportBio(): Promise<boolean>,

    EnabledBio(username: string, password: string): Promise<any>,

    ResetBio(): Promise<any>,

    Logging(text: string, type: 'log' | 'info' | 'error'): void,

    HashPassword(password: string): Promise<string>,

    GetHijriYearFromGregorian(gregorianDate: number | string): number,

    GetMothsList(): Array<{ label: string, value: number }>,

    GetYearsList(type: 'gregorian' | 'hijri', length: number): Array<{ label: string, value: number }>,

    Alert(header: string, message: string, id: string | number, successButtText: string, failureButtText: string, action: (id, isSuccess) => void): void
}

export type WalletTypes = 'C' | 'M';

export type APIHeaderType = {
    deviceToken?: string,
    lang?: "EN" | "AR",
    devPlatform?: "Android" | "IOS",
    appVersion: number | string,
    lat?: any,
    long?: any,
    jwt?: string,
    otpToken?: string,
}

export type IDTypeTyps = Constants.IQAMA_ID_TYPE | Constants.NATIONAL_ID_TYPE;

export type APIResponseHeaderType = {
    sessionId?: string,
    securityToken?: string,
    deviceToken?: string,
    forceUpdate?: boolean,
    otpToken?: string
}

export type APIResponseType = {
    withError: boolean,
    errorCode?: string,
    body: null | {}
}

export type APIResponseStructureType = {
    body: Object,
    header: Object,
    http_header: APIResponseHeaderType
}
