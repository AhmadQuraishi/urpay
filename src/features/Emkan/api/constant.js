//@flow

class FunctionURL {
  static CANCEL_EMKAN_APPLICATION_URL: string =
    'v1/consumers/emkan-application';
  static CONFIRM_EMKAN_APPLICATION_URL: string =
    'v1/consumers/emkan-application/confirm';
  static CREATE_EMKAN_CUSTOMER_URL: string =
    'v1/consumers/emkan-customer/create';
  static GENERATE_EMKAN_OTP_URL: string = 'v1/consumers/emkan-otp/generate';
  static SET_EMKAN_DECLARATION_URL: string = 'v1/consumers/emkan-declaration';
  static SUBMIT_EMKAN_APPLICATION_URL: string =
    'v1/consumers/emkan-application';
  static UPLOAD_EMKAN_DOCUMENT_URL: string =
    'v1/consumers/upload/emkan-document';
}

export default FunctionURL;
