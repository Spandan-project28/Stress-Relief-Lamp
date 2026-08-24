const lamp=document.querySelector(".lamp");

const btn=document.querySelector(".btn");

const violet= document.querySelector("#v");

const indigo= document.querySelector("#i");

const green= document.querySelector("#g");

const yellow= document.querySelector("#y");

const orange= document.querySelector("#o");

const red= document.querySelector("#r");

const gradient=document.querySelector("#gradient")

let lamp_color;


//lamp color changing

//click on color palette
violet.addEventListener("click",()=>{
    //checks whether same class already present or not
    if(lamp.classList.contains("lamp_color_violet")){
        //if present send alert
        alert("Violet color already selected!");
    }else{
        //else
         //remove the existing class so that everytime u choose a new color the lamp color resets
      lamp.classList.remove(lamp_color);
      //as lamp color resets it should turn lamp off and make btn text as on
      btn.textContent="ON";
      //in the lamp_color it again stores the class name of the color
lamp_color="lamp_color_violet";
    }
   

})


indigo.addEventListener("click",()=>{
    
    if(lamp.classList.contains("lamp_color_indigo")){
        alert("indigo color already selected!");
    }else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_indigo";
    }
    

})


green.addEventListener("click",()=>{
   
    if(lamp.classList.contains("lamp_color_green")){
        alert("green color already selected!");
    }
    else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_green";
    }

})


yellow.addEventListener("click",()=>{
    
    if(lamp.classList.contains("lamp_color_yellow")){
        alert("yellow color already selected!");
    }
    else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_yellow";
    }

})


orange.addEventListener("click",()=>{
    
    if(lamp.classList.contains("lamp_color_orange")){
        alert("orange color already selected!");
    }
    else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_orange";
    }

})


red.addEventListener("click",()=>{
    
    if(lamp.classList.contains("lamp_color_red")){
        alert("red color already selected!");
    }else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_red";
    }

})

gradient.addEventListener("click",()=>{
    
    if(lamp.classList.contains("lamp_color_gradient")){
        alert("gradient color already selected!");
    }
    else{
        lamp.classList.remove(lamp_color);
      btn.textContent="ON";
lamp_color="lamp_color_gradient";
    }

})


//lamp functioning

//click btn
btn.addEventListener("click",()=>{
//first checks whether lamp_Color is empty or not
    if(lamp_color===undefined){
        //if lamp_color is empty send alert
        alert("Please pick a color");
    }
    else{
        //else
            //toggle animation for button
    btn.classList.toggle("btn_animation")
    //adds transition
    lamp.classList.add("color_change_transition");
    //toggles lamp color...adds the class to lamp...next time when clicked removews it
    lamp.classList.toggle(lamp_color);
    
//if it contains the class
   if(lamp.classList.contains(lamp_color)){
    //turn text to off
        btn.textContent="OFF";
   }else {
    //else turn text to on
    btn.textContent = "ON";
}
}
})

