// WRITE YOUR JS CODE HERE
"use strict";
let imgToday = document.querySelector(".imgToday");
let paragraphImg = document.querySelector(".paragraphImg");
let imgTitle = document.querySelector(".imgTitle");
let imgDate = document.querySelectorAll(".imgDate");
let mediaType = document.querySelector(".mediaType");
let todaySection = document.querySelector("#today-in-space");
let planets = document.querySelector("#planets");
let launches = document.querySelector("#launches");
let imgLaunches1 = document.querySelector(".imgLaunches1");
const placeholders = document.querySelectorAll(".placeholderNoImg");
let countryImgLaunches1 = document.querySelector(".countryImgLaunches1");
let locationImgLaunches1 = document.querySelector(".locationImgLaunches1");
let titleImgLaunches1 = document.querySelector(".titleImgLaunches1");
let imgLaunches0 = document.querySelector(".imgLaunches0");
let countryImgLaunches0 = document.querySelector(".countryImgLaunches0");
let locationImgLaunches0 = document.querySelector(".locationImgLaunches0");
let titleImgLaunches0 = document.querySelector(".titleImgLaunches0");
let Loading = document.querySelector("#apod-loading");
let todayNav = document.querySelector(".todayNav");
let launchesNav = document.querySelector(".launchesNav");
let planetsNav = document.querySelector(".planetsNav");
let loadDataBtn = document.querySelector("#load-date-btn");

let imgLaunches2 = document.querySelector(".imgLaunches2");
let countryImgLaunches2 = document.querySelector(".countryImgLaunches2");
let locationImgLaunches2 = document.querySelector(".locationImgLaunches2");
let titleImgLaunches2 = document.querySelector(".titleImgLaunches2");
let dateImgLaunches2 = document.querySelector(".dateImgLaunches2");
let typeImgLaunches2 = document.querySelector(".typeImgLaunches2");

let imgLaunches3 = document.querySelector(".imgLaunches3");
let countryImgLaunches3 = document.querySelector(".countryImgLaunches3");
let locationImgLaunches3 = document.querySelector(".locationImgLaunches3");
let titleImgLaunches3 = document.querySelector(".titleImgLaunches3");
let dateImgLaunches3 = document.querySelector(".dateImgLaunches3");
let typeImgLaunches3 = document.querySelector(".typeImgLaunches3");

let imgLaunches4 = document.querySelector(".imgLaunches4");
let countryImgLaunches4 = document.querySelector(".countryImgLaunches4");
let locationImgLaunches4 = document.querySelector(".locationImgLaunches4");
let titleImgLaunches4 = document.querySelector(".titleImgLaunches4");
let dateImgLaunches4 = document.querySelector(".dateImgLaunches4");
let typeImgLaunches4 = document.querySelector(".typeImgLaunches4");

let imgLaunches5 = document.querySelector(".imgLaunches5");
let countryImgLaunches5 = document.querySelector(".countryImgLaunches5");
let locationImgLaunches5 = document.querySelector(".locationImgLaunches5");
let titleImgLaunches5 = document.querySelector(".titleImgLaunches5");
let dateImgLaunches5 = document.querySelector(".dateImgLaunches5");
let typeImgLaunches5 = document.querySelector(".typeImgLaunches5");

let imgLaunches6 = document.querySelector(".imgLaunches6");
let countryImgLaunches6 = document.querySelector(".countryImgLaunches6");
let locationImgLaunches6 = document.querySelector(".locationImgLaunches6");
let titleImgLaunches6 = document.querySelector(".titleImgLaunches6");
let dateImgLaunches6 = document.querySelector(".dateImgLaunches6");
let typeImgLaunches6 = document.querySelector(".typeImgLaunches6");

let imgLaunches7 = document.querySelector(".imgLaunches7");
let countryImgLaunches7 = document.querySelector(".countryImgLaunches7");
let locationImgLaunches7 = document.querySelector(".locationImgLaunches7");
let titleImgLaunches7 = document.querySelector(".titleImgLaunches7");
let dateImgLaunches7 = document.querySelector(".dateImgLaunches7");
let typeImgLaunches7 = document.querySelector(".typeImgLaunches7");

let imgLaunches8 = document.querySelector(".imgLaunches8");
let countryImgLaunches8 = document.querySelector(".countryImgLaunches8");
let locationImgLaunches8 = document.querySelector(".locationImgLaunches8");
let titleImgLaunches8 = document.querySelector(".titleImgLaunches8");
let dateImgLaunches8 = document.querySelector(".dateImgLaunches8");
let typeImgLaunches8 = document.querySelector(".typeImgLaunches8");

let imgLaunches9 = document.querySelector(".imgLaunches9");
let countryImgLaunches9 = document.querySelector(".countryImgLaunches9");
let locationImgLaunches9 = document.querySelector(".locationImgLaunches9");
let titleImgLaunches9 = document.querySelector(".titleImgLaunches9");
let dateImgLaunches9 = document.querySelector(".dateImgLaunches9");
let typeImgLaunches9 = document.querySelector(".typeImgLaunches9");

// planets section variables
let mercury = document.querySelector("[data-planet-id='mercury']");
let venus = document.querySelector("[data-planet-id='venus']");
let earth = document.querySelector("[data-planet-id='earth']");
let mars = document.querySelector("[data-planet-id='mars']");
let jupiter = document.querySelector("[data-planet-id='jupiter']");
let saturn = document.querySelector("[data-planet-id='saturn']");
let uranus = document.querySelector("[data-planet-id='uranus']");
let neptune = document.querySelector("[data-planet-id='neptune']");
// planets section selected planet variables
let planetDetailImage = document.querySelector("#planet-detail-image");
let planetDetailName = document.querySelector("#planet-detail-name");
let planetDetailDescription = document.querySelector(
  "#planet-detail-description",
);
let planetDistance = document.querySelector("#planet-distance");
let planetRadius = document.querySelector("#planet-radius");
let planetMass = document.querySelector("#planet-mass");
let planetDensity = document.querySelector("#planet-density");
let planetOrbitalPeriod = document.querySelector("#planet-orbital-period");
let planetRotation = document.querySelector("#planet-rotation");
let planetMoons = document.querySelector("#planet-moons");
let planetGravity = document.querySelector("#planet-gravity");
let planetDiscoverer = document.querySelector("#planet-discoverer");
let planetDiscoveryDate = document.querySelector("#planet-discovery-date");
let planetBodyType = document.querySelector("#planet-body-type");
let planetVolume = document.querySelector("#planet-volume");
let planetFacts1 = document.querySelector("#facts1");
let planetFacts2 = document.querySelector("#facts2");
let planetFacts3 = document.querySelector("#facts3");
let planetFacts4 = document.querySelector("#facts4");
let planetPerihelion = document.querySelector("#planet-perihelion");
let planetAphelion = document.querySelector("#planet-aphelion");
let planetEccentricity = document.querySelector("#planet-eccentricity");
let planetInclination = document.querySelector("#planet-inclination");
let planetAxialTilt = document.querySelector("#planet-axial-tilt");
let planetTemp = document.querySelector("#planet-temp");
let planetEscape = document.querySelector("#planet-escape");

let distanceTableMercury = document.querySelector("#distanceTableMercury");
let diameterTableMercury = document.querySelector("#diameterTableMercury");
let massTableMercury = document.querySelector("#massTableMercury");
let orbitalTableMercury = document.querySelector("#orbitalTableMercury");
let moonsTableMercury = document.querySelector("#moonsTableMercury");
let typeTableMercury = document.querySelector("#typeTableMercury");

let distanceTableVenus = document.querySelector("#distanceTableVenus");
let diameterTableVenus = document.querySelector("#diameterTableVenus");
let massTableVenus = document.querySelector("#massTableVenus");
let orbitalTableVenus = document.querySelector("#orbitalTableVenus");
let moonsTableVenus = document.querySelector("#moonsTableVenus");
let typeTableVenus = document.querySelector("#typeTableVenus");

let distanceTableEarth = document.querySelector("#distanceTableEarth");
let diameterTableEarth = document.querySelector("#diameterTableEarth");
let massTableEarth = document.querySelector("#massTableEarth");
let orbitalTableEarth = document.querySelector("#orbitalTableEarth");
let moonsTableEarth = document.querySelector("#moonsTableEarth");
let typeTableEarth = document.querySelector("#typeTableEarth");

let distanceTableMars = document.querySelector("#distanceTableMars");
let diameterTableMars = document.querySelector("#diameterTableMars");
let massTableMars = document.querySelector("#massTableMars");
let orbitalTableMars = document.querySelector("#orbitalTableMars");
let moonsTableMars = document.querySelector("#moonsTableMars");
let typeTableMars = document.querySelector("#typeTableMars");

let distanceTableJupiter = document.querySelector("#distanceTableJupiter");
let diameterTableJupiter = document.querySelector("#diameterTableJupiter");
let massTableJupiter = document.querySelector("#massTableJupiter");
let orbitalTableJupiter = document.querySelector("#orbitalTableJupiter");
let moonsTableJupiter = document.querySelector("#moonsTableJupiter");
let typeTableJupiter = document.querySelector("#typeTableJupiter");

let distanceTableSaturn = document.querySelector("#distanceTableSaturn");
let diameterTableSaturn = document.querySelector("#diameterTableSaturn");
let massTableSaturn = document.querySelector("#massTableSaturn");
let orbitalTableSaturn = document.querySelector("#orbitalTableSaturn");
let moonsTableSaturn = document.querySelector("#moonsTableSaturn");
let typeTableSaturn = document.querySelector("#typeTableSaturn");

let distanceTableUranus = document.querySelector("#distanceTableUranus");
let diameterTableUranus = document.querySelector("#diameterTableUranus");
let massTableUranus = document.querySelector("#massTableUranus");
let orbitalTableUranus = document.querySelector("#orbitalTableUranus");
let moonsTableUranus = document.querySelector("#moonsTableUranus");
let typeTableUranus = document.querySelector("#typeTableUranus");

let distanceTableNeptune = document.querySelector("#distanceTableNeptune");
let diameterTableNeptune = document.querySelector("#diameterTableNeptune");
let massTableNeptune = document.querySelector("#massTableNeptune");
let orbitalTableNeptune = document.querySelector("#orbitalTableNeptune");
let moonsTableNeptune = document.querySelector("#moonsTableNeptune");
let typeTableNeptune = document.querySelector("#typeTableNeptune");

let launchesArray = [];
let planetsArray = [];
let dataAbode = {};

getTodayAbode();
getLaunches();
getPlanetDetails();

//  async functions
async function getTodayAbode() {
  loaderScreen(true);
  try {
    const response = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=ZGFuukOFulqhPXSGaJhq68TLevBqqNyhcS7YHS9w",
    );
    dataAbode = await response.json();
    imgToday.src = dataAbode.url;
    paragraphImg.textContent = dataAbode.explanation;
    imgTitle.textContent = dataAbode.title;
    imgDate.textContent = dataAbode.date;
    mediaType.textContent = dataAbode.media_type;

    console.log(dataAbode);
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    loaderScreen(false);
  }
}
loadDataBtn.addEventListener("click", () => {
  imgToday.src = "";

  paragraphImg.textContent = "";

  imgTitle.textContent = "";

  imgDate.textContent = "";

  mediaType.textContent = "";
  getTodayAbode();
});
async function getLaunches() {
  try {
    const response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    const result = await response.json();
    launchesArray = result.results;

    console.log(launchesArray);
    launchesArray.length === 0
      ? placeholders.forEach((placeholder) =>
          placeholder.classList.remove("hidden"),
        )
      : showLaunches();
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
function showLaunches() {
  imgLaunches1.src = launchesArray[0].image?.image_url || "";
  imgLaunches1.alt = launchesArray[0].name;
  locationImgLaunches1.textContent = launchesArray[0].pad.location.name;
  countryImgLaunches1.textContent = launchesArray[0].pad.country.name;
  titleImgLaunches1.textContent = launchesArray[0].name;

  imgLaunches2.src =
    launchesArray[0].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";
  imgLaunches2.alt = launchesArray[0].name;
  //   locationImgLaunches2.textContent = launchesArray[0].pad.location.name;
  countryImgLaunches2.textContent = launchesArray[0].pad.country.name;
  titleImgLaunches2.textContent = launchesArray[0].name;
  dateImgLaunches2.textContent = launchesArray[0].net;

  imgLaunches3.src =
    launchesArray[1].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";
  imgLaunches3.alt = launchesArray[1].name;
  //   locationImgLaunches3.textContent = launchesArray[1].pad.location.name;
  countryImgLaunches3.textContent = launchesArray[1].pad.country.name;
  titleImgLaunches3.textContent = launchesArray[1].name;
  //   dateImgLaunches3.textContent = launchesArray[1].net;

  imgLaunches4.src =
    launchesArray[2].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches4.alt = launchesArray[2].name;
  //   locationImgLaunches4.textContent = launchesArray[2].pad.location.name;
  countryImgLaunches4.textContent = launchesArray[2].pad.country.name;
  titleImgLaunches4.textContent = launchesArray[2].name;
  //   dateImgLaunches4.textContent = launchesArray[2].net;

  imgLaunches5.src =
    launchesArray[3].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches5.alt = launchesArray[3].name;
  //   locationImgLaunches5.textContent = launchesArray[3].pad.location.name;
  countryImgLaunches5.textContent = launchesArray[3].pad.country.name;
  titleImgLaunches5.textContent = launchesArray[3].name;
  //   dateImgLaunches5.textContent = launchesArray[3].net;

  imgLaunches6.src =
    launchesArray[4].image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches6.alt = launchesArray[4].name;
  //   locationImgLaunches6.textContent = launchesArray[4].pad.location.name;
  countryImgLaunches6.textContent = launchesArray[4].pad.country.name;
  titleImgLaunches6.textContent = launchesArray[4].name;
  //   dateImgLaunches6.textContent = launchesArray[4].net;

  imgLaunches7.src =
    launchesArray[5].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches7.alt = launchesArray[5].name;
  //   locationImgLaunches7.textContent = launchesArray[5].pad.location.name;
  countryImgLaunches7.textContent = launchesArray[5].pad.country.name;
  titleImgLaunches7.textContent = launchesArray[5].name;
  //   dateImgLaunches7.textContent = launchesArray[5].net;

  imgLaunches8.src =
    launchesArray[6].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches8.alt = launchesArray[6].name;
  //   locationImgLaunches8.textContent = launchesArray[6].pad.location.name;
  countryImgLaunches8.textContent = launchesArray[6].pad.country.name;
  titleImgLaunches8.textContent = launchesArray[6].name;
  //   dateImgLaunches8.textContent = launchesArray[6].net;

  imgLaunches9.src =
    launchesArray[7].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";

  imgLaunches9.alt = launchesArray[7].name;
  //   locationImgLaunches9.textContent = launchesArray[7].pad.location.name;
  countryImgLaunches9.textContent = launchesArray[7].pad.country.name;
  titleImgLaunches9.textContent = launchesArray[7].name;
  imgLaunches0.src =
    launchesArray[8].pad.image?.image_url ||
    "./assets/images/launch-placeholder.png";
  imgLaunches0.alt = launchesArray[8].name;
  locationImgLaunches0.textContent = launchesArray[8].pad.location.name;
  countryImgLaunches0.textContent = launchesArray[8].pad.country.name;
  titleImgLaunches0.textContent = launchesArray[8].name;
}

// for transition between sections <* ` - ` *>
function displayLaunches() {
  todaySection.classList.add("hidden");
  planets.classList.add("hidden");
  launches.classList.remove("hidden");
  launchesNav.classList.add("active");
  planetsNav.classList.remove("active");
  todayNav.classList.remove("active");
}
function displayPlanets() {
  todaySection.classList.add("hidden");
  planets.classList.remove("hidden");
  launches.classList.add("hidden");
  launchesNav.classList.remove("active");
  todayNav.classList.remove("active");
  planetsNav.classList.add("active");
}
function displayTodaySection() {
  todaySection.classList.remove("hidden");
  planets.classList.add("hidden");
  launches.classList.add("hidden");
  planetsNav.classList.remove("active");
  launchesNav.classList.remove("active");
  todayNav.classList.add("active");
}

// planets section functions
function loaderScreen(isLoading) {
  if (isLoading) {
    Loading.classList.remove("hidden");
    imgToday.classList.add("hidden");
  } else {
    Loading.classList.add("hidden");
    imgToday.classList.remove("hidden");
  }
}
async function getPlanetDetails() {
  try {
    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    const data = await response.json();
    planetsArray = data.bodies;
    console.log(planetsArray);
    displayPlanetDetails();
  } catch (error) {
    console.error("Error fetching planet details:", error);
  }
}
mercury.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[4].image;
  planetDetailName.textContent = planetsArray[4].englishName;
  planetDetailDescription.textContent = planetsArray[4].description;
  planetDistance.textContent = `${planetsArray[4].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[4].meanRadius} km`;
  planetMass.textContent = `${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[4].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[4].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[4].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[4].moons
    ? planetsArray[4].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[4].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[4].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[4].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[4].bodyType;
  planetVolume.textContent = `${planetsArray[4].vol.volValue} x10^${planetsArray[4].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[4].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[4].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[4].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[4].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[4].aphelion} km`;
  planetEccentricity.textContent = planetsArray[4].eccentricity;
  planetInclination.textContent = `${planetsArray[4].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[4].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[4].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[4].escape} m/s`;
});
venus.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[7].image;
  planetDetailName.textContent = planetsArray[7].englishName;
  planetDetailDescription.textContent = planetsArray[7].description;
  planetDistance.textContent = `${planetsArray[7].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[7].meanRadius} km`;
  planetMass.textContent = `${planetsArray[7].mass.massValue} x10^${planetsArray[7].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[7].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[7].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[7].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[7].moons
    ? planetsArray[7].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[7].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[7].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[7].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[7].bodyType;
  planetVolume.textContent = `${planetsArray[7].vol.volValue} x10^${planetsArray[7].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[7].mass.massValue} x10^${planetsArray[7].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[7].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[7].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[7].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[7].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[7].aphelion} km`;
  planetEccentricity.textContent = planetsArray[7].eccentricity;
  planetInclination.textContent = `${planetsArray[7].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[7].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[7].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[7].escape} m/s`;
});
earth.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[6].image;
  planetDetailName.textContent = planetsArray[6].englishName;
  planetDetailDescription.textContent = planetsArray[6].description;
  planetDistance.textContent = `${planetsArray[6].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[6].meanRadius} km`;
  planetMass.textContent = `${planetsArray[6].mass.massValue} x10^${planetsArray[6].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[6].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[6].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[6].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[6].moons
    ? planetsArray[6].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[6].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[6].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[6].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[6].bodyType;
  planetVolume.textContent = `${planetsArray[6].vol.volValue} x10^${planetsArray[6].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[6].mass.massValue} x10^${planetsArray[6].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[6].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[6].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[6].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[6].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[6].aphelion} km`;
  planetEccentricity.textContent = planetsArray[6].eccentricity;
  planetInclination.textContent = `${planetsArray[6].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[6].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[6].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[6].escape} m/s`;
});
mars.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[3].image;
  planetDetailName.textContent = planetsArray[3].englishName;
  planetDetailDescription.textContent = planetsArray[3].description;
  planetDistance.textContent = `${planetsArray[3].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[3].meanRadius} km`;
  planetMass.textContent = `${planetsArray[3].mass.massValue} x10^${planetsArray[3].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[3].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[3].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[3].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[3].moons
    ? planetsArray[3].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[3].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[3].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[3].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[3].bodyType;
  planetVolume.textContent = `${planetsArray[3].vol.volValue} x10^${planetsArray[3].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[3].mass.massValue} x10^${planetsArray[3].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[3].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[3].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[3].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[3].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[3].aphelion} km`;
  planetEccentricity.textContent = planetsArray[3].eccentricity;
  planetInclination.textContent = `${planetsArray[3].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[3].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[3].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[3].escape} m/s`;
});
jupiter.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[2].image;
  planetDetailName.textContent = planetsArray[2].englishName;
  planetDetailDescription.textContent = planetsArray[2].description;
  planetDistance.textContent = `${planetsArray[2].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[2].meanRadius} km`;
  planetMass.textContent = `${planetsArray[2].mass.massValue} x10^${planetsArray[2].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[2].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[2].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[2].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[2].moons
    ? planetsArray[2].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[2].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[2].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[2].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[2].bodyType;
  planetVolume.textContent = `${planetsArray[2].vol.volValue} x10^${planetsArray[2].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[2].mass.massValue} x10^${planetsArray[2].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[2].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[2].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[2].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[2].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[2].aphelion} km`;
  planetEccentricity.textContent = planetsArray[2].eccentricity;
  planetInclination.textContent = `${planetsArray[2].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[2].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[2].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[2].escape} m/s`;
});
saturn.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[5].image;
  planetDetailName.textContent = planetsArray[5].englishName;
  planetDetailDescription.textContent = planetsArray[5].description;
  planetDistance.textContent = `${planetsArray[5].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[5].meanRadius} km`;
  planetMass.textContent = `${planetsArray[5].mass.massValue} x10^${planetsArray[5].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[5].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[5].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[5].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[5].moons
    ? planetsArray[5].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[5].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[5].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[5].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[5].bodyType;
  planetVolume.textContent = `${planetsArray[5].vol.volValue} x10^${planetsArray[5].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[5].mass.massValue} x10^${planetsArray[5].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[5].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[5].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[5].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[5].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[5].aphelion} km`;
  planetEccentricity.textContent = planetsArray[5].eccentricity;
  planetInclination.textContent = `${planetsArray[5].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[5].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[5].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[5].escape} m/s`;
});
uranus.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[0].image;
  planetDetailName.textContent = planetsArray[0].englishName;
  planetDetailDescription.textContent = planetsArray[0].description;
  planetDistance.textContent = `${planetsArray[0].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[0].meanRadius} km`;
  planetMass.textContent = `${planetsArray[0].mass.massValue} x10^${planetsArray[0].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[0].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[0].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[0].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[0].moons
    ? planetsArray[0].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[0].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[0].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[0].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[0].bodyType;
  planetVolume.textContent = `${planetsArray[0].vol.volValue} x10^${planetsArray[0].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[0].mass.massValue} x10^${planetsArray[0].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[0].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[0].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[0].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[0].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[0].aphelion} km`;
  planetEccentricity.textContent = planetsArray[0].eccentricity;
  planetInclination.textContent = `${planetsArray[0].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[0].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[0].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[0].escape} m/s`;
});
neptune.addEventListener("click", (e) => {
  planetDetailImage.src = planetsArray[1].image;
  planetDetailName.textContent = planetsArray[1].englishName;
  planetDetailDescription.textContent = planetsArray[1].description;
  planetDistance.textContent = `${planetsArray[1].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[1].meanRadius} km`;
  planetMass.textContent = `${planetsArray[1].mass.massValue} x10^${planetsArray[1].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[1].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[1].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[1].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[1].moons
    ? planetsArray[1].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[1].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[1].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[1].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[1].bodyType;
  planetVolume.textContent = `${planetsArray[1].vol.volValue} x10^${planetsArray[1].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[1].mass.massValue} x10^${planetsArray[1].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[1].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[1].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[1].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[1].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[1].aphelion} km`;
  planetEccentricity.textContent = planetsArray[1].eccentricity;
  planetInclination.textContent = `${planetsArray[1].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[1].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[1].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[1].escape} m/s`;
});
function displayPlanetDetails() {
  planetDetailImage.src = planetsArray[4].image;
  planetDetailName.textContent = planetsArray[4].englishName;
  planetDetailDescription.textContent = planetsArray[4].description;
  planetDistance.textContent = `${planetsArray[4].longAscNode} km`;
  planetRadius.textContent = `${planetsArray[4].meanRadius} km`;
  planetMass.textContent = `${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  planetDensity.textContent = `${planetsArray[4].density} g/cm³`;
  planetOrbitalPeriod.textContent = `${planetsArray[4].sideralOrbit} days`;
  planetRotation.textContent = `${planetsArray[4].sideralRotation} hours`;
  planetMoons.textContent = planetsArray[4].moons
    ? planetsArray[4].moons.length
    : 0;
  planetGravity.textContent = `${planetsArray[4].gravity} m/s²`;
  planetDiscoverer.textContent = planetsArray[4].discoveredBy || "Unknown";
  planetDiscoveryDate.textContent = planetsArray[4].discoveryDate || "Unknown";
  planetBodyType.textContent = planetsArray[4].bodyType;
  planetVolume.textContent = `${planetsArray[4].vol.volValue} x10^${planetsArray[4].vol.volExponent} km³`;
  planetFacts1.textContent = `mass: ${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  planetFacts2.textContent = `surface gravity:${planetsArray[4].gravity} m/s²`;
  planetFacts3.textContent = `density: ${planetsArray[4].density} g/cm³`;
  planetFacts4.textContent = `Axial Tilt: ${planetsArray[4].axialTilt}°`;
  planetPerihelion.textContent = `${planetsArray[4].perihelion} km`;
  planetAphelion.textContent = `${planetsArray[4].aphelion} km`;
  planetEccentricity.textContent = planetsArray[4].eccentricity;
  planetInclination.textContent = `${planetsArray[4].inclination}°`;
  planetAxialTilt.textContent = `${planetsArray[4].axialTilt}°`;
  planetTemp.textContent = `${planetsArray[4].avgTemp} K`;
  planetEscape.textContent = `${planetsArray[4].escape} m/s`;
  distanceTableMercury.textContent = `${planetsArray[4].longAscNode} km`;
  diameterTableMercury.textContent = `${planetsArray[4].meanRadius} km`;
  massTableMercury.textContent = `${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  orbitalTableMercury.textContent = `${planetsArray[4].sideralOrbit} days`;
  typeTableMercury.textContent = planetsArray[4].bodyType;
  distanceTableMercury.textContent = `${planetsArray[4].longAscNode} km`;
  diameterTableMercury.textContent = `${planetsArray[4].meanRadius} km`;
  massTableMercury.textContent = `${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  orbitalTableMercury.textContent = `${planetsArray[4].sideralOrbit} days`;
  typeTableMercury.textContent = planetsArray[4].bodyType;
  distanceTableVenus.textContent = `${planetsArray[7].longAscNode} km`;
  diameterTableVenus.textContent = `${planetsArray[7].meanRadius} km`;
  massTableVenus.textContent = `${planetsArray[7].mass.massValue} x10^${planetsArray[7].mass.massExponent} kg`;
  orbitalTableVenus.textContent = `${planetsArray[7].sideralOrbit} days`;
  typeTableVenus.textContent = planetsArray[7].bodyType;
  distanceTableEarth.textContent = `${planetsArray[6].longAscNode} km`;
  diameterTableEarth.textContent = `${planetsArray[6].meanRadius} km`;
  massTableEarth.textContent = `${planetsArray[6].mass.massValue} x10^${planetsArray[6].mass.massExponent} kg`;
  orbitalTableEarth.textContent = `${planetsArray[6].sideralOrbit} days`;
  typeTableEarth.textContent = planetsArray[6].bodyType;
  distanceTableMars.textContent = `${planetsArray[3].longAscNode} km`;
  diameterTableMars.textContent = `${planetsArray[3].meanRadius} km`;
  massTableMars.textContent = `${planetsArray[3].mass.massValue} x10^${planetsArray[3].mass.massExponent} kg`;
  orbitalTableMars.textContent = `${planetsArray[3].sideralOrbit} days`;
  typeTableMars.textContent = planetsArray[3].bodyType;
  distanceTableJupiter.textContent = `${planetsArray[2].longAscNode} km`;
  diameterTableJupiter.textContent = `${planetsArray[2].meanRadius} km`;
  massTableJupiter.textContent = `${planetsArray[2].mass.massValue} x10^${planetsArray[2].mass.massExponent} kg`;
  orbitalTableJupiter.textContent = `${planetsArray[2].sideralOrbit} days`;
  typeTableJupiter.textContent = planetsArray[2].bodyType;
  distanceTableJupiter.textContent = `${planetsArray[2].longAscNode} km`;
  diameterTableJupiter.textContent = `${planetsArray[2].meanRadius} km`;
  massTableJupiter.textContent = `${planetsArray[2].mass.massValue} x10^${planetsArray[2].mass.massExponent} kg`;
  orbitalTableJupiter.textContent = `${planetsArray[2].sideralOrbit} days`;
  typeTableJupiter.textContent = planetsArray[2].bodyType;
  distanceTableSaturn.textContent = `${planetsArray[5].longAscNode} km`;
  diameterTableSaturn.textContent = `${planetsArray[5].meanRadius} km`;
  massTableSaturn.textContent = `${planetsArray[5].mass.massValue} x10^${planetsArray[5].mass.massExponent} kg`;
  orbitalTableSaturn.textContent = `${planetsArray[5].sideralOrbit} days`;
  typeTableSaturn.textContent = planetsArray[5].bodyType;
  distanceTableMercury.textContent = `${planetsArray[4].longAscNode} km`;
  diameterTableMercury.textContent = `${planetsArray[4].meanRadius} km`;
  massTableMercury.textContent = `${planetsArray[4].mass.massValue} x10^${planetsArray[4].mass.massExponent} kg`;
  orbitalTableMercury.textContent = `${planetsArray[4].sideralOrbit} days`;
  typeTableMercury.textContent = planetsArray[4].bodyType;
  distanceTableUranus.textContent = `${planetsArray[0].longAscNode} km`;
  diameterTableUranus.textContent = `${planetsArray[0].meanRadius} km`;
  massTableUranus.textContent = `${planetsArray[0].mass.massValue} x10^${planetsArray[0].mass.massExponent} kg`;
  orbitalTableUranus.textContent = `${planetsArray[0].sideralOrbit} days`;
  typeTableUranus.textContent = planetsArray[0].bodyType;
  distanceTableNeptune.textContent = `${planetsArray[1].longAscNode} km`;
  diameterTableNeptune.textContent = `${planetsArray[1].meanRadius} km`;
  massTableNeptune.textContent = `${planetsArray[1].mass.massValue} x10^${planetsArray[1].mass.massExponent} kg`;
  orbitalTableNeptune.textContent = `${planetsArray[1].sideralOrbit} days`;
  typeTableNeptune.textContent = planetsArray[1].bodyType;
}
