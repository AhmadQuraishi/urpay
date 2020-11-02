// @flow
import * as Yup from 'yup';


class FormsValidations {

    login = Yup.object().shape({
        mobile: Yup.string().required('Please enter'),
        id: Yup.string().required('Please enter')
    });

    registration = Yup.object().shape({
        id: Yup.string().required('Please enter'),
        mobile: Yup.string().required('Please enter')
    })

}

module.exports = new FormsValidations();
