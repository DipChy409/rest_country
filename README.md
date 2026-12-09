# Frontend Mentor - REST Countries API with color theme switcher solution
 
This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 
 
## Table of contents
 
- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)
 
## Overview
 
### The challenge
 
Users should be able to:
 
- See all countries from the data on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode
 
### Screenshot
 
![Countries homepage in dark mode](./images/screenshot-2.png)
<br><br>
![Countries homepage including all functionality ](./images/filtered.png)
 
![Austria details page in light mode](./images/screenshot-3.png)
 
![Bangladesh details page in dark mode](./images/screenshot-4.png)
 
### Links
 
- Solution URL: [GitHub repository](https://github.com/DipChy409/rest_country)
- Live Site URL: [REST Countries](https://dipcdy-rest-countries.netlify.app/)
 
## My process
 
### Built with
 
- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Desktop-first workflow
- Vanilla JS
 
### What I learned
 
Building this project helped me practice the full flow of a data-driven web app, from fetching data to presenting it in a responsive interface.

**Working with APIs securely:** I moved my API request out of the browser and into a Netlify serverless function. This keeps the API key off the client side, and I learned why secrets should never be exposed in front-end code.
 
 
**Some code i proud of--**
```css
/* Mobile-friendly breakpoints */
@media (max-width: 1250px) { ... }
@media (max-width: 940px)  { ... }
@media (max-width: 592px)  { .search-filter-container { flex-direction: column; } }

/* Body dark/light mode */
body.dark {
  --background-color: hsl(207, 26%, 17%);
  --text-color: hsl(0, 100%, 100%);
  --element-color: hsl(209, 23%, 22%);
}
```
```js
// -Error handling
if (!fetching_data.ok) {
  throw new Error("Data has not been fetched.");
}

// -URL params
new URLSearchParams(window.location.search).get("name")

// -Reusable component-style render function
function render_countries(country) {
  const countryCard = document.createElement("a");
  countryCard.classList.add("country-card");
  // ...
  return countryCard;
}

// persistent Dark/light mode
localStorage.setItem("Theme:", document.body.classList.contains("dark") ? "Dark" : "Light");  

//Live search
allcountriesData.filter((country) =>
  country.name.toLowerCase().includes(e.target.value.toLowerCase())
);
```

 
### Continued development


- **Code organization:** If you see my project there are some chunks of code which are repetitive though i continously developing it and making sure should be less repetitive code.
- **Performance:** the page fetches the country first, then makes a separate request for each border country.I have a plan to make only one request when i click on the border countries(though json.data are in country code so that's why i have to make individual request on each country to show full country name) and also add shimmer or skeleton effect on it.
- **Robustness:** I was appending all 254 countries one by one so if I work on a project i have to work with thousands of items the DOM may take too much time if i go at this approach.So i have a plan to build this project with DocumentFragement() and append one at a time.
- **Error handling and edge cases:** I want to show error messages in the interface instead of only logging to the console.
- **Next technologies:** I want to rebuild this project with a framework such as React, and add automated tests so changes can be made with more confidence.

 
### AI Collaboration

I used AI tools as learning and debugging partners while building this project, not as a replacement for writing the code myself.

- **ChatGPT and Claude:** They helped me understand concepts I was new to, such as reading query parameters with `URLSearchParams` and formatting numbers with `Intl.NumberFormat`. I used them to get explanations and examples, then applied the ideas in my own code.
- **Gemini:** I tried Gemini when I needed to hide my API key for security reasons. This was the hardest part of the project, and I ran into a lot of problems along the way. Working through them taught me why API keys should not be exposed in front-end code, and I eventually moved the request into a Netlify serverless function.<br>
But i have to learn more about it cause previously i was doing the same thing with .gitignore but in deployment it didn't worked.
- **What worked well:** AI was very good at explaining concepts step by step and showing small examples I could learn from.
- **What didn't:** Security and API key setup took a lot of trial and error, and some suggestions didn't work in my project. I learned to test everything myself and not copy answers without understanding them.
 
## Author
 
- Website - [Dip Chowdhury](https://dipchy409.github.io/Portfolio-dip.dev/)
- Linkedin - [@dip-chowdhury](https://www.linkedin.com/in/dip-chowdhury/)
- Codeforces - [@Dip_chy](https://codeforces.com/profile/Dip_chy)
 
 
## Acknowledgments
 
- GitHub - [Anurag Singh](https://github.com/anuragsinghbam)
 
<p>Anurag Singh is my mentor, and he inspires me to keep learning to code. He helped me at several points during this project, and I'm grateful for his guidance.</p>