import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgIf } from '@angular/common';

@Component({
selector:'app-add-question',
standalone:true,
imports:[FormsModule,NgIf],
templateUrl:'./add-question.html',
styleUrls:['./add-question.css']
})
export class AddQuestion{

paper_id:any;

subject:any;
/* QUESTION DATA */

question="";
type="mcq";

option1="";
option2="";
option3="";
option4="";

correct_answer="";
correct_answers:string[]=[];

numerical_answer="";

difficulty="medium";
topic="";
/* QUESTION COUNT */

counts:any={
total:0,
objective:0,
numerical:0
};

constructor(
private route:ActivatedRoute,
private http:HttpClient
){}

ngOnInit(){

this.paper_id=this.route.snapshot.paramMap.get("paper_id");

this.subject=this.route.snapshot.paramMap.get("subject");
this.loadCounts();

}

/* LOAD QUESTION COUNTS */

loadCounts(){

this.http.get<any>(
"http://localhost:5000/api/question-count/"
+ this.paper_id + "/" + this.subject
)
.subscribe(data=>{

this.counts=data;

});

}

/* MSQ ANSWER SELECT */

toggleAnswer(option:string){

if(this.correct_answers.includes(option)){

this.correct_answers =
this.correct_answers.filter(a=>a!==option);

}
else{

this.correct_answers.push(option);

}

}

/* ADD QUESTION */

addQuestion(){

/* LIMIT VALIDATION */

if(this.type==="numerical" && this.counts.numerical>=5){

alert("Only 5 numerical questions allowed");
return;

}

if(this.type!=="numerical" && this.counts.objective>=20){

alert("Objective question limit reached");
return;

}

if(this.counts.total>=25){

alert("Maximum 25 questions allowed");
return;

}

/* DETERMINE ANSWER */

let answer="";

if(this.type==="mcq"){
answer=this.correct_answer;
}

if(this.type==="msq"){
answer=this.correct_answers.join(",");
}

if(this.type==="numerical"){
answer=this.numerical_answer;
}

if(this.type==="truefalse"){
answer=this.correct_answer;
}

/* SEND DATA */

const data={

paper_id:this.paper_id,

subject:this.subject,

question:this.question,
type:this.type,

option1:this.option1,
option2:this.option2,
option3:this.option3,
option4:this.option4,

correct_answer:answer,

difficulty:this.difficulty,
topic:this.topic

};

this.http.post(
"http://localhost:5000/api/add-question",
data
)
.subscribe(()=>{

alert("Question Added");

/* RESET FORM */

this.question="";
this.option1="";
this.option2="";
this.option3="";
this.option4="";
this.correct_answer="";
this.correct_answers=[];
this.numerical_answer="";

/* REFRESH COUNTS */

this.loadCounts();

});

}

}