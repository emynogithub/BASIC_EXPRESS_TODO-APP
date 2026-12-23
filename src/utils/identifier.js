import {v7 as uuid} from 'uuid'


export class Identifier{

    static generate(){
        return uuid()
    }
}
