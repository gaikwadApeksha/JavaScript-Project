const form = document.querySelector("form");
const resultDiv = document.querySelector(".result"); //select di
const recentBtn = document.getElementById("recentBtn"); //recent button
const recentDiv = document.getElementById("recent"); //select div

let recentSearches = []; //store previous words
console.log(recentSearches)

//form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  getWordInfo(form.elements[0].value);
  addToRecent(form.elements[0].value);
});

//dictionary fetch

const getWordInfo = async (word) => {
  console.log(word);
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );
    const data = await response.json(); //passing data through json
    console.log(data);
    
    console.log(data[0].word);
    console.log(data[0].meanings[0].partOfSpeech);
    console.log(data[0].phonetics[0].text);
    console.log(data[0].meanings[0].definitions[0].definition);
    console.log(data[0].meanings[0].definitions[0].example);
    console.log(data[0].meanings[0].synonyms);
    console.log(data[0]?.phonetics[0]?.audio);

    //output div

    resultDiv.innerHTML = `<div> 
    <h2><strong>Word :</strong> ${data[0]?.word || data[1]?.word}</h2> 
    <p class="partofspeech"><i>${
      data[0]?.meanings[0]?.partOfSpeech || data[1]?.meanings[0]?.partOfSpeech
    }</i></p> 
     <p> ${data[0]?.phonetics[0]?.text || data[0]?.phonetics[1]?.text}</p>
      <p>
       <audio controls>
       <source src="${
         data[0]?.phonetics[0]?.audio ||
         data[0]?.phonetics[1]?.audio ||
         data[0]?.phonetics[2]?.audio
       }" type="audio/mp3">
       </audio>   
     </p>
     <p><strong>Meaning:</strong> ${
       data[0]?.meanings[0]?.definitions[0]?.definition ||
       data[0]?.meanings[0]?.definitions[1]?.definition ||
       data[0]?.meanings[0]?.definitions[2]?.definition
     }</p>

     <p><strong>Example:</strong>${
       data[0]?.meanings[0]?.definitions[0]?.example ||
       data[0]?.meanings[0]?.definitions[1]?.example ||
       data[0]?.meanings[0]?.definitions[2]?.example ||
       " "
     }</p>
     <p><strong>Synonyms :</strong> </p>
     </div>`;
    //if synonyms is not there in array
    if (data[0].meanings[0].synonyms.length === 0) {
      resultDiv.innerHTML += `<span> Not Found 😞</span>`;
    } else {
      for (let i = 0; i < data[0].meanings[0].synonyms.length; i++) {
        resultDiv.innerHTML += `<li>${data[0].meanings[0].synonyms[i]}</li>`;
      }
    }
    resultDiv.innerHTML += `<div><a href="${data[0].sourceUrls}" target="_blank">Read More</a></div>`;
  } catch (error) {
    resultDiv.innerHTML = `<p>Sorry ,the world could not be found 😥 </p>`;
  }
};

//add to recent
function addToRecent(word) {
  if (!recentSearches.includes(word)) {
    recentSearches.unshift(word); //add from begin
    if (recentSearches.length > 5) {
      recentSearches.pop(); // keep only 5
    }
  }
}

// show recent searches after click
recentBtn.addEventListener("click", () => {
  recentDiv.innerHTML = "<h3>Recent Searches:</h3>";
  if (recentSearches.length === 0) {
    recentDiv.innerHTML = "<p>No Recent Searches</p>";
  } else {
    const ul = document.createElement("ul");
    recentSearches.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      li.style.cursor = "pointer";
      li.onclick = () => getWordInfo(word); //click to search again
      ul.appendChild(li);
    });
    recentDiv.appendChild(ul);
  }
});
