//@flow

export type UploadEmkanDocumentReqType = {
  applicationId: string,
  docId: string,
  document: string,
  fileExtension: 'JPEG' | 'PDF' | 'PNG',
  fileName: string,
};
export type UploadEmkanDocumentResType = {};
