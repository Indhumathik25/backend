const nodemailer = require("nodemailer")
require('dotenv').config()
let sendemail = async(email,username)=>{
//create a transporter
let transporter = await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
})
//compose your message
let messageformat={
    from: process.env.GMAILUSER, // sender address
    to: email, // list of recipients
    subject: "ACCOUNT CREATION", // subject line
    text: `Hi,${username} your account is created successfully`, // plain text body
    html: `<b>Hi,${username} your account is created successfully</b>`, // HTML body
  }

await transporter.sendMail(messageformat)
console.log("Email sent")
}
module.exports=sendemail