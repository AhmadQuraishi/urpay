//@flow

export type GetDocumentsReqType = {
  applicationId: string,
};
export type GetDocumentsResType = {
  documents: {
    docId: string,
    docCode: string,
    docDescription: string,
    uploaded: boolean,
  }[],
};
