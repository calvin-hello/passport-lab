import express from "express";
import passport from 'passport';
import { forwardAuthenticated } from "../middleware/checkAuth";

const router = express.Router();

declare module 'express-session' {
    interface SessionData {
        messages: string[];
        calvin: string;
    }
}

router.get("/login", forwardAuthenticated, (req, res) => {
  const error = req.session.messages?.at(0)   //The  ? lets you check if a message exists in the session array
  res.render("login", {error}); // DONE
  // console.log(req.session)

  // req.session = {
  //   messages: {
  //     someMessage: "hey"
  //   }
  // }

})

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/auth/login",
    failureMessage: true,
    /* FIX ME: 😭 failureMsg needed when login fails ---- DONE */
  })
);

router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) console.log(err);
  });
  req.session.destroy(() => {
    res.redirect("/auth/login");
  })
});

export default router;
