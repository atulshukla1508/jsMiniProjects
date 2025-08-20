const butn = document.querySelectorAll('button');
const body = document.querySelector('body');
const div1 = document.querySelector('#div1');

butn.forEach(function(button) {
    button.addEventListener("click", function(e) {
        
         body.style.backgroundColor = e.target.className;
         div1.style.backgroundColor= e.target.className;
    });
});
