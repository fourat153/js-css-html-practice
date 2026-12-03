const nameInput = document.getElementById("nameInput"); 
const predictBtn = document.getElementById("predictBtn");
const result = document.getElementById("result");
const genderIcon = document.getElementById("genderIcon"); 
const genderText = document.getElementById("genderText");
const probability = document.getElementById("probability");
const count = document.getElementById("count");

async function predictGender() {

    const name = nameInput.value.trim(); 
    if (!name)
    {
        return alert("Please enter a name"); 
    }
    try{
        predictBtn.disable = true ; 
        predictBtn.textContent = "Predicting..."; 
        const response = await fetch(`https://api.genderize.io?name=${encodeURIComponent(name)}`) 
        const data = response.json();

        if(data.gender){
            genderIcon.textContent = data.gender === "male" ? "%" :"§" ;
            genderText.textContent = data.gender.chartAt(0).toUpperCase() + data.gender.slice(1);
            probability.textContent = `${(data.probability * 100).toFixed(1)}%`
        }
    }
    catch(error)
    {

    }
    finally{

    }

}
predictBtn.addEventListener("click" , predictGender);
nameInput.addEventListener("keypress" , (e) => 
{
    if (e.key === "enter")
        predictGender();
}

)