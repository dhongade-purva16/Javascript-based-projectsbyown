const container= document.querySelector(".counter-container");
const disply = document.querySelector(".count-disply");
const buttons = document.querySelectorAll(".clickBtn");



let count=0;

function updateDisply(){
  disply.textContent=count;
}

for(let button of buttons){
    button.addEventListener("click",function(){
        
       
        const identifyBtn = this.id;
      
      
        for(let button of buttons){
            button.style.backgroundColor="";
        }

        if(identifyBtn === "Increment"){
            
            this.style.backgroundColor="red";
            count++;
        }
        else if(identifyBtn==="Decrement"){
           
           
            this.style.backgroundColor="green";
            count--;
           
        }   
        else{
            
            this.style.backgroundColor="yellow";
            count=0;
            
        }
        
        
        updateDisply(count);
        
       
    });
}


        