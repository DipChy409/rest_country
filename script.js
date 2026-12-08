const countriesContainer = document.querySelector(".countries-container");
const filter_by_region = document.querySelector(".filter-by-region");
const searchInput = document.querySelector(".search-container input");
const themeChanger = document.querySelector(".theme-changer");
const theme_icon = document.querySelector(".fa-regular");

let allcountriesData;

function render_countries(country) {
  const countryCard = document.createElement("a");
  countryCard.classList.add("country-card");
  countryCard.href = `/country.html?name=${country.name}`;

  countryCard.innerHTML = `
<img src="${country.flags.svg}" alt="${country.alpha3Code} flag" />
    <div class="card-text">
            <h3 class="card-title">${country.name}</h3>
            <p><b>Population: </b>${new Intl.NumberFormat("en-IN").format(country.population)}</p>
            <p><b>Region: </b>${country.region}</p>
            <p><b>Capital: </b>${country.capital}</p>
    </div>
`;

  return countryCard;
}

fetch("./data.json")
  .then((res) => {
    if (!res.ok) {
      throw new Error("API REquest failed");
    }
    return res.json();
  })
  .then((data) => {
    allcountriesData = data;
    [...data].forEach((country) => {
      countriesContainer.append(render_countries(country));
    });
  })
  .catch((err) => console.log(err.message));

//Filter through region
filter_by_region.addEventListener("change", (e) => {
  if (e.target.value == "America") {
    alert(`${e.target.value} has no fetch data.`);
  }
  //Others countries by region
  fetch(`./data.json`)
    .then((response) => response.json())
    .then((data) => {
      const filtered_all_country = [...data].filter(
        (country) => country.region === e.target.value,
      ); //Filtering country by specific region
      countriesContainer.replaceChildren();

      filtered_all_country.forEach((country) => {
        countriesContainer.append(render_countries(country));
      });
    });
});

//Input Through search
searchInput.addEventListener("input", (e) => {
  let filteredCountry = allcountriesData.filter((country) => {
    return country.name.toLowerCase().includes(e.target.value.toLowerCase());
  });
  countriesContainer.replaceChildren();

  filteredCountry.forEach((country) => {
    countriesContainer.append(render_countries(country));
  });
});

//Theme change on dark & light mode
function change_theme(){
   if (document.body.classList.contains("dark")) {
    if (theme_icon.classList.contains("fa-moon")) {
      theme_icon.classList.replace("fa-moon", "fa-lightbulb");
      themeChanger.childNodes[1].textContent = `  Light Mode`;
    }
  } 
  else {
    if (theme_icon.classList.contains("fa-lightbulb")) {
      theme_icon.classList.replace("fa-lightbulb", "fa-moon");
      themeChanger.childNodes[1].textContent = "  Dark Mode";
    }
  }
}

 if(localStorage.getItem("Theme:") === "Dark"){
    document.body.classList.add("dark");
    change_theme();
 }
 else{
    document.body.classList.remove("dark");
 }

themeChanger.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  change_theme();
  document.body.classList.contains("dark")?localStorage.setItem("Theme:", "Dark"):localStorage.setItem("Theme:", "Light");
});
