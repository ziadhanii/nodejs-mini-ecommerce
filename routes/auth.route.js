import express from "express";
import User from "../models/user.model.js";
import {handleValidationErrors, loginValidation, registerValidation} from "../validators/auth.validator.js";
import {generateToken} from "../helpers/jwt.js";

const router = express.Router();


router.post(
  '/register',
  registerValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const {email, userName} = req.body;

      const existingEmail = await User.findOne({email});

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message: req.t('emailAlreadyExists'),
        });
      }

      const existingUserName = await User.findOne({userName});

      if (existingUserName) {
        return res.status(409).json({
          success: false,
          message: req.t(
            'userNameAlreadyExists'
          ),
        });
      }

      const user = new User(req.body);

      await user.save();

      const token = generateToken(user)

      return res.status(201).json({
        success: true,
        message: req.t(
          'userRegisteredSuccessfully'
        ),
        data: user.toJSON(),
        token: token,
      });
    } catch (err) {
      handleRouteError(error, res);
    }
  }
);


router.post(
  "/login",
  loginValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const {email, password} = req.body;

      const userData = await User.findOne({email}).select("+password");

      // if user is not exist
      if (!userData) {
        return res.status(401).json({
          success: false,
          message: req.t("userNotFound"),
        });
      }

      const isPasswordCorrect = await userData.comparePassword(password);

      if (!isPasswordCorrect) {
        return res.status(401).json({
          success: false,
          message: req.t("incorrectPassword"),
        });
      }

      const token = generateToken(userData);

      res.json({
        success: true,
        message: req.t("loginSuccessful"),
        data: {
          user: userData.toJSON(),
          token: token,
        },
      });
    } catch (error) {
      handleRouteError(error, res);
    }
  }
);

export default router;