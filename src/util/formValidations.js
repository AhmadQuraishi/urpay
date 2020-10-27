// @flow
import * as Yup from 'yup';


class FormValidations {

    login = Yup.object().shape({
        mobile: Yup.string().required('Please enter'),
        password: Yup.string().required('Please enter')
    })

}

module.exports = new FormValidations();
