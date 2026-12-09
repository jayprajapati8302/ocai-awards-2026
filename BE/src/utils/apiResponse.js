export const ok=(res,{message='Success',data,meta},status=200)=>res.status(status).json({success:true,message,data, ...(meta?{meta}:{})});
