function Roll_Dice() {
    let output = document.querySelector(".output").innerHTML
    let output1 = document.querySelector(".output1").innerHTML
    
     let num = Math.round(Math.random() * 6)
     let num2 = Math.round(Math.random() * 6)

     console.log(num);
     console.log(num2);

     if(num == 1){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-1-fill"></i>`
     }
     else if(num == 2){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-2-fill"></i>`
     }
     else if(num == 3){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-3-fill"></i>`
     }
     else if(num == 4){
        document.querySelector(".output").innerHTML= `<i class="bi bi-dice-4-fill"></i>`
     }
     else if(num == 5){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-5-fill"></i>`
     }
     else if(num == 6){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-6-fill"></i>`
     }

     if(num2 == 1){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-1-fill"></i>`
     }
     else if(num2 == 2){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-2-fill"></i>`
     }
     else if(num2 == 3){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-3-fill"></i>`
     }
     else if(num2 == 4){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-4-fill"></i>`
     }
     else if(num2 == 5){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-5-fill"></i>`
     }
     else if(num2 == 6){
      document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-6-fill"></i>`
     }
     
     document.getElementById('audio').play().innerHTML
}




function Roll_Dice_1(){
   let output = document.querySelector(".output").innerHTML
    let num = Math.round(Math.random() * 6)

     console.log(num);

     if(num == 1){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-1-fill"></i>`
     }
     else if(num == 2){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-2-fill"></i>`
     }
     else if(num == 3){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-3-fill"></i>`
     }
     else if(num == 4){
        document.querySelector(".output").innerHTML= `<i class="bi bi-dice-4-fill"></i>`
     }
     else if(num == 5){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-5-fill"></i>`
     }
     else if(num == 6){
        document.querySelector(".output").innerHTML = `<i class="bi bi-dice-6-fill"></i>`
     }

       document.getElementById('audio1').play().innerHTML

}




function Roll_Dice_2(){
   let output1 = document.querySelector(".output1").innerHTML
    let num2 = Math.round(Math.random() * 6)

     console.log(num2);

     if(num2 == 1){
        document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-1-fill"></i>`
     }
     else if(num2 == 2){
        document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-2-fill"></i>`
     }
     else if(num2 == 3){
        document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-3-fill"></i>`
     }
     else if(num2 == 4){
        document.querySelector(".output1").innerHTML= `<i class="bi bi-dice-4-fill"></i>`
     }
     else if(num2 == 5){
        document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-5-fill"></i>`
     }
     else if(num2 == 6){
        document.querySelector(".output1").innerHTML = `<i class="bi bi-dice-6-fill"></i>`
     }

       document.getElementById('audio1').play().innerHTML
       

}


