const createElement = (arr) => {
  const htmlElement = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElement.join(" ");
};
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpener = (status) => {
  if (status == true) {
    document.getElementById("spener").classList.remove("hidden");
    document.getElementById("loadWordContainer").classList.add("hidden");
  } else {
    document.getElementById("loadWordContainer").classList.remove("hidden");
    document.getElementById("spener").classList.add("hidden");
  }
};

const loadData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displaylesson(json.data));
};
const removeActive = () => {
  const allactiveClass = document.querySelectorAll(".remove-active");
  allactiveClass.forEach((btn) => btn.classList.remove("active"));
};

const onLevelWord = (id) => {
  manageSpener(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((wordData) => {
      removeActive();
      const activeBtn = document.getElementById(`lessonBtn-${id}`);
      activeBtn.classList.add("active");
      displayWord(wordData.data);
    });
};

const showDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;

  const res = await fetch(url);
  const details = await res.json();
  displayDetails(details.data);
};

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }
const displayDetails = (data) => {
  console.log(data);
  const displayDetails = document.getElementById("displayDetails");
  displayDetails.innerHTML = `
    <div>
              <h2  class="text-2xl font-semibold font_bangla">${
                data.word
              } ( <i class="fa-solid fa-microphone-lines"></i>:${
    data.pronunciation
  })</h2>
            </div>
            <div>
              <h2 class=" font-semibold">Meaning</h2>
              <p class="font_bangla">${data.meaning}</p>
            </div>
            <div>
              <h2 class=" font-semibold">Example</h2>
              <p class="font_bangla">${data.sentence}</p>
            </div>
            <div>
              <h2 class=" font-semibold">সমার্থক শব্দ গুলো</h2>
              <div>${createElement(data.synonyms)}</div>
            </div>
 
 `;

  document.getElementById("showDetails").showModal();
};

const displayWord = (words) => {
  const loadWordContainer = document.getElementById("loadWordContainer");
  loadWordContainer.innerHTML = "";

  if (words.length === 0) {
    loadWordContainer.innerHTML = ` <div class="col-span-full text-center font_bangla space-y-5 my-7">
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।|</p>
        <h2 class="text-[#292524] text-4xl">নেক্সট Lesson এ যান</h2>

      </div>`;
    manageSpener(false);
    return;
  }
  // console.log(loadWordContainer);
  words.forEach((word) => {
    // console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
         <div class="bg-white p-6 px-11 text-center rounded-lg">
        <h5 class="text-2xl font-bold">${
          word.word ? word.word : "!No word detected!"
        }</h5>
        <p class="my-3 text-xl font-medium">Meaning /Pronounciation</p>
        <p class="font-semibold text-xl text-[#18181B] font_bangla">${
          word.meaning ? word.meaning : "!No meaning detected!"
        } / ${
      word.pronunciation ? word.pronunciation : "!no pronounciation detected!"
    }</p>
        <div class="flex justify-between mt-5">
          <button onclick="showDetails(${
            word.id
          })" class=" cursor-pointer p-3 hover:bg-[#1a90ff80] bg-[#1a91ff1a] rounded-sm"><i class="fa-solid fa-circle-info"></i></i></button>
          <button onclick="pronounceWord('${
            word.word
          }')"  class="cursor-pointer p-3 hover:bg-[#1a91ff80] bg-[#1a91ff1a] rounded-sm"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
        `;
    loadWordContainer.append(card);
  });
  manageSpener(false);
};

const displaylesson = (lessions) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  //   console.log(lessions);

  for (const lesson of lessions) {
    const lessonbtnDiv = document.createElement("div");
    lessonbtnDiv.innerHTML = `
                    <button  id="lessonBtn-${lesson.level_no}" onclick="onLevelWord(${lesson.level_no})" class="btn btn-soft btn-primary remove-active">
                    <i class="fa-solid fa-circle-question"></i>
                     lesson - ${lesson.level_no}</button>
    `;
    levelContainer.append(lessonbtnDiv);
  }
};

loadData();

document.getElementById("btnSearch").addEventListener("click", () => {
  removeActive();
  const inputSearch = document.getElementById("inputSearch");
  const inputValue = inputSearch.value.trim().toLowerCase();
  console.log(inputValue);
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(inputValue)
      );
      displayWord(filterWords);
    });
});
