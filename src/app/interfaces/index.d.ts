import { JwtPayload } from 'jsonwebtoken';

declare global{
    namespace Express{
        interface Request{// Request er moddhe user property thakbe(tai custom vabe banalam)
            user:JwtPayload// user er moddhe verifiedToken thakbe. verified token er type holo JwtPayload.
        }
    }
}