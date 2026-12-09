let country_name = new URLSearchParams(window.location.search).get("name");
let main_tag = document.querySelector("main");
let borders = document.querySelector("borders");
const themeChanger = document.querySelector(".theme-changer");
const theme_icon = document.querySelector(".fa-regular");

async function fetch_country_data(country_name) {
  try {
    // let fetching_data = await fetch(
    //   `https://api.restcountries.com/countries/v5?q=${country_name}`,
    //   {
    //     headers: {
    //       Authorization: `Bearer ${Api_key.key}`,
    //     },
    //   },
    // );
    let fetching_data = await fetch(
      `/.netlify/functions/countries?q=${encodeURIComponent(country_name)}`
    );
    if (!fetching_data.ok) {
      throw new Error(
        "Data has not been fetched.check fetching_data in /country.js",
      );
    }
    let response = await fetching_data.json();
    let page_data = response.data.objects[0];

    //Creating page from here....
    let page_container = document.createElement("div");
    page_container.classList.add("country-page");
    page_container.innerHTML = `<div class="country-flag">
          <img src="${page_data.flag.url_svg}" alt="${country_name} image" />
        </div>

        <div class="country-data-box">
          <h2 class="country-name">${page_data.names.common}</h2>
          <div class="country-data">
            <div class="data_1">
              <p><b>Native Name:</b> ${page_data.names.common}</p>
              <p><b>Population:</b> ${new Intl.NumberFormat("en-IN").format(page_data.population)}</p>
              <p><b>Region:</b> ${page_data.region}</p>
              <p><b>Sub Region:</b> ${page_data.subregion}</p>
              <p><b>Capital:</b> ${page_data.capitals[0].name}</p>
            </div>
            <div class="data_2">
              <p><b>Top Level Domain:</b> ${page_data.tlds[0]}</p>
              <p><b>Currencies:</b> ${page_data.currencies[0].name}</p>
              <p><b>Languages:</b> ${[...page_data.languages].map((names) => names.name)}</p>
            </div>
          </div>

          <div class="border-container">
            <span><b>Border Countries:</b></span>
            <div class="borders">
            </div>
          </div>
        </div>`;

    //borders appending...
    let borders = page_container.querySelector(".borders");

    //checking has border or not...
    if (page_data.borders.length > 0) {
      for (let border_country of page_data.borders) {
        fetch(
          `https://api.restcountries.com/countries/v5/codes.alpha_3/${border_country}?pretty=1`,
          {
            headers: {
              Authorization: `Bearer ${Api_key.key}`,
            },
          },
        )
          .then((res) => res.json())
          .then((data) => {
            let anchor = document.createElement("a");
            anchor.innerText = data.data.objects[0].names.common;
            anchor.href = `/country.html?name=${data.data.objects[0].names.common}`;
            borders.append(anchor);
          });
      }
    } else {
      let anchor = document.createElement("a");
      anchor.innerText = "None";
      borders.append(anchor);
    }

    ///appending the whole tag with main container..
    main_tag.append(page_container);
  } catch (error) {
    console.log(error.message);
  }
}
//trigger fetch_country
fetch_country_data(country_name);

let back_btn = document.querySelector(".backward");
back_btn.addEventListener("click", () => {
  window.history.back();
});


console.log("hi");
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
