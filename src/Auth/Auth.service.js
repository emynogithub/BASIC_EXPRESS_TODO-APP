import { error } from "node:console";
import { BadRequestException } from "../exceptions/badRequest.exception.js";
import { UserService } from "../users/users.service.js";
import { AuthToken } from "../security/Auth.token.js";
import { NotFoundException } from "../exceptions/notFoundException.js";
import {  AuthenticationException } from "../exceptions/authentication.exception.js";
import { ConflictException } from "../exceptions/conflictException.js";
import { Password } from "../security/password.js";



export class AuthService{

    constructor(userService, PasswordService){
        this.userService = userService
        this.password = PasswordService
    }

    async signUp(signUpData){

        let user;

        try{
            user = await this.userService.createUser(signUpData)
            
        }catch(error){
            throw new BadRequestException(`signup failed: ${error.stack}`)
        }

        user.auth_token = AuthToken.sign({
            id:user.id,
            role:user.role,
            status: user.status
        })

        return user;
    }


    async login(loginData){

        if(!loginData.email || !loginData.password){
            throw  new BadRequestException("Invalid email or password")
        }

        let user;

        try {
            user = structuredClone(await this.userService.findByEmail(loginData.email))
        } catch (error) {

            throw new NotFoundException('invalid email or password!')
            
        }
        if(!user){
            throw new NotFoundException('invalid email')
        }

        // throw error;
 
        const isPasswordValid = await this.password.verify(loginData.password,user.password) 
        console.log(loginData.password, user.password)
        if(!isPasswordValid){
            throw new AuthenticationException("Invalid email or password")
        }

        if(user.status !== 'active'){
            throw new AuthenticationException('user is not active')
        }

        delete user.password

        user.auth_token = AuthToken.sign({
            id:user.id,
            role: user.role,
            status: user.status
        })

        return user;
    }



}