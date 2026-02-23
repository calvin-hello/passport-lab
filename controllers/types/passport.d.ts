interface AppUser {
    id:number;
    name:string;
    email:string;
    password:string;
    role: user;
}

declare global{
    namespace Express{
        interface User extends AppUser {}
    }
}
export {AppUser}