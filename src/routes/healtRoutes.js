const express=require("express");
const router=express.Router();

const{healt}=require("../controllers/healtController");

router.get("/healt",healt);
module.exports=router;
