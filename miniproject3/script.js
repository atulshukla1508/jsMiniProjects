const result = document.getElementById("result"); 
const rephraseBtn = document.getElementById("rephraseBtn");

rephraseBtn.addEventListener("click", () => {
    const sentence = document.getElementById("inputText").value.trim();
    
    if (!sentence) {
        result.innerHTML = "<p>Kindly enter any sentence</p>";
        return;
    }

    result.innerHTML = "<p>Paraphrasing your sentence...</p>";

    fetch("https://api-inference.huggingface.co/models/Vamsi/T5_Paraphrase_Paws", {
        method: "POST",
        headers: {
            "Authorization": "Bearer hf_asdQWErtyu12345XYZ", // Your Hugging Face API key
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            inputs: sentence
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to connect to AI model");
        }
        return response.json();
    })
    .then(data => {
        // Hugging Face returns an array of objects with `generated_text`
        if (data && data[0] && data[0].generated_text) {
            result.innerHTML = `<p>${data[0].generated_text}</p>`;
        } else {
            result.innerHTML = `<p>Unexpected response format</p>`;
        }
    })
    .catch(error => {
        result.innerHTML = `<p>${error.message}</p>`;
    });
});
