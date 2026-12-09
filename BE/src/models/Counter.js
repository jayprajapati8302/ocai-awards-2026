import mongoose from 'mongoose'; export const Counter=mongoose.model('Counter',new mongoose.Schema({_id:String,sequence:{type:Number,default:0}}));
