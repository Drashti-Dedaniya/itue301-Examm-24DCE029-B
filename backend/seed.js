require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { Hub, Customer, Parcel } = require('./models');
const hubs = [
  ['Ahmedabad Central','Ahmedabad','380001',true],['Surat Hub','Surat','395003',true],['Vadodara Hub','Vadodara','390001',false],['Rajkot Gateway','Rajkot','360001',true],['Mumbai West','Mumbai','400001',true],
  ['Delhi NCR Hub','Delhi','110001',true],['Pune Express Hub','Pune','411001',true],['Bengaluru South','Bengaluru','560001',true],['Hyderabad Central','Hyderabad','500001',true],['Chennai Port Hub','Chennai','600001',true],
  ['Kolkata East','Kolkata','700001',true],['Jaipur Pink City','Jaipur','302001',true],['Lucknow Awadh Hub','Lucknow','226001',true],['Indore Central','Indore','452001',true],['Nagpur Orange City','Nagpur','440001',true],
  ['Kochi Harbour','Kochi','682001',true],['Bhopal Lake Hub','Bhopal','462001',true],['Patna Ganga Hub','Patna','800001',true],['Ludhiana North','Ludhiana','141001',true],['Guwahati Northeast','Guwahati','781001',true],
  ['Panaji Goa Hub','Panaji','403001',true],['Nashik Vineyard Hub','Nashik','422001',true],['Coimbatore South','Coimbatore','641001',true],['Mangaluru Coast','Mangaluru','575001',true],['Amritsar Golden Hub','Amritsar','143001',true]
];
(async()=>{
  await mongoose.connect(process.env.MONGO_URI);
  for(const [name,city,pincode,isOperational] of hubs) await Hub.updateOne({name},{$set:{city,pincode,isOperational}},{upsert:true});
  let customer=await Customer.findOne({email:'demo@example.com'});
  if(!customer) customer=await Customer.create({name:'Demo Customer',email:'demo@example.com',password:await bcrypt.hash('SwiftParcel123',10),phone:'9876543210'});
  let agent=await Customer.findOne({email:'agent@swiftparcel.local'});
  if(!agent) await Customer.create({name:'SwiftParcel Agent',email:'agent@swiftparcel.local',password:await bcrypt.hash('SwiftAgent123',10),phone:'9876543211',role:'agent'});
  const hub=await Hub.findOne({name:'Ahmedabad Central'});
  const samples=[['SP-DEMO-1001','Mumbai',1.5,'standard',0],['SP-DEMO-1002','Surat',2,'express',1],['SP-DEMO-1003','Rajkot',4,'standard',2],['SP-DEMO-1004','Vadodara',.8,'express',3],['SP-DEMO-1005','Mumbai',3,'standard',4]];
  for(const [trackingId,destinationCity,weightKg,serviceType,ix] of samples) await Parcel.updateOne({trackingId},{$setOnInsert:{trackingId,customerId:customer._id,originHubId:hub._id,destinationCity,weightKg,serviceType,charge:Math.round((50+20*weightKg)*(serviceType==='express'?1.5:1)),status:['booked','in-transit','out-for-delivery','delivered','cancelled'][ix]}},{upsert:true});
  console.log(`Seeded ${await Hub.countDocuments()} hubs and ${await Parcel.countDocuments({customerId:customer._id})} demo parcels.`);
  await mongoose.disconnect();
})().catch(e=>{console.error(e);process.exit(1)});
