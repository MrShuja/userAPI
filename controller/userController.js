import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import createError from '../utils/createError.js';
import dotenv from 'dotenv';
import { 
    createUsers,
    getUserByEmail,
    getUserById,
    getAllUsers
 } from '../models/userModels.js';

 dotenv.config();

 export const registerUser = async (req, res, next)=>{
    try {
      const {name, email, password} = req.body;
      if(!name || !email || !password){
         return next(createError(400, "All filds are required"))
      };

      const existingUser = await getUserByEmail(email);
      if(existingUser){
         return next(createError(409, "User already exist"));
      };

      const hashpassword = await  bcrypt.hash(password, 10);
      const userId = await createUsers({name, email, password:hashpassword});

      res.status(201).json({
         success:true,
         message:"user register successfully",
         userId
      })

      
    } catch (error) {
        next(error);
    }
 };

 export const getUserByemail = async (req, res, next)=>{
   try {
      const { email } = req.params;
      if(!email) return next(createError(400, "Email is required"));

      const user = await getUserByEmail(email);

      if(!user) return next(createError(404, "User not found"));

      const {password , ...safeUser} = user;
      res.json({
         success:true,
         data: safeUser
      })
   } catch (error){
      next(error)
   }
 };
export const getUserbyId = async (req, res, next)=>{
   try {
      const { id } = req.params;
      if(!id) return next(createError(400, "ID is required"));

      const user = await getUserById(id);
      if(!user) return next(createError(404, "User not found"));

      const { password, ...saveUser } = user;

      res.json({
         success:true,
         data:saveUser
      })
   } catch (error){
      next(error);
   }
};

// Get all users

export const getUsers = async (req, res, next)=>{
   try { 
      const users = await getAllUsers();

      if(!users.length) return next(createError(404, "User not found"));

      res.status(200).json({
         success:true,
         count:users.length,
         data:users
      })
   }    catch(error){
      next(error)
   }
};

// login 

export const loginUser = async (req, res, next)=>{
   try {
      const { email, password } = req.body;
 
      // validate input
      if(!email || !password) return next(createError(400, "email and password is required"));

      // find user
      const user = await getUserByEmail(email);

      if(!user) return next(createError(404, "user not found "));

      // compare  password
      const isMatch = await bcrypt.compare(password, user.password);
      if(!isMatch) return next(createError(401, "username or password is incorrect"));
      
      // Generate token
      const token = jwt.sign(
         { id:user.id, email:user.email },
         process.env.JWT_SECRET,
          { expiresIn: "1d" }
      ); 

      // send response
      res.status(201).json({
         success:true,
         message:"Login successfull",
         token
      });

   } catch (error) {
      next(error)
   };
};
