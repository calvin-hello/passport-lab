import express from "express";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

router.get("/", (req, res) => {
  res.send("welcome! Go to /dashboard to see the dashboard");
});

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  const store = req.sessionStore;
  store.all?.((err, sessions) => {
    const sIDs = Object.keys(sessions ?? {})
  })

  res.render("dashboard", {
    user: req.user,
    sIDs: req.sessionID,
  });
});

export default router;
