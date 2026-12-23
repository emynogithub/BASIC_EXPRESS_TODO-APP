import { error } from "node:console";
import { AuthToken } from "../security/Auth.token";


export default function TokenDecoder(){
    return (req, res, next)=>{
        const bearerToken = req.headers.authorization;

        console.log(bearerToken)

        if(!bearerToken){
            return res.status(401).json({
                data: null,
                status: 'Error',
                error: 'you must be authenticated to accesss this resource.'
            })
        }

        const [token] = bearerToken.split(' ')

        if(!token){
            return res.status(401).json({
                data: null,
                status: 'Error',
                error:'you must be Authenticates..no token'
            })

        }

        try {
            req.principal = AuthToken.verify(token)
        } catch (error) {
            return res.status(401).json({
                data: null,
                status: 'Error',
                error:"invalid or expired Token"
            })
            
        }
        next();


    }
}