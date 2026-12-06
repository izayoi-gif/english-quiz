const startButton=document.getElementById("start");
const submitButton=document.getElementById("submit");
const timeOutput=document.getElementById("time");
const scoreOutput=document.getElementById("score");
const fields=[...document.querySelectorAll(".answer")];
const feedbacks=[...document.querySelectorAll(".answer-feedback")];

// 各問題の正解。問題を変更するときは、ここも変更してください。
const correctAnswers=["agree","agree","agree","agree","agree"];
let startedAt=null;
let clock=null;

function formatTime(ms){
  const t=Math.floor(ms/100);
  const minutes=Math.floor(t/600);
  const seconds=Math.floor((t%600)/10);
  const decimal=t%10;
  return `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}.${decimal}`;
}
function updateTime(){
  if(startedAt!==null) timeOutput.textContent=formatTime(performance.now()-startedAt);
}

startButton.addEventListener("click",()=>{
  startedAt=performance.now();
  fields.forEach(field=>{
    field.value="";
    field.disabled=false;
    field.classList.remove("correct","incorrect");
  });
  feedbacks.forEach(feedback=>feedback.textContent="");
  timeOutput.textContent="00:00.0";
  scoreOutput.textContent="解答してください。";
  startButton.disabled=true;
  submitButton.disabled=false;
  clearInterval(clock);
  clock=setInterval(updateTime,100);
  fields[0].focus();
});

submitButton.addEventListener("click",()=>{
  if(startedAt===null)return;
  timeOutput.textContent=formatTime(performance.now()-startedAt);
  clearInterval(clock);
  let count=0;
  fields.forEach((field,index)=>{
    const ok=field.value.trim().toLowerCase()===correctAnswers[index];
    field.classList.toggle("correct",ok);
    field.classList.toggle("incorrect",!ok);
    if(ok){
      count++;
      feedbacks[index].textContent="正解です！";
      feedbacks[index].style.color="#278343";
    }else{
      feedbacks[index].innerHTML=`不正解です。正解：<span class="correct-label">${correctAnswers[index]}</span>`;
      feedbacks[index].style.color="#c62828";
    }
    field.disabled=true;
  });
  scoreOutput.textContent=`正解数：${count} / 5問`;
  startedAt=null;
  startButton.disabled=false;
  submitButton.disabled=true;
});
