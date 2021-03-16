import {en} from '../i18next/en';
import type {APIResponseType} from './_types';
import i18n from '../i18next/i18n';
import {DBErrors, EngineErrors, ErrorMappingErrors, FrameworkErrors} from './_errorCodesList';

class _APIErrorCodes {
    CODES = {
        ...FrameworkErrors,
        ...ErrorMappingErrors,
        ...EngineErrors,
        ...DBErrors,
    };

    constructor() {

    }

    initializeLanguage() {
        this.CODES = {
            ...FrameworkErrors,
            ...ErrorMappingErrors,
            ...EngineErrors,
            ...DBErrors,
        };
    }


    /**
     * function taking error code and the cached error and return the mapped message
     * @param error
     * @param e
     * @returns {string|*}
     */
    getErrorMessage = (error: string, e) => {
        if (error in en.errorCodes) {
            return `${error} - ${i18n.t(`errorCodes.${error}`)}`;
        } else {
            console.log(e);
            return (i18n.t(`errorCodes.somethingWrong`));
        }
    };

    /**
     * check if the response start with 'I' which means it's a success response or not.
     * it will return null incase of success and return the status code in case of failed
     * @param code
     * @param description
     * @returns {null|*}
     */
    validateResponse(response) {
        console.log('RESP: ', response);
        if (!response) {
            return '00';
        }
        const {code, description} = response.status;
        if (code.substring(0, 1) !== 'I') {
            return code;
        } else {
            return null;
        }

    };

    /**
     * used to handle the catch errors from the API.
     * all the responses not have 200 code will use this function.
     * @param e
     * @returns {{withError: boolean, errorCode: *}}
     */
    getErrorCodeFromCatch(e): APIResponseType {
        if (e && e.response && e.response.data && e.response.data.header) {
            console.log('======== Error Response =======\n', e.response.data, '\n');
            return ({
                withError: true,
                errorCode: e.response.data?.header?.status?.code,
            });
        } else {
            return e;
        }

    }
}

export default _APIErrorCodes;



