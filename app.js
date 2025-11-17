let userReview = [
    {
        name:"Ayaan Faheem",
        job:"Full Stack Developer",
        desp:`
         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.
        `,
        img:"https://avatars.githubusercontent.com/u/219994254?v=4"
    },
    {
        name:"Hassan Ashraf",
        job:"Teacher",
        desp:`
         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.
        `,
        img:"https://avatars.githubusercontent.com/u/140997677?v=4"
    },
    {
        name:"hannan-developer56",
        job:"Developer",
        desp:`
         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.
        `,
        img:"https://avatars.githubusercontent.com/u/209551137?v=4"
    },
    {
        name:"Ayan Zaveri",
        job:"Fronted Developer",
        desp:`
         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.
        `,
        img:"https://avatars.githubusercontent.com/u/209730839?v=4"
    }
]
let userName = document.querySelector(".name")
let job = document.querySelector(".job-title")
let despc = document.querySelector(".desp")
let userImg = document.querySelector(".profile-img")

var index = 0;

function rep(){
    userName.innerHTML=userReview[index].name
    job.innerHTML=userReview[index].job
    despc.innerHTML=userReview[index].desp
    userImg.src=userReview[index].img

}
function nextHandler(){
    index++
    if(index >= userReview.length){
        index=0
        
    }
    rep()
}
function prevHandler(){
    index--
    if(index < 0){
        index= userReview.length -1
        
    }
    rep()

}
rep()
