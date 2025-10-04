"use strict";
let sortingInProgress = false; 
let algorithm; 
let speedMultiplier = 1; 
let arraySize = 0; 
const baseHeight = 15;  
const scalingFactor = 3.8; 

const stopSorting = async () => {
  if (sortingInProgress) {
    algorithm.stop();
    sortingInProgress = false;
    await clearScreen();
  }
};

const setCustomArraySizeValue = async (text, value) => {
  let customOption = document.getElementById("size-custom");
  customOption.textContent = text;
  customOption.value = value;
};

const selectCustomArraySize = async () => {
  let sizeValueStr = prompt("Enter custom array size:");
  try {
    let sizeValue = parseInt(sizeValueStr);
    if (sizeValue > 0 && sizeValue <= 200) {
      arraySize = sizeValue;
      setCustomArraySizeValue(`Custom (${sizeValue})`, sizeValue);
    } else {
      alert("Invalid array size. Please enter a positive number.");
      arraySize = 10;
    }
  } catch (error) {
    alert("Invalid array size. Please enter a positive number.");
    arraySize = 10;
  }
};

const changeArraySize = async () => {
  let sizeValue = Number(document.querySelector(".size-menu").value);
  if (sizeValue == -1) {
    await selectCustomArraySize();
    return;
  }
  setCustomArraySizeValue("Custom", -1);
  arraySize = sizeValue;
};

const setCustomSpeedMultiplierValue = async (text, value) => {
  let customOption = document.getElementById("speed-custom");
  customOption.textContent = text;
  customOption.value = value;
};

const selectCustomSpeedMultiplier = async () => {
  let speedValueStr = prompt("Enter custom speed multiplier:");
  try {
    let speedValue = parseFloat(speedValueStr);
    if (speedValue > 0) {
      speedMultiplier = speedValue;
      setCustomSpeedMultiplierValue(`Custom (${speedValue}x)`, speedValue);
    } else {
      alert("Invalid speed multiplier. Please enter a positive number.");
      speedMultiplier = 1;
    }
  } catch (error) {
    alert("Invalid speed multiplier. Please enter a positive number.");
    speedMultiplier = 1;
  }
};

const changeSpeed = async () => {
  let speedValue = Number(document.querySelector(".speed-menu").value);
  if (speedValue == -1) {
    await selectCustomSpeedMultiplier();
    return;
  }
  setCustomSpeedMultiplierValue("Custom", -1);
  if (speedValue <= 0) {
    speedValue = 1;
  }
  speedMultiplier = speedValue;
};

const start = async () => {
  sortingInProgress = true;
  document.querySelector(".footer > p:nth-child(1)").style.visibility =
    "hidden";
  let now = new Date();
  let algoValue = Number(document.querySelector(".algo-menu").value);

  if (algoValue === 0) {
    alert("No Algorithm Selected");
    return;
  }

  algorithm = new sortAlgorithms(speedMultiplier);
  if (algoValue === 1) await algorithm.BubbleSort();
  if (algoValue === 2) await algorithm.SelectionSort();
  if (algoValue === 3) await algorithm.InsertionSort();
  if (algoValue === 4) await algorithm.MergeSort();
  if (algoValue === 5) await algorithm.QuickSort();
  let now1 = new Date();
  document.getElementById("Ttime").innerHTML = (now1 - now) / 1000;

  document.querySelector('.time-info').style.display = 'block';
  sortingInProgress = false;
  // document.getElementById("chatButton").innerText = "Send";
};
var i = 0;
let input;

const RenderInput = async () => {
  input = String(document.querySelector(".input").value);
  console.log(input);
  await RenderList();
};

const RenderList = async () => {
  await clearScreen();

  let list = await randomList(arraySize);
  const arrayNode = document.querySelector(".array");
  console.log(arrayNode);
  console.log(list);
  const hideValues = arraySize >= 90;
  for (const element of list) {
    const node = document.createElement("div");
    node.className = "cell";
    node.setAttribute("value", String(element));
    node.style.height = `${baseHeight + scalingFactor * element}px`;

    if (!hideValues) {
      const span = document.createElement("span");
      span.innerText = element;
      span.className = "cell-value";
      node.appendChild(span);
    }

    arrayNode.appendChild(node);
  }
};

const RenderArray = async (sorted) => {
  await clearScreen();

  let list = await randomList(arraySize);
  if (sorted) list.sort((a, b) => a - b);

  const arrayNode = document.querySelector(".array");
  const divnode = document.createElement("div");
  divnode.className = "s-array";

  for (const element of list) {
    const dnode = document.createElement("div");
    dnode.className = "s-cell";
    dnode.innerText = element;
    divnode.appendChild(dnode);
  }
  arrayNode.appendChild(divnode);
};

const randomList = async (Length) => {
  let list = [];
  const lowerBound = 1;
  const upperBound = 100;

  if (input === "Y") {
    if (Length > 20) {
      const proceed = confirm(
        `Manual input for ${Length} elements may take time. Autofill with random values?`
      );
      if (proceed) {
        for (let i = 0; i < Length; i++) {
          list.push(
            Math.floor(Math.random() * (upperBound - lowerBound + 1) + lowerBound)
          );
        }
        return list;
      }
    }

    const batchInput = prompt(
      `Enter ${Length} comma-separated values (e.g., 10, 20, 30)`
    );

    if (batchInput !== null) {
      list = batchInput
        .split(",")
        .map((val) => parseInt(val.trim()))
        .filter((num) => !isNaN(num));

      if (list.length !== Length) {
        alert(`Invalid input. Generating random ${Length} elements.`);
        return Array.from({ length: Length }, () =>
          Math.floor(Math.random() * (upperBound - lowerBound + 1) + lowerBound)
        );
      }
    } else {
      alert(`Canceled. Generating random ${Length} elements.`);
      list = Array.from({ length: Length }, () =>
        Math.floor(Math.random() * (upperBound - lowerBound + 1) + lowerBound)
      );
    }
  } else {
    list = Array.from({ length: Length }, () =>
      Math.floor(Math.random() * (upperBound - lowerBound + 1) + lowerBound)
    );
  }
  return list;
};

let dynamicSizes = [];

const generate = async () => {
  const n = Math.floor(Math.random() * 100);
  const list = Array.from({ length: n }, () => Math.floor(Math.random() * (50 - 5 + 1)) + 5); 
  const arrayNode = document.querySelector(".array");
  const sizeMenu = document.querySelector(".size-menu");

  let dynamicOption = document.querySelector("#dynamic-option");

  if (!dynamicOption) {
    dynamicOption = document.createElement("option");
    dynamicOption.id = "dynamic-option";
    sizeMenu.appendChild(dynamicOption);
  }

  dynamicOption.value = n;
  dynamicOption.textContent = `${n}`;
  dynamicOption.hidden = false;
  sizeMenu.value = n;

  if (!arrayNode) {
    console.error("Element with class 'array' not found");
    return;
  }

  arrayNode.innerHTML = ""; 
  const hideValues = n >= 90;

  for (const element of list) {
    const node = document.createElement("div");
    node.className = "cell";
    node.setAttribute("value", String(element));
    node.style.height = `${baseHeight + scalingFactor * element}px`;

    if (!hideValues) {
      const span = document.createElement("span");
      span.innerText = element;
      span.className = "cell-value";
      node.appendChild(span);
    }
    arrayNode.appendChild(node);
  }
};

document.querySelector(".size-menu").addEventListener("click", () => {
  const dynamicOption = document.querySelector("#dynamic-option");
  if (dynamicOption) {
    dynamicOption.remove()
  }
});


const clearScreen = async () => {
  document.querySelector(".array").innerHTML = "";
};

const response = () => {
  let Navbar = document.querySelector(".navbar");
  if (Navbar.className === "navbar") {
    Navbar.className += " responsive";
  } else {
    Navbar.className = "navbar";
  }
};
document.querySelector("#random").addEventListener("click", generate);
document.querySelector(".icon").addEventListener("click", response);
document.querySelector(".start").addEventListener("click", start);
document.querySelector(".size-menu").addEventListener("change", RenderList);
document.querySelector(".input").addEventListener("change", RenderInput);
window.onload = RenderList;

function getTheme() {
  return document.body.classList.contains("dark-mode") ? "dark" : "light";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  //updateThemeParticles();
});

document.getElementById("refresh-btn").addEventListener("click", function () {
  location.reload(); 
});