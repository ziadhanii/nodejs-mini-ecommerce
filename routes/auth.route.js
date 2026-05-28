import express from "express";
import User from "../models/user.model.js";
import {handleValidationErrors, registerValidation} from "../validators/auth.validator.js";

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

      return res.status(201).json({
        success: true,
        message: req.t(
          'userRegisteredSuccessfully'
        ),
        data: user,
      });
    } catch (err) {
      console.log(
        'registration error',
        err
      );

      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
);





export default router;