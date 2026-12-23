import { BadRequestException } from "../exceptions/badRequest.exception.js";
import { ConflictException } from "../exceptions/conflictException.js";
import { ServerException } from "../exceptions/serverException.js";
import { Validator } from "../utils/validator.js";
import { userValidator } from "./dto/user.dto.js";
import { Password } from "../security/password.js";
import { UsersRepository } from "./users.repository.js";
import { ContactService } from "../contacts/contact.service.js";
import { NotFoundException } from "../exceptions/notFoundException.js";


export class UserService{

    constructor(Password, userRepository, contactService){
        this.userRepository = userRepository;
        this.Password = Password;
        this.contactService = contactService;
    } 

    async createUser(user){
        const {error} = userValidator.validateNewUser(user)

        if(error){
            throw new BadRequestException(Validator.joiValidationErrorToString(error))
        }

        let existingUserContact = await this.contactService.findByPhone(user.contacts[0].phone_number)
        if(existingUserContact.length > 0){
            throw new ConflictException("phone already exists")
        } 

        existingUserContact = await this.contactService.findByEmail(user.contacts[0].email)
        if(existingUserContact.length > 0){
            throw new ConflictException("Email already exists")
        } 

        console.log(user)

        let contacts = structuredClone(user.contacts)

        delete user.contacts

        user.password = await this.Password.hash(user.password)

        user.status = 'active';
        user.role =" user";


        let createdUser;
        

        try{
            [createdUser] = await this.userRepository.createUser(user)
            
            console.log(createdUser.id)
        }catch(dbError){

            

            // await this.userRepository.deleteUser(createdUser.id)
            

            if(dbError.code === '23505'){
                throw new ConflictException("username already exist")

            }
            
            console.error("Error occurres while creating user:", dbError)
            throw new ServerException("User creation failed")
        }
        console.log("========================",createdUser)

        delete createdUser.password

        contacts = contacts.map(contact => {
            contact.user_id = createdUser.id

            return contact;
        })

        let createdContacts = []

        try {
            createdContacts = await this.contactService.createNewContact(contacts)
        } catch (error) {
            console.error("Error occurred while creating user contact", error)
            await this.userRepository.deleteUser(createdUser.id)

            throw new ServerException("User creation failed: "+ error.message)
            
        }


        return {...createdUser, contacts: createdContacts}
    }


    async deleteUser(id){
        return await this.userRepository.deleteUser(id)
    }

    async findByEmail(email){
        const userContacts = await this.contactService.findByEmail(email)
        console.log(userContacts)

        if(!userContacts || userContacts.length === 0){
            throw new NotFoundException('User not found')
        }

        const user = await this.userRepository.findById(userContacts[0].user_id)
          if(!user){
            throw new NotFoundException('User not found')
          }

          return user;

    }

}