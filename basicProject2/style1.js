const form = document.querySelector('form');
//console.log(form);

form.addEventListener("submit" , function(e)
{
 e.preventDefault();
    const height= parseInt(document.getElementById("Height").value);
    const weight= parseInt(document.getElementById("Weight").value);
   
    const result = document.querySelector("#Result");
    const weightGuide = document.querySelector("#weight-guide");

    if(height ==='' || height <0 || isNaN(height)){
        result.innerHTML= `Please enter a valid height ${height}`;
    }else if(weight ==='' || weight <0 || isNaN(weight)){
        result.innerHTML= `Please enter a valid height ${weight}`;
    }else{

const bmi = (weight / ((height * height) / 10000)).toFixed(2);
       result.innerHTML = `Result:  ${bmi}`;
       if(bmi<18.6)
       {
                weightGuide.innerHTML= ` Under weight ${bmi}`; 
       }else if(bmi>=18.6 && bmi< 24.9)
       {
                weightGuide.innerHTML= ` Normal weight ${bmi}`; 
       }else {
                weightGuide.innerHTML= ` Overweight weight ${bmi}`; 
       }
    }

   


});
