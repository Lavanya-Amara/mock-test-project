import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
selector:'app-edit-question',
standalone:true,
imports:[FormsModule,RouterModule,NgIf],
templateUrl:'./edit-question.html',
styleUrls:['./edit-question.css']
})
export class EditQuestion {

id:any;

question:any={
question:'',
type:'mcq',
option1:'',
option2:'',
option3:'',
option4:'',
correct_answer:''
};

constructor(private http:HttpClient, private route:ActivatedRoute){}

ngOnInit(){

this.route.paramMap.subscribe(params=>{

const id=params.get("id");

this.http.get<any>("http://localhost:5000/api/question/"+id)
.subscribe(data=>{
    if(data.type==="msq"){
data.correct_answer = data.correct_answer.split(",");
}

this.question=data;
});

});

}

updateQuestion(){

let data = {...this.question};

/* if MSQ convert array → comma string */

if(data.type === "msq" && Array.isArray(data.correct_answer)){
data.correct_answer = data.correct_answer.join(",");
}

this.http.put(
"http://localhost:5000/api/question/"+data.id,
data
).subscribe(()=>{

alert("Question Updated Successfully");

});

}

}