import  {Identifier} from '../utils/identifier.js'
import { AddressService } from '../address/address.service.js';
import { ConflictException } from '../exceptions/conflictException.js';
import { ServerException } from '../exceptions/serverException.js';


export class ContactService{
    constructor(contactRepository, addressService){
        this.contactRepository = contactRepository;
        this.addressService = addressService

    }

    async createNewContact(contacts){
        let contactWithAddress = [];

        const contactPromise = contacts.map(async (contact)=>{

            contact.id = Identifier.generate()

            const address = await structuredClone(contact.address)
            delete contact.address

            let newAddress;
            

            try {

                newAddress = await this.addressService.createNewAddress(address)
                
            } catch (dbError) {

                throw new ConflictException('contact creation failed', dbError)
                console.error("Error occurred while creating contact")
                
            }

            contact.address_id = newAddress[0].id;

            contactWithAddress.push({...contact, address: newAddress[0]})
            return contact;

        })
        try {
            contacts = await Promise.all(contactPromise)
            await this.contactRepository.createNewContact(contacts)

            return contactWithAddress;
        } catch (error) {
            console.error("Error occured while creating contacts:", error)

            for(const contact of contacts){
                if(contact.address_id){
                    await this.addressService.deleteAddress(contact.address_id)
                }
            }
            throw new ServerException("Failed to create contact" + " " + error.message)

            
        }
    }


    async findByPhone(phone){
        return await this.contactRepository.findByPhone(phone)
    }


    async findByEmail(email){
        return this.contactRepository.findByEmail(email)

    }
}