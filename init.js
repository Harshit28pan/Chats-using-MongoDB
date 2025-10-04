const mongoose = require("mongoose");
const Chat=require("./models/chat.js");


main()
      .then(() => {
        console.log('Connection Successful');
      }).catch((err) => {
        console.log(err);
      });

      async function main() {
        await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
      };


Chat.insertMany([
    {
    from:"Karan",
    to:"sonu",
    msg:"Lets Catch up",
    created_at:new Date(),
    },
    {
    from:"Raju",
    to:"shreya",
    msg:"U didnt inform me",
    created_at:new Date(),
    },
    {
    from:"Ram",
    to:"sita",
    msg:"I am your protector",
    created_at:new Date(),
    },
    {
    from:"Pradumn",
    to:"siya",
    msg:"Do hardwork and achieve success",
    created_at:new Date(),
    },
]);

Chat.deleteMany();




