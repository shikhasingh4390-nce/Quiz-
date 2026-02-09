const questions=[
    {
        question:"What is the full form of HTML?",
        options:[
            "Hyper text markup language",
            "Hyper text machine language",
            "High text mark language",
            "None of these"
        ],
        answer:0
    },
    {
        question:"CSS is used for?",
        options:[
            "structure",
            "styling",
            "logic",
            "database"
        ],
        answer:1
    }
];
let currentQuestion=0;
let score=0;

const questionE1=document.getElementById("question");
const optionBtn=document.querySelectorAll(".option-btn");
const nextBtn=document.getElementById("nextBtn");

function loadQuestion(){
    let q=questions[currentQuestion];
    questionE1.innerText=q.question;
    optionBtn.forEach((btn,index)=> {
        btn.innerText=q.options[index];
        btn.onclick=function(){
        checkAnswer(index);
        };
    });
}
        function checkAnswer(selectIndex) {
            if(selectIndex===questions[currentQuestion].answer){
                score++;
                alert("correct");
            }else{
                alert("wrong");
            }
        }
        nextBtn.onclick=function(){
            currentQuestion++;
            if(currentQuestion< questions.length){
                loadQuestion();
            }else{
                quizEnd();
            }
        };
        function quizEnd(){
            questionE1.innerText=`Quiz finished your score:${score}`;
    
        document.querySelector(".options").style.display="none";
        nextBtn.style.display="none";
    }
    loadQuestion();
