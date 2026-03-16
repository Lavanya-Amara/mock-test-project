router.post("/add-teacher",(req,res)=>{

const {name,email,password,subject} = req.body;

const sql = `
INSERT INTO teachers(name,email,password,subject)
VALUES($1,$2,$3,$4)
`;

db.query(sql,[name,email,password,subject],(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json({
message:"Teacher Added Successfully"
});

});

});