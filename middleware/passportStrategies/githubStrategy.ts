import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';
import {database, userModel} from '../../models/userModel';
import {AppUser} from '../../controllers/types/passport';
import {Request, Response, NextFunction} from "express";

const githubStrategy: GitHubStrategy = new GitHubStrategy(
    {
        clientID: process.env.CLIENT_ID!,
        clientSecret: process.env.CLIENT_SECRET!,
        callbackURL: process.env.CALLBACK_URL!,
        passReqToCallback: true,
    },
    
    /* FIX ME 😭  ---- DONE */
    async (req: Request, accessToken: string, refreshToken: string, profile: any, done: any) => {
        try{
            const user = await userModel.findById(profile.id);
            if(!user){

                const newUser : AppUser = {
                    id: profile.id,
                    name: profile.displayName,
                    email: profile.emails[0].value,
                    password: "",
                    role: "user",
                };
               database.push(newUser);
            }
            return done(null, user);
        }catch(err){
            return done(err, null);
        }
    },
);

const passportGitHubStrategy: PassportStrategy = {
    name: 'github',
    strategy: githubStrategy,
};

export default passportGitHubStrategy;
