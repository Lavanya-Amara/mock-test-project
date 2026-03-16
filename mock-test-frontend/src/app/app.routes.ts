import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ForgotPassword } from './pages/forgot-password/forgot-password';

import { UgDashboard } from './pages/ug-dashboard/ug-dashboard';
import { PgDashboard } from './pages/pg-dashboard/pg-dashboard';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';

import { LiveClasses } from './pages/live-classes/live-classes';
import { QuestionPapers } from './pages/question-papers/question-papers';

import { AddLiveClass } from './pages/add-live-class/add-live-class';
import { AddQuestionPaper } from './pages/add-question-paper/add-question-paper';
import { StudentResults } from './pages/student-results/student-results';

import { ViewStudents } from './pages/view-students/view-students';
import { ChangePassword } from './pages/change-password/change-password';
import { TeacherDashboard } from './pages/teacher-dashboard/teacher-dashboard';
import { AddTeacher } from './pages/add-teacher/add-teacher';

import { AddQuestion } from './pages/add-question/add-question';
import { ViewQuestions } from './pages/view-questions/view-questions';
import { EditQuestion } from './pages/edit-question/edit-question';

export const routes: Routes = [

  // default route
  {
path:"add-teacher",
component:AddTeacher
},

{
path:'edit-question/:id',
component:EditQuestion
},
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
path:'view-questions/:paper_id/:subject',
component:ViewQuestions
},
 {
path:'add-live-class',
component:AddLiveClass
 },
  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'forgot-password',
    component: ForgotPassword
  },

  // STUDENT DASHBOARDS

  {
    path: 'ug-dashboard',
    component: UgDashboard
  },
 {
 path: 'teacher-dashboard',
 component: TeacherDashboard
},

  {
    path: 'pg-dashboard',
    component: PgDashboard
  },

  {
    path: 'live-classes',
    component: LiveClasses
  },

  {
    path: 'question-papers',
    component: QuestionPapers
  },

  // ADMIN DASHBOARD
{
  path: 'add-question/:paper_id/:subject',
  component: AddQuestion
},
  {
    path: 'admin-dashboard',
    component: AdminDashboard
  },

  {
    path: 'add-live-class',
    component: AddLiveClass
  },

  {
    path: 'add-question-paper',
    component: AddQuestionPaper
  },

  {
    path: 'student-results',
    component: StudentResults
  },
 
  {
  path: 'view-students',
  component: ViewStudents
},

{
  path: 'change-password',
  component: ChangePassword
}

];