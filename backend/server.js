require('dotenv').config();require('./listeners/notificationListener');
const express=require('express'),cors=require('cors'),mongoose=require('mongoose'),logger=require('./middleware/requestLogger'),api=require('./routes/api');
const app=express();
app.use(logger);
app.use(express.json());
app.use(cors());
app.use('/api/v1',api);
app.use((req,res)=>res.status(404).json({success:false,message:'Route not found'}));
app.use((err,req,res,next)=>{
	if(res.headersSent)return next(err);
	if(err.type==='entity.parse.failed')return res.status(400).json({success:false,message:'Invalid JSON request body'});
	if(err.name==='ValidationError')return res.status(400).json({success:false,message:Object.values(err.errors).map(x=>x.message)});
	if(err.code===11000)return res.status(409).json({success:false,message:'A record with this value already exists'});
	if(err.name==='CastError')return res.status(400).json({success:false,message:'Invalid identifier'});
	console.error(err.message);
	res.status(500).json({success:false,message:'Internal server error'});
});
const port=process.env.PORT||5000;
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`SwiftParcel API listening on ${port}`))).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1)});
