import { AddressRepository } from "./address.respository.js"

export class AddressService{
    constructor(AddressRepository){
        this.addressRepository = AddressRepository
    }

    async createNewAddress(address){
        return this.addressRepository.createNewAddress(address)
    }


    async deleteAddress(id){
        return this.addressRepository.deleteAddress(id)

    }
}