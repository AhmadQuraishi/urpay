// @flow
import Constants from './constants';
import Functions from './functions';
import SharedProcess from './sharedProcess';
import FormValidations from "./formsValidations";
import type {FunctionsInterface} from "./types";


const Func: FunctionsInterface = new Functions();

class Ut{
    Constants= Constants;
    Functions= Func;
    SharedProcess= SharedProcess;
    FormValidations= FormValidations
}

export const Util = new Ut();



