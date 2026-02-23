import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { getUserByEmailIdAndPassword, getUserById} from "../../controllers/userController";
import { PassportStrategy } from '../../interfaces/index';
import {AppUser} from '../../controllers/types/passport';


const localStrategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  (email, password, done) => {
    const user = getUserByEmailIdAndPassword(email, password);
    return user
      ? done(null, user)
      : done(null, false, {
          message: "Your login details are not valid. Please try again",
        });
  }
);

/*
FIX ME (types) 😭 ---- DONE
*/
passport.serializeUser(function (user: AppUser, done) {
  done(null, user.id);
});

/*
FIX ME (types) 😭 ---- DONE
*/
passport.deserializeUser(function (id: number, done) {
  let user = getUserById(id);   // make sure id is not any
  if (user) {
    done(null, user);
  } else {
    done({ message: `Couldn't find user with id: ${id}` }, null);
  }
});

const passportLocalStrategy: PassportStrategy = {
  name: 'local',
  strategy: localStrategy,
};

export default passportLocalStrategy;
