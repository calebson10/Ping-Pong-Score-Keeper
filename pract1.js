const form = document.querySelector("#shelterForm");
const tweetContainer = document.querySelector("#msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const Username = form.elements.user;
  const Tweet = form.elements.tweet;
  addTweet(Username.value, Tweet.value);
  Username.value = "";
  Tweet.value = "";
});

function addTweet(Username, Tweet) {
  const newLi = document.createElement("LI");
  const bTag = document.createElement("b");

  bTag.append(Username);
  newLi.append(bTag);
  newLi.append(` - ${Tweet}`);
  tweetContainer.append(newLi);
}

const slideForm = document.querySelector("#slideForm");
const cars = document.querySelector("#cars");

slideForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nCar = slideForm.elements.newcar.value;
  const newLI = document.createElement("LI");

  newLI.append(nCar);
  cars.append(newLI);
  slideForm.elements.newcar.value = "";
});
