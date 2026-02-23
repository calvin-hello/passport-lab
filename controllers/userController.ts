import {userModel} from "../models/userModel";
import {AppUser} from "./types/passport";


const getUserByEmailIdAndPassword = (email: string, password: string) => {
  let user = userModel.findOne(email);
  if (user) {
    if (isUserValid(user, password)) {
      return user;
    }
  }
  return null;
};
const getUserById = (id:any) => {
  let user = userModel.findById(id);
  if (user) {
    return user;
  }
  return null;
};

function isUserValid(user: AppUser, password: string) {
  if(user.password !== password)
    throw new Error("Password doesn't match!")
    
  return user.password === password;
}

export {
  getUserByEmailIdAndPassword,
  getUserById,
};
