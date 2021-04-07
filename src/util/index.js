// @flow
import {Constants} from './constants';
import Functions from './functions';
import SharedProcess from './sharedProcess';
import FormValidations from './formsValidations';
import type {FunctionsInterface} from './types';


const Func: FunctionsInterface = new Functions();

class Ut {
    /**
     * This function will be called after language initialization
     */
    initializeLang() {
        this.FormValidations = new FormValidations();
        this.Constants = new Constants();
    }

    Constants = new Constants();
    Functions = Func;
    SharedProcess = SharedProcess;
    FormValidations = new FormValidations();
}

export const Util = new Ut();



