const CreateElement=(ar)=>{
    const element=ar.map((el)  => `<span class="btn">${el}</span>`)
    return (element.join(" "));
};  
//  spinner 
const manageSpinner=(status)=>{
    if(status==true)
    {
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    }else{
         document.getElementById("spinner").classList.add("hidden")
        document.getElementById("word-container").classList.remove("hidden")

    }
}

const loadLesson = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all') //promise of response
        .then(res => res.json())
        .then(json => displayLesson(json.data));
}

const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeACtivebtn()  //remove all active class
              
            const clickbtn=document.getElementById(`lesson-btn-${id}`);
            // console.log(clickbtn)
            clickbtn.classList.add("active"); //add only selected button


            displayLevelWords(data.data)
        })

       


}
 // for button clicking bg color
        const removeACtivebtn=()=>{

            
            const lessonButton=document.querySelectorAll(".lesson-btn");
            lessonButton.forEach((btn)=>{
                btn.classList.remove("active");
            })
        }
loadLesson()

//word  details 

const loadWordDetail=async (id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`;
    // console.log(url)
    const res=await fetch(url);
    const details=await res.json();
    wordDetails(details.data);
}
// display wor details
const wordDetails=(word)=>
{
    const detailsBox=document.getElementById("details-container");
     detailsBox.innerHTML=`
      <div id="details-container" class="space-y-5">
                <div>
                    <h2 class="font-bold">${word.word} (<span><i class="fa-solid fa-microphone-lines"></i></span>: ${word.pronunciation})</h2>
                </div>
                <div>
                    <p class="font-bold">meaning</p>
                    <p> ${word.meaning}</p>
                </div>
                <div>
                    <p class="font-semibold text-xl">Example</p>
                    <p class="">${word.sentence}</p>

                </div>
                <div>
                    <p class="font-bold">সমার্থক শব্দ গুলো</p>
                    <div class="">
                    ${CreateElement(word.synonyms)}
                    </div>
                </div>

            </div>`
    document.getElementById("my_modal_5").showModal();

}
//  sybonyms details



const displayLevelWords = (words) => {
    // console.log(`${words.id}`)
    // 1. get the container and Empty
    const wordContainer= document.getElementById('word-container');
    wordContainer.innerHTML=``
    const l=words.length;
      if(l==0)
      {
          
           wordContainer.innerHTML=`
           
      <div class="text-center col-span-3 my-8">
           <img class="mx-auto" src="assets/alert-error.png" alt="">
        <p class="mb-4 text-xl font-medium text-gray-400 font-bangla ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h1 class="font-semibold text-4xl text-gray-600">নেক্সট Lesson এ যান</h1>
      </div>
           
           `
   

    //    wordContainer.append(card)
           manageSpinner(false);
       return;
       
      }

     // 2. get every word
     words.forEach((word)=>{

         // 3. create element 
         const card=document.createElement('div');
         card.innerHTML=`
         
          <div class="bg-white rounded-md text-center px-5 py-10 shadow-sm space-y-4">
        <p class=" font-bold text-2xl ">${word.word ?word.word:"Word  not found"}</p>
        <p class="mb-2 font-semibold">Meaning /Pronounciation</p>
        <p class=" font-bold text-2xl  font-bangla ">"${word.meaning ?word.meaning :"অর্থ খুজে পাওয়া যায়নি"}"</p>

        <div class="flex justify-between items-center">

            <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF90]"><i class="fa-solid fa-circle-info"></i></button>
            <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF90]"><i class="fa-solid fa-volume-high"></i></button>
        </div>

    </div>
         `
        
          wordContainer.append(card)
        


     })
    

    manageSpinner(false);


}

const displayLesson = (lessons) => {
    // 1. get the container and Empty
    const levelContainer = document.getElementById("level-container");

    levelContainer.innerHTML = ` `;
    // 2. get every lesson
    for (const lesson of lessons) {
        // 3. create element 
        let btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
          <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})"class="btn btn-outline btn-primary lesson-btn">
          <i class="fa-solid fa-book-open"></i>lesson - ${lesson.level_no}
          </button>
          
         `
        // 4. append to container 
        levelContainer.append(btnDiv);

    }




}


document.getElementById("btn-search").addEventListener("click",()=>{
    removeACtivebtn();
    const input = document.getElementById("input-search");
    const  searchValue=input.value.trim().toLowerCase();
    console.log(searchValue);

    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res=>res.json())
    .then(data=>{
        const ALlWords=data.data;
        const filterword=ALlWords.filter(word=>word.word.toLowerCase().includes(searchValue))
        displayLevelWords(filterword);

    })

})


