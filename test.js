   class Questions{
    constructor(Q,A1,A2,A3,A4){
         this.Q=Q,
         this.A1=A1,
         this.A2=A2,
         this.A3=A3,
         this.A4=A4
    };
    }
   let next=document.getElementById("next");
   let back=document.getElementById("back");
   let quntainer_to_start=document.getElementById("container_to_start");
   let quntainer=document.getElementById("container");
   let question=document.getElementById("question");
   let answer1=document.getElementById("answer1");
   let answer2=document.getElementById("answer2");
   let answer3=document.getElementById("answer3");
   let answer4=document.getElementById("answer4");
   let start=document.getElementById("start");
   let check1=document.getElementById("radioDefault1");
   let check2=document.getElementById("radioDefault2");
   let check3=document.getElementById("radioDefault3");
   let check4=document.getElementById("radioDefault4");
   let submit=document.getElementById("submit");
   let i=0;
   let count=0
   let check_box=[check1,check2,check3,check4];
   let array_of_question=[
    new Questions("whats your name?","Ahmed","eyad","mohamed","ramy"),
    new Questions("age?","22","26","44","55"),
    new Questions("did you love me?","ofcours","mybe","no","yes"),
    new Questions("your salary?","10000","20000","33000","1000000"),
    new Questions("are you happy?","no","yes","not yet","inshaallah")
       ];
   let correct_answer=[1,1,0,2,3];    
   let answers_of_student=new Array(array_of_question.length).fill(null) ;
   // **********************************************************************
   start.addEventListener("click",()=>{
    quntainer.style.display="block";
    quntainer_to_start.style.display="none";
         if(i===0){
      back.style.display="none";
   };
    //  -----
    question.textContent=array_of_question[0].Q;
    answer1.textContent=array_of_question[0].A1;
    answer2.textContent=array_of_question[0].A2;
    answer3.textContent=array_of_question[0].A3;
    answer4.textContent=array_of_question[0].A4;  
       });
   // ********************************************
   check_box.forEach((elm,indx)=>{
     elm.addEventListener("change",()=>{
         answers_of_student[i]=indx;
      });
   })
   // ********************************************
   next.addEventListener("click",()=>{
         if(i===0){
     back.style.display="flex";
   }
         if(i===4){
     submit.style.display="flex";
     next.style.display="none";
   }else{
      submit.style.display="none";
      next.style.display="flex";
   };
       console.log(answers_of_student);
    // ------
       if(i<array_of_question.length-1){
    i++;
    question.textContent=array_of_question[i].Q;
    answer1.textContent=array_of_question[i].A1;
    answer2.textContent=array_of_question[i].A2;
    answer3.textContent=array_of_question[i].A3;
    answer4.textContent=array_of_question[i].A4; 
   //  ------
     check_box.forEach((elm,indx)=>{
       elm.checked=(answers_of_student[i]===indx);
    });
    };
    })
   // ********************************************
   back.addEventListener("click",()=>{
 
    if(i>0){
      i--;
      question.textContent=array_of_question[i].Q;
      answer1.textContent=array_of_question[i].A1;
      answer2.textContent=array_of_question[i].A2;
      answer3.textContent=array_of_question[i].A3;
      answer4.textContent=array_of_question[i].A4; 
     
       check_box.forEach((elm,indx)=>{
       elm.checked=(answers_of_student[i]===indx);
       });
      }
      if(i===4){
      submit.style.display="flex";
      next.style.display="none";
      }else{
      submit.style.display="none";
      next.style.display="flex";
      };
      if(i===0){
      back.style.display="none";
      }
   })
   // ********************************************
   submit.addEventListener("click",()=>{
    answers_of_student.forEach((elm,indx)=>{
      if(elm===correct_answer[indx]){
         count++;
      };
    });
    console.log((count/array_of_question.length)*100);
   });
 