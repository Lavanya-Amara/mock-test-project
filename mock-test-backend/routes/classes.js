const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/add-live-class", (req,res)=>{

  const {title,meeting_link,course} = req.body;

  const sql = "INSERT INTO live_classes (title,meeting_link,course) VALUES (?,?,?)";

  db.query(sql,[title,meeting_link,course],(err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      message:"Live class added successfully"
    });

  });

});

module.exports = router;