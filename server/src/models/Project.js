import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,minlength:2,maxlength:80},description:{type:String,trim:true,maxlength:500,default:''},color:{type:String,default:'#7666e8'},owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}},{timestamps:true});
export default mongoose.model('Project',schema);
