import { Router } from "express";
import { UserService } from "../users/users.service.js";
import { AuthService } from "./Auth.service.js";
import { HttpResponse } from "../http/http.response.js";
import { Password } from "../security/password.js";
import { UsersRepository } from "../users/users.repository.js";
import { AddressRepository } from "../address/address.respository.js";
import { AddressService } from "../address/address.service.js";
import { ContactRepository } from "../contacts/contact.repository.js";
import { ContactService } from "../contacts/contact.service.js";


const router = Router()

const addressRepository = new AddressRepository();
const addressService = new AddressService(addressRepository)

const contactRepository = new ContactRepository()
const contactService = new ContactService(contactRepository, addressService)

const passwordService = new Password()

const usersRepository = new UsersRepository()
const userService = new UserService(passwordService, usersRepository, contactService)

const authService = new AuthService(userService, passwordService)

router.post('/signup', async(req, res)=>{

    const newUserData = req.body ?? {}

    try{
        const authUser = await authService.signUp(newUserData)
        return res.status(201).json(new HttpResponse(authUser))
    } catch(error){
        return res.status(error.code || 500)
        .json(new HttpResponse(null, 'data','Error', error.message))
    }
})

router.post('/login', async (req, res)=>{

    const loginData = req.body ?? {}

    try {
        const AuthUser = await authService.login(loginData)
        return res.status(200).json(new HttpResponse({message:'login succesfull', ...AuthUser}))
    } catch (error) {
        console.error(error)
        return res.status(error.code || 500)
        
        .json(new HttpResponse(null, 'data', 'Error', error.stack))
        
    }
})

export default router;