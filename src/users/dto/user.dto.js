import Joi from 'joi'

export class userValidator{

    static validateNewUser(data){

  const userCreateSchema = Joi.object({

    first_name: Joi.string()
    .alphanum()
    .trim()
    .min(3)
    .max(30)
    .required(),

    last_name: Joi.string()
    .alphanum()
    .trim()
    .min(3)
    .max(30)
    .required(),

    date_of_birth: Joi.date()
    .max('2009-01-01')
    .required(),

    username: Joi.string()
    .alphanum()
    .trim()
    .lowercase()
    .required(),

    gender:Joi.string()
    .valid('male', 'female')
    .lowercase()
    .required(),

    role: Joi.string()
    .valid('user','admin')
    .default('user'),

    status: Joi.string()
    .valid('active','inactive', 'suspended')
    .lowercase()
    .default('active'),

    marital_status: Joi.string()
    .valid('married', 'divorced', 'single')
    .lowercase()
    .required(),

    password: Joi.string()
    .min(8)
    .max(100)
    .required(),

    contacts:Joi.array()
              .items(
                 Joi.object({
                    phone_number: Joi.string().pattern(/^[0-9]{10,15}$/).required(),
                    email: Joi.string().email().required(),
                    address:Joi.object({
                        street: Joi.string().required(),
                        city: Joi.string().required(),
                        state:Joi.string().required(),
                        zip_code: Joi.string(),
                        country: Joi.string().valid('USA','CANADA', 'UK', 'AUSTRALIA', 'NIGERIA')
                        .required()


                    }).required()
                 }).required()
              ).min(1).required(),
              created_at: Joi.date().iso().default(()=> new Date()),
              updated_at: Joi.date().iso().default(()=> new Date())

})

  return userCreateSchema.validate(data)
    }

    static validateUpdateUser(data){

    const userUpdateSchema = Joi.object({
        first_name: Joi.string()
        .alphanum()
        .trim()
        .min(3)
        .max(30),

        last_name: Joi.string()
        .alphanum()
        .trim()
        .min(3)
        .max(30),
        date_of_birth: Joi.date()
        .max('2008-08-01'),

        marital_status: Joi.string()
        .valid('single','divorced', 'married')
        .lowercase(),

        password: Joi.string()
        .min(8)
        .max(100)
    })

    return userUpdateSchema.validate(data)



}

}

