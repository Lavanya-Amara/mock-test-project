const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


/* =========================
   FORGOT PASSWORD
========================= */

router.post("/forgot-password",(req,res)=>{

const {email} = req.body;

const sql = "SELECT * FROM users WHERE email=?";

db.query(sql,[email],(err,result)=>{

if(err) return res.status(500).json(err);

if(result.length === 0){
return res.status(404).json({
message:"Email not found"
});
}

res.json({
message:"Password reset link sent"
});

});

});


/* =========================
   REGISTER
========================= */

router.post("/register", async (req,res)=>{

const {name,email,password,student_type} = req.body;

try{

const hashedPassword = await bcrypt.hash(password,10);

const sql = `
INSERT INTO users
(name,email,password,student_type,role)
VALUES (?,?,?,?,?)
`;

db.query(sql,[name,email,hashedPassword,student_type,"student"],(err)=>{

if(err) return res.status(500).json(err);

res.json({
message:"User Registered Successfully"
});

});

}
catch(err){
res.status(500).json(err);
}

});


/* =========================
   LOGIN
========================= */

router.post("/login",(req,res)=>{

const {email,password} = req.body;

/* CHECK USERS TABLE */

const userSql = "SELECT * FROM users WHERE email=?";

db.query(userSql,[email],async (err,result)=>{

if(err) return res.status(500).json(err);

if(result.length > 0){

const user = result[0];

const match = await bcrypt.compare(password,user.password);

if(!match){
return res.status(400).json({message:"Invalid password"});
}

const token = jwt.sign(
{ id:user.id, role:user.role },
"secretkey",
{expiresIn:"1d"}
);

return res.json({
message:"Login successful",
token,
user
});

}

/* CHECK TEACHERS */

const teacherSql="SELECT * FROM teachers WHERE email=?";

db.query(teacherSql,[email],(err2,result2)=>{

if(err2) return res.status(500).json(err2);

if(result2.length === 0){
return res.status(401).json({
message:"Invalid credentials"
});
}

const teacher = result2[0];

if(password !== teacher.password){
return res.status(401).json({
message:"Invalid password"
});
}

const token = jwt.sign(
{ id:teacher.id, role:"teacher" },
"secretkey",
{expiresIn:"1d"}
);

res.json({
message:"Teacher login successful",
token,
user:{
id:teacher.id,
name:teacher.name,
email:teacher.email,
role:"teacher"
}
});

});

});

});


/* =========================
   GET STUDENTS
========================= */

router.get("/students",(req,res)=>{

const sql = `
SELECT id,name,email,student_type
FROM users
WHERE role='student'
`;

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});


/* =========================
   ADD TEACHER
========================= */

router.post("/add-teacher",(req,res)=>{

const {name,email,password,subject} = req.body;

const sql = `
INSERT INTO teachers
(name,email,password,subject)
VALUES (?,?,?,?)
`;

db.query(sql,[name,email,password,subject],(err)=>{

if(err) return res.status(500).json(err);

res.json({
message:"Teacher added successfully"
});

});

});


/* =========================
   CREATE QUESTION PAPER
========================= */

router.post("/create-paper",(req,res)=>{

const {
title,
exam_type,
student_type,
teacher_math,
teacher_physics,
teacher_chemistry
} = req.body;

const sql = `
INSERT INTO question_papers
(title,exam_type,student_type)
VALUES (?,?,?)
`;

db.query(sql,[title,exam_type,student_type],(err,result)=>{

if(err) return res.status(500).json(err);

const paper_id = result.insertId;

const assign_sql = `
INSERT INTO paper_assignments
(paper_id,teacher_id,subject)
VALUES ?
`;

const values = [
[paper_id,teacher_math,"math"],
[paper_id,teacher_physics,"physics"],
[paper_id,teacher_chemistry,"chemistry"]
];

db.query(assign_sql,[values],(err2)=>{

if(err2) return res.status(500).json(err2);

res.json({
message:"Question Paper Created and Teachers Assigned"
});

});

});

});


/* =========================
   TEACHER PAPERS
========================= */

router.get("/teacher-papers/:id",(req,res)=>{

const teacher_id = req.params.id;


const sql=`
SELECT 
p.id,
p.title,
p.exam_type,
p.student_type,
pa.subject
FROM paper_assignments pa
JOIN question_papers p
ON p.id = pa.paper_id
WHERE pa.teacher_id = ?
`;
db.query(sql,[teacher_id],(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});

router.get("/teachers", (req,res)=>{

const sql = "SELECT id,name FROM teachers";

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});
router.get("/question-count/:paper_id/:subject",(req,res)=>{

const {paper_id,subject}=req.params;

const sql=`
SELECT
COUNT(*) as total,
SUM(CASE WHEN type='numerical' THEN 1 ELSE 0 END) as numerical,
SUM(CASE WHEN type!='numerical' THEN 1 ELSE 0 END) as objective
FROM questions
WHERE paper_id=? AND subject=?
`;

db.query(sql,[paper_id,subject],(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result[0]);

});

});
router.post("/add-question",(req,res)=>{

const {
paper_id,
question,
type,
option1,
option2,
option3,
option4,
correct_answer
} = req.body;

const sql = `
INSERT INTO questions
(paper_id,question,type,option1,option2,option3,option4,correct_answer)
VALUES (?,?,?,?,?,?,?,?)
`;
const assignment = req.body;
db.query(sql,[
paper_id,
assignment.subject,
question,
type,
option1,
option2,
option3,
option4,
correct_answer
],(err)=>{

if(err) return res.status(500).json(err);

res.json({
message:"Question Added Successfully"
});

});

});


/* =========================
   VIEW QUESTIONS
========================= */

router.get("/questions/:paper_id/:subject",(req,res)=>{

const paper_id=req.params.paper_id;

const subject=req.params.subject;
const sql=`
SELECT * FROM questions
WHERE paper_id=? AND subject=?
`;


db.query(sql,[paper_id,subject],(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});


/* =========================
   GET SINGLE QUESTION
========================= */

router.put("/question/:id",(req,res)=>{

const id=req.params.id;

const {
question,
type,
option1,
option2,
option3,
option4,
correct_answer
} = req.body;

const sql=`
UPDATE questions
SET question=?,type=?,option1=?,option2=?,option3=?,option4=?,correct_answer=?
WHERE id=?
`;

db.query(sql,[
question,
type,
option1,
option2,
option3,
option4,
correct_answer,
id
],(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json({
message:"Question updated"
});

});

});

router.get("/question/:id", (req, res) => {

const id = req.params.id;

db.query(
"SELECT * FROM questions WHERE id=?",
[id],
(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json(result[0]);

});

});


router.delete("/question/:id",(req,res)=>{

const id=req.params.id;

db.query(
"DELETE FROM questions WHERE id=?",
[id],
(err)=>{

if(err) return res.status(500).json(err);

res.json({
message:"Question Deleted"
});

});

});


module.exports = router;