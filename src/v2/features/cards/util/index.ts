import {Constants} from './constants';
import {Functions} from './functions';

class Utils {
  Functions: Functions;
  Constants: Constants;

  constructor() {
    this.Functions = new Functions();
    this.Constants = new Constants();
  }

  initializeLang() {
    this.Functions = new Functions();
    this.Constants = new Constants();
  }
}

export const CardUtils = new Utils();
