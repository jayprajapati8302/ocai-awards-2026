import jwt from 'jsonwebtoken'; import {User} from '../models/User.js'; import {env} from '../config/env.js'; import {ApiError} from '../utils/ApiError.js';
export const tokenFor=(user)=>jwt.sign({id:user.id,role:user.role},env.jwtSecret,{expiresIn:env.jwtExpiresIn});
export const register=async(body)=>{if(await User.exists({email:body.email.toLowerCase()}))throw new ApiError(409,'Email is already registered');return User.create(body);};
export const login=async({email,password})=>{const user=await User.findOne({email:email.toLowerCase()}).select('+password');if(!user||!user.isActive||!await user.comparePassword(password))throw new ApiError(401,'Invalid email or password');return user;};
