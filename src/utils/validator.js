import Joi from "joi";

export class Validator {

    static IsEmail(email){
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email)
    }

    static isStrongPassword(password){
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])(?!.*\s).{8,}$/;
        return passwordRegex.test(password)
    }

    static isValid(id){
        const uuid7Regex =/ ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])(?!.*\s).{8,}$/;
        return uuid7Regex.test(id)
    }

    static joiValidationErrorToString(error){
        return error.details.map(detail => `invalid ${detail.context.key}: ${detail.message}.\n`).join(',')
    }


}
