const cardDate = document.getElementById("date");
const dateTexte = document.createElement("div");
const heureTexte = document.createElement("div");

cardDate.appendChild(dateTexte);
cardDate.appendChild(heureTexte);

dateTexte.classList.add("date-texte");
heureTexte.classList.add("heure-texte");

const card = document.getElementById("temperature");

const iconDiv = document.createElement("div");
iconDiv.id = "meteo-icon";
iconDiv.textContent = "☁️";

const texteDiv = document.createElement("div");
texteDiv.id = "meteo-texte";
texteDiv.textContent = "Nuageux";

const tempDiv = document.createElement("div");
tempDiv.id = "meteo-temp";
tempDiv.textContent = "12°C";

card.appendChild(texteDiv);
card.appendChild(iconDiv);
card.appendChild(tempDiv);

const cardNightDay = document.getElementById("night-day");
const iconDayNight = document.createElement("div");
iconDayNight.id = "day-night-icon";
cardNightDay.appendChild(iconDayNight);

const aiguille = document.querySelector(".boussole-aiguille");

const saintEtienne = {
  lat: 45.4397,
  lon: 4.3872
};



// DATE / HEURE


function afficherDate() {
  const maintenant = new Date();

  const jour = maintenant.getDate().toString().padStart(2, "0");
  const mois = (maintenant.getMonth() + 1).toString().padStart(2, "0");
  const annee = maintenant.getFullYear();

  dateTexte.textContent = `${jour}/${mois}/${annee}`;
}

function afficherHeure() {
  const maintenant = new Date();

  const heures = maintenant.getHours().toString().padStart(2, "0");
  const minutes = maintenant.getMinutes().toString().padStart(2, "0");
  const secondes = maintenant.getSeconds().toString().padStart(2, "0");

  heureTexte.textContent = `${heures}:${minutes}:${secondes}`;
}



// BOUSSOLE
function pointerVersSaintEtienne(latUser, lonUser) {
  const angle = calculerAngleVersSaintEtienne(latUser, lonUser);
}

function degToRad(degres) {
  return degres * Math.PI / 180;
}

function radToDeg(radians) {
  return radians * 180 / Math.PI;
}

function calculerAngleVersSaintEtienne(latUser, lonUser) {
  const lat1 = degToRad(latUser);
  const lat2 = degToRad(saintEtienne.lat);
  const deltaLon = degToRad(saintEtienne.lon - lonUser);

  const y = Math.sin(deltaLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);

  let angle = radToDeg(Math.atan2(y, x));
  angle = (angle + 360) % 360;

  return angle;
}


function getMeteoIcon(code) {

    if (code === 0) {
        return "☀️";
    }

    if (code === 1 || code === 2) {
        return "🌤️";
    }

    if (code === 3) {
        return "☁️";
    }

    if (code === 45 || code === 48) {
        return "🌫️";
    }

    if (code === 51 || code === 53 || code === 55) {
        return "🌦️";
    }

    if (code === 61 || code === 63 || code === 65) {
        return "🌧️";
    }

    if (code === 71 || code === 73 || code === 75) {
        return "❄️";
    }

    if (code === 80 || code === 81 || code === 82) {
        return "🌧️";
    }

    if (code === 95 || code === 96 || code === 99) {
        return "⛈️";
    }

    return "❓";
}
// FETCH METEO


function afficherMeteoSaintEtienne() {
const url = "https://api.open-meteo.com/v1/forecast?latitude=45.4397&longitude=4.3872&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto";  fetch(url)
    .then(reponse => reponse.json())

    .then(data => {

      // ===== METEO =====

      
      const temperature = data.current.temperature_2m;
      const codeMeteo = data.current.weather_code;
      // Etape 1 : aller chercher l'ID (getelement) de la div heure/heure
      const heure = document.getElementById ("parHeure");
      const jour = document.getElementById ("parJour");

      const texteMeteo = document.getElementById("meteo-texte");
      const iconMeteo = document.getElementById("meteo-icon");
      const tempMeteo = document.getElementById("meteo-temp");

      const body = document.body;

      let description = "";
      let icone = "";

      if (codeMeteo === 0) {
        body.style.backgroundImage = "url('./img/sun.jpg')";
        description = "Beau temps";
        icone = "☀️";
      } else if (codeMeteo === 1 || codeMeteo === 2 || codeMeteo === 3) {
        body.style.backgroundImage = "url('./img/cloud.jpg')";
        description = "Nuageux";
        icone = "☁️";
      } else if (codeMeteo >= 51 && codeMeteo <= 67) {
        body.style.backgroundImage = "url('./img/rain.jpg')";
        description = "Pluvieux";
        icone = "🌧️";
      } else if (codeMeteo >= 71 && codeMeteo <= 77) {
        body.style.backgroundImage = "url('./img/snow.jpg')";
        description = "Neige";
        icone = "❄️";
      } else if (codeMeteo >= 80 && codeMeteo <= 82) {
        body.style.backgroundImage = "url('./img/rain.jpg')";
        description = "Averses";
        icone = "🌦️";
      } else if (codeMeteo >= 95) {
        body.style.backgroundImage = "url('./img/thunder.jpg')";
        description = "Orage";
        icone = "⛈️";
      } else {
        body.style.backgroundImage = "url('./img/suncloud.jpg')";
        description = "Temps variable";
        icone = "⛅";
      }

      texteMeteo.textContent = description;
      iconMeteo.textContent = icone;
      tempMeteo.textContent = `${temperature}°C`;
      // Etape 2: faire une boucle sur les 24 prochaines heures, si i<24 continue de tourner, 
      //Enregistrer l'heure dans une variable heureBrute = data.hourly.time[i]
      //crée une variable pour afficher l'heure, utiliser SPLIT (T) sur heureBrute (heureAfficher = heureBrute.split(T)[1]) faire des console.log
      //crée variable temperature = data.hourly.temperature_2m[i]
      // const icon =data.hourly.weather_code[i]
      //Etape 3 : Création des cards : 
      //création de la card (createElement)= const div.createElement 
      //card.inner = afficher  variable : -temperature - icon -heure -heureAfficher
      //Etape 4 : Pousser la card qu'on a crée dans la boucle dans la variable conteneur horraire avec happenChild = conteneur horraire.happenChild ( card )

      // ===== Cards/HEURE =====

      const container = document.getElementById("parHeure");
      for ( let i=0 ; i<24 ; i++){
        const heureBrute =data.hourly.time[i];
        const heureAfficher = heureBrute.split("T")[1];
        const temperature = data.hourly.temperature_2m[i];
        const icon = getMeteoIcon(data.hourly.weather_code[i]);
        
        
        const card = document.createElement("div")
        card.classList.add("card-hour");
        card.innerHTML = `
            <p>${heureAfficher}</p>
            <p>🌡️${temperature}°C</p>
            <p>${icon}</p>
          `;
          container.appendChild(card);
      }


      // ===== CARD/JOUR =====

      const containerJour = document.getElementById("parJour");
      for (let i=0 ; i< 7 ;i++){
        const afficherJour = data.daily.time[i];
        const tempMax = data.daily.temperature_2m_max[i];
        const tempMin = data.daily.temperature_2m_min[i];
        const iconDay = getMeteoIcon(data.daily.weather_code[i]);

        const card = document.createElement ("div");
        card.classList.add ("card-day");
        card.innerHTML = `
          <p>${afficherJour}</p>
          <p>${iconDay}</p>
          <p>🌡️${tempMax}°C</p>
          <p>${tempMin}°C</p>
        `

        containerJour.appendChild(card);
     }
      // ===== JOUR / NUIT =====
      const lever = new Date(data.daily.sunrise[0]);
      const coucher = new Date(data.daily.sunset[0]);
      const maintenant = new Date();

      const iconJourNuit = document.getElementById("day-night-icon");

      if (maintenant >= lever && maintenant <= coucher) {
        iconJourNuit.textContent = "☀️";
      } else {
        iconJourNuit.textContent = "🌙";
      }
      
      // ===== CARD / HEURE =====
      
    })
    .catch(erreur => {
      console.error("Erreur météo :", erreur);
      document.getElementById("meteo-texte").textContent = "Impossible de charger la météo";
    });
}



// LANCEMENT


afficherDate();
afficherHeure();
setInterval(afficherHeure, 1000);
pointerVersSaintEtienne();
afficherMeteoSaintEtienne();
