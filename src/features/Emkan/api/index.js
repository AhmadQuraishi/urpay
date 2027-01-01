// @flow
import getEmkanRequiredDocuments from 'src/features/Emkan/api/query/getEmkanRequiredDocuments';
import GetDeclaration from 'src/features/Emkan/api/query/getDeclaration';
import GetLookups from 'src/features/Emkan/api/query/getLookups';
import SetDeclaration from 'src/features/Emkan/api/mutation/setDeclaration';
import SubmitApplication from 'src/features/Emkan/api/mutation/submitApplication';
import GenerateOTP from 'src/features/Emkan/api/mutation/generateOTP';
import CreateCustomer from 'src/features/Emkan/api/mutation/createCustomer';
import UploadEmkanDocument from 'src/features/Emkan/api/mutation/uploadEmkanDocument';
import {ConfirmEmkanApplication} from 'src/features/Emkan/api/mutation/confirmEmkanApplication';
import CancelEmkanApplication from 'src/features/Emkan/api/mutation/cancelEmkanApplication';
import GetEmkanEligibility from 'src/features/Emkan/api/query/getEmkanEligibility';
import GetApplications from 'src/features/Emkan/api/query/getApplications';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import {CallAPITypes} from 'src/types';
import type {EmkanAPICallClass, EmkanAPICallClassKeys} from './APIType';

class EmkanAPI {
  //ToDo make sure this params have been passed probably from the API class and pass them currently to each service
  CallAPI: CallAPITypes;
  Constants: APIConstantsInterface;
  validationFunction: any;
  EMKAN_API_Calls: Record<EmkanAPICallClassKeys, EmkanAPICallClass>;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface,
  ): any {
    this.CallAPI = callAPI;
    this.Constants = Constants;
    this.validationFunction = validationFunction;

    this.EMKAN_API_Calls = {
      GetApplications: new GetApplications(...this.API_PARAMS),
      GetEmkanRequiredDocuments: new getEmkanRequiredDocuments(
        ...this.API_PARAMS,
      ),
      GetEmkanEligibility: new GetEmkanEligibility(...this.API_PARAMS),
      GetDeclaration: new GetDeclaration(...this.API_PARAMS),
      GetLookups: new GetLookups(...this.API_PARAMS),
      SetDeclaration: new SetDeclaration(...this.API_PARAMS),
      SubmitApplication: new SubmitApplication(...this.API_PARAMS),
      GenerateOTP: new GenerateOTP(...this.API_PARAMS),
      CreateCustomer: new CreateCustomer(...this.API_PARAMS),
      UploadEmkanDocument: new UploadEmkanDocument(...this.API_PARAMS),
      ConfirmEmkanApplication: new ConfirmEmkanApplication(...this.API_PARAMS),
      CancelEmkanApplication: new CancelEmkanApplication(...this.API_PARAMS),
    };
  }

  get API_PARAMS(): [any, CallAPITypes, APIConstantsInterface] {
    return [this.validationFunction, this.CallAPI, this.Constants];
  }
}
export default EmkanAPI;
