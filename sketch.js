let Q1, Q2, Q4, Q5;
let GQ1, GQ2, GQ4, GQ5;
let savedGQ1, savedGQ2, savedGQ4, savedGQ5;
let page = "menu";
let menuBtn, mollyAloneBtn, mollyGroupBtn;
let mollyaQ = [ [], [] ];
let mollygQ = [ [], [] ];
let checkboxLabels = [
    "Calm",
    "Excitement/Anxiety",
    "Stress/Tension",
    "Shock/Surprise",
    "Happiness"
];
let hex = [
    "#FDDDA4",
    "#F1A229",
    "#D56C50",
    "#C63F77",
    "#BD2F98"
];
let checkboxX = [20, 68, 215, 335, 452];
function setup() {
  createCanvas(windowWidth, windowHeight);
  menuBtn = createButton("Main Menu");
  menuBtn.position(20, 30);
  menuBtn.mousePressed(() => {
    page = "menu";
    hideAllInputs();
  });
  mollyAloneBtn = createButton("Molly Alone");
  mollyAloneBtn.position(110, 30);
  mollyAloneBtn.mousePressed(() => {
    page = "mollyAlone";
    hideAllInputs();
    showMollyAloneform();
});
  mollyGroupBtn = createButton("Molly Group");
  mollyGroupBtn.position(200, 30);
  mollyGroupBtn.mousePressed(() => {
    page = "mollyGroup";
    hideAllInputs();
    showMollyGroupForm();
  });
saveBtn = createButton("Save");
  saveBtn.position(295, 30);
saveBtn.mousePressed(saveData);
  Q1 = createElement("textarea");
  Q1.position(20, 130);
 Q1.value(localStorage.getItem("Q1"));
  Q1.size(510,25)
  Q1.attribute("placeholder", "xAM-xAM");
  Q1.style("resize", "none");
  Q1.style("padding", "5px");
  Q1.style("background-color", "black");
  Q1.style("color","white");
  Q1.style("border", "black");
  Q1.hide();
  mollyaQ[0].push(Q1);
  Q2 = createElement("textarea");
  Q2.value(localStorage.getItem("Q2"));
  Q2.position(20, 195);
  Q2.size(510,300);
  Q2.attribute("placeholder", "Type your dream here...");
  Q2.style("resize", "none");
  Q2.style("padding", "5px");
  Q2.style("background-color", "black");
  Q2.style("color","white");
  Q2.style("border", "black");
  Q2.hide();
  mollyaQ[0].push(Q2);
  Q4 = createElement("textarea");
  Q4.value(localStorage.getItem("Q4"));
  Q4.position(20, 620);
  Q4.size(510,50);
  Q4.attribute("placeholder", "Explain when in your dream you experienced your selections...");
  Q4.style("resize", "none");
  Q4.style("padding", "5px");
  Q4.style("background-color", "black");
  Q4.style("color","white");
  Q4.style("border", "black");
  Q4.hide();
  mollyaQ[0].push(Q4);
  Q5 = createElement("textarea");
  Q5.value(localStorage.getItem("Q5"));
  Q5.position(20, 745);
  Q5.size(510,50);
  Q5.attribute("placeholder", "Explain how you connected with Iza within your dream...");
  Q5.style("background-color", "black");
  Q5.style("color","white");
  Q5.style("border", "black");
  Q5.style("resize", "none");
  Q5.style("padding", "5px");
  Q5.hide();
  mollyaQ[0].push(Q5);
  for (let i = 0; i < checkboxLabels.length; i++) {
    let cb = createCheckbox(checkboxLabels[i], false);
    cb.position(checkboxX[i], 570);
    cb.hide();
    cb.style("color", hex[i]);
    cb.style("font-family", "Roboto Mono");
    cb.style("font-size", "12px");
    mollyaQ[1].push(cb);
  }
 GQ1 = createElement("textarea");
  GQ1.position(20, 130);
GQ1.value(localStorage.getItem("GQ1"));
  GQ1.size(510,25)
  GQ1.attribute("placeholder", "xAM-xAM");
  GQ1.style("resize", "none");
  GQ1.style("background-color", "black");
  GQ1.style("color","white");
  GQ1.style("border", "black");
  GQ1.style("padding", "5px");
  GQ1.hide();
  mollygQ[0].push(GQ1);
  GQ2 = createElement("textarea");
GQ2.value(localStorage.getItem("GQ2"));
  GQ2.position(20, 195);
  GQ2.size(510,300);
  GQ2.attribute("placeholder", "Type your dream here...");
  GQ2.style("resize", "none");
  GQ2.style("background-color", "black");
  GQ2.style("color","white");
  GQ2.style("border", "black");
  GQ2.style("padding", "5px");
  GQ2.hide();
  mollygQ[0].push(GQ2);
  GQ4 = createElement("textarea");
GQ4.value(localStorage.getItem("GQ4"));
  GQ4.position(20, 620);
  GQ4.size(510,51);
  GQ4.attribute("placeholder", "Explain when in your dream you experienced your selections...");
  GQ4.style("resize", "none");
  GQ4.style("background-color", "black");
  GQ4.style("color","white");
  GQ4.style("border", "black");
  GQ4.style("padding", "5px");
  GQ4.hide();
  mollygQ[0].push(GQ4);
  GQ5 = createElement("textarea");
GQ5.value(localStorage.getItem("GQ5"));
  GQ5.position(20, 745);
  GQ5.size(510,50);
  GQ5.attribute("placeholder", "Explain how you connected with Iza within your dream...");
  GQ5.style("resize", "none");
  GQ5.style("background-color", "black");
  GQ5.style("color","white");
  GQ5.style("border", "black");
  GQ5.style("padding", "5px");
  GQ5.hide();
  mollygQ[0].push(GQ5);
   for (let i = 0; i < checkboxLabels.length; i++) {
    let cb = createCheckbox(checkboxLabels[i], false);
    cb.position(checkboxX[i], 570);
    cb.style("color", hex[i]);
    cb.style("font-family", "Roboto Mono");
    cb.style("font-size", "12px");
    cb.hide();
    mollygQ[1].push(cb);
  }
}
function draw() {
  background(220);
  if (page === "menu") {
    drawMenu();
   }
  else if (page === "mollyAlone") {
    drawMollyAlone();
  }
  else if (page === "mollyGroup") {
    drawMollyGroup();
    }
}
function showAllInputs() {
    for (let group of mollyaQ) {
        for (let item of group) item.show();
    }
}
function hideAllInputs() {
    for (let group of mollyaQ) {
        for (let item of group) item.hide();
    }
    for (let group of mollygQ) {
        for (let item of group) item.hide();
    }
}
function drawMenu() {
  background(0);
  textSize(60);
  fill(255);
  textAlign(CENTER, TOP);
  text("Is Collective Dreaming Possible?", width / 2, 250);
  textAlign(CENTER, CENTER);
  textSize(26);
  fill(255);
  text("Hypothesis: \n When emotion evoking audio is played during REM sleep, it will cause changes in BPM \nand GSR that reflect the emotional shifts in the audio. These physiological changes will be more\nsimilar between participants when they sleep next to each other than when they sleep alone.", width / 2, height / 2);
}
function drawMollyAlone() {
  background(0);
  textSize(30);
  textAlign(CENTER, TOP);
  fill(255);
  text("Molly's Dream Journal (Alone)", width / 2, 30);
  textSize(26);
  textAlign(LEFT, TOP);
  text("At what time did you go to sleep and wake up?:", 20, 100);
  text("Describe what happened in your dream:", 20, 165);
  text("What emotions did you experience in your dream?\nSelect all that apply:", 20, 505);
  text("At what point did you experience these emotions?:", 20, 590);
  text("Did you meet and/or connect with Iza in your dream? \nIf yes, explain:", 20, 680);
}
function showMollyAloneform() {
    for (let group of mollyaQ) {
        for (let item of group) item.show();
}
}
function showMollyGroupForm() {
    for (let group of mollygQ) {
        for (let item of group) item.show();
}
}
function drawMollyGroup() {
  background(0);
  textSize(30);
  textAlign(CENTER, TOP);
  fill(255);
  textFont("VT323");
  text("Molly's Dream Journal (Group)", width / 2, 30);
  textSize(26);
  textAlign(LEFT, TOP);
  text("At what time did you go to sleep and wake up?:", 20, 100);
  text("Describe what happened in your dream:", 20, 165);
  text("What emotions did you experience in your dream?\nSelect all that apply:", 20, 505);
  text("At what point did you experience these emotions?:", 20, 590);
  text("Did you meet and/or connect with Iza in your dream? \nIf yes, explain:", 20, 680);
  // for (let i = 0; i < jsonDataMollyGroup.length; i++) {
  //
  // }
}
function saveData(){
  localStorage.setItem("Q1", Q1.value());
  localStorage.setItem("Q2", Q2.value());
  localStorage.setItem("Q4", Q4.value());
  localStorage.setItem("Q5", Q5.value());
 localStorage.setItem("GQ1", GQ1.value());
  localStorage.setItem("GQ2", GQ2.value());
  localStorage.setItem("GQ4", GQ4.value());
  localStorage.setItem("GQ5", GQ5.value());
}