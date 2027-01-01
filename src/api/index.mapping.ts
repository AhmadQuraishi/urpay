import type {APIResponseStructureType} from '../util/types';
import type {ErrorResponseT, SuccessResponseT} from './index.types';

type MappingOptions = {withHttpHeaders?: boolean};

interface Mapping {
  apiResponseHandler<T>(
    res: APIResponseStructureType,
    options: MappingOptions
  ): SuccessResponseT<T> | ErrorResponseT;
}

class SharedMapping implements Mapping {
  validate: (req: APIResponseStructureType['header']) => any;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  apiResponseHandler<T>(
    res: APIResponseStructureType,
    {withHttpHeaders}: MappingOptions = {}
  ): SuccessResponseT<T> | ErrorResponseT {
    const validate = this.validate(res.header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
      };
    }

    return {
      withError: false,
      body: res.body as T,
      http_header: withHttpHeaders ? res.http_header : undefined,
    };
  }
}

export default SharedMapping;
