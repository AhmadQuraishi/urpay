// @flow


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
    body: {}
}

export type APIResponseStructureType = {
    body: Object,
    header: Object,
    http_header: APIResponseHeaderType
}
