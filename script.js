document.getElementById("motivationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let age = parseInt(document.getElementById("age").value);
  let sex = document.getElementById("sex").value;
  let mood = document.getElementById("mood").value;

  let response = generateResponse(age, sex, mood);
  document.getElementById("response").innerText = response;
});

function generateResponse(age, sex, mood) {
  let res = "";

  if (mood === "happy") {
    res = sex === "male" 
      ? "Happy? Bro, you’re " + age + ". Bills don’t pay themselves. Why you smiling like rent is free?" 
      : "Happy? Sis, life will still humble you. Better stack up before the vibes run out.";
  }
  else if (mood === "sad") {
    res = sex === "male"
      ? "Sad? Man, nobody’s coming to save you. Work till you can buy your peace." 
      : "Sad? Queen, life won’t pause for your tears. Wipe them and keep grinding.";
  }
  else if (mood === "depressed") {
    res = "Depressed? Just survive. Nobody really cares — they just pretend they do. Stay alive and prove them wrong.";
  }
  else if (mood === "tired") {
    res = sex === "male"
      ? "Tired? Rest when you’re rich. Till then, keep moving king." 
      : "Tired? Sleep won’t fix being broke. Push, girl.";
  }
  else if (mood === "motivated") {
    res = sex === "male"
      ? "Motivated? Good. Now use it before it fades — nobody claps for potential, only results." 
      : "Motivated? Love that energy. Just remember: consistency > motivation.";
  }
  else {
    res = "Life doesn’t care about your mood. Move regardless.";
  }

  // Blend with age (extra spice)
  if (age > 30) {
    res += " You’re " + age + ", no excuses left.";
  } else if (age < 22) {
    res += " You’re just " + age + " — still young, but time flies.";
  }

  return res;
}
