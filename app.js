let prayerList = document.querySelector(".prayer-list")
let ramadan = document.querySelector(".ramadan")
let input = document.querySelector("input");
let fajar = document.querySelector("#fajar");
let zuhar = document.querySelector("#zuhar");
let asar = document.querySelector("#asar");
let maghrib = document.querySelector("#maghrib");
let ishaa = document.querySelector("#ishaa");
let iftar = document.querySelector("#iftar");
let sehri = document.querySelector("#sehri");
let timerId = "";
input.addEventListener("input",()=>{
   if(input.value == ""){
    prayerList.style.display = "none";
    ramadan.style.display = "none";
   }
   else{
   if(timerId) clearTimeout(timerId)
    timerId = setTimeout(()=>{
    callApi();
    input.setAttribute("readonly",true)
   },1000)
}
 
})

const callApi = async () => {
   if(input.value == "") return
   let BASE_URL = `https://api.aladhan.com/v1/timingsByCity/21-02-2026?city=${input.value}&country=Pakistan&method=1`;
   let response = await fetch(BASE_URL)
   response = await response.json()
   if(response.code == 200){
     setVisibility(response)
   }
}

const setVisibility = (response) => {
 prayerList.style.display = "block"
      ramadan.style.display = "flex"
      fajar.innerText = `${response.data.timings.Fajr} AM`
      zuhar.innerText = `${response.data.timings.Dhuhr} PM`
      asar.innerText = `${response.data.timings.Asr} pM`
      maghrib.innerText = `${response.data.timings.Maghrib} PM`
      ishaa.innerText = `${response.data.timings.Isha} PM`
      sehri.innerText = `${response.data.timings.Imsak} AM`
      iftar.innerText = `${response.data.timings.Maghrib} PM`
      input.removeAttribute("readonly")
}