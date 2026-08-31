function Get(){

const API_KEY = "1bff5b2569f13b3a61a69d2ee90dac3f";
let city = document.getElementById("city").value


fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
  .then(res => res.json())
  .then(data => {


    // console.log(data)
    document.getElementById("loc").innerText = `Location: ${data.name}`;
    document.getElementById("temp").innerText = `Temperature: ${data.main.temp} °C`
    document.getElementById("city").value = "";
    
    
  })
  .catch(error => {
    console.log("Error:", error);
  });

}