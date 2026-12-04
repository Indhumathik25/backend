let Users = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail = require('../Utils/gmail')

let signup = async(req,res)=>{
    const {username,password,email,role}=req.body
//c1-verify whether user is providing all the details or not?    
    if(!username || !password || !email || !role)
      {
        return res.json({msg:"missing fields"})
      }  

//c2-check whether the user already exist or not
let userfound =  await Users.findOne({username})
if(userfound){
  return res.json({msg:"user already exists"})
}
//T has the passwords before storing them id db
 let hashedpassword = await bcrypt.hash(password,10)
await Users.create({username,password:hashedpassword,email,role})
res.json({msg:"Registration Successfull"})
await sendemail(email,username);

}

let signin  = async(req,res)=>{
const {email,password}=req.body
if(!email||!password){
      return res.json({msg:'missing fields'})
}
//c2 
let userfound =await  Users.findOne({email})
if(!userfound){
  return res.json({msg:"email or password is wrong"})
}
//c3 check the password is correct or not
let ispassword = await bcrypt.compare(password,userfound.password)
if(!ispassword){
  return res.json({msg:"email or Password is wrong"})
}
//jwt provides sign
let token = await jwt.sign({useremail:email,role:userfound.role,aud:'Backend'},
process.env.JWTSECRET,
{expiresIn:'10d'} 
)
res.json({msg:"login successful",token})

}
module.exports = {signup,signin}
