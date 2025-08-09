const userCard =  document.getElementById("userCard");
const loadUser = document.getElementById("loadUser");


function featchUser(){
    userCard.innerHTML = "<p>Loading User...</p>"

    fetch("https://randomuser.me/api/")

    .then(response=>{

        if(!response.ok){
            throw new Error("network respose is not okay");
        }
        return response.json();

       })

    .then((data) =>{
        const user = data.results[0];
        const dob = new Date(user.dob.date);
        const formatDOB = dob.toLocaleDateString('en-In',{
            day:"2-digit",
            month:'short',
            year:'numeric'
        })

        if((user.gender) === 'female'){
        userCard.innerHTML= `
            <img src="${user.picture.large}" alt="User Photo">
            <h2>${user.name.first} ${user.name.last}</h2>
            <p>Email: ${user.email} </p>
            <p>Location: ${user.location.city} , ${user.location.country}</p>
           <p>Date of Birth: ${(formatDOB)} , Age:  ${user.dob.age}</p>
        `;
        }
    })

    .catch(error =>{
        userCard.innerHTML = ` <p> Failed to load user: ${error.message}</p>`
    });


}

featchUser();

loadUser.addEventListener("click", featchUser);