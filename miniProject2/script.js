    const btnGetJoke = document.getElementById("getJoke");
    const jokeCard = document.getElementById('jokeCard');

    function getJoke(){

        jokeCard.innerHTML= '<p> Loading Joke...</p>'

        fetch("https://v2.jokeapi.dev/joke/Any?type=single")
        .then(response =>{
            if(!response.ok){
                throw new Error("failed to featch JOKE!! oops appology");
            }

            return response.json();
        })
        .then((data)=>{
            
            jokeCard.innerHTML = `<p>${data.joke}</p>`
    })

    .catch(error =>{
        jokeCard.innerHTML= `<p>${error.message}</p>`;
    })

    };


    getJoke();

    btnGetJoke.addEventListener("click", getJoke);