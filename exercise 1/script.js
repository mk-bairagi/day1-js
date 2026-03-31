// Select elements from the HTML
const heading = document.querySelector("#heading")
const btn = document.querySelector("#btn")
const reset = document.querySelector("#reset")
// This is our data — count will change so we use let
let count = 0

// This function updates what the user sees
const updateDisplay = () => {
  heading.textContent = "Count: " + count

  if (count >= 10) {
    heading.style.color = "red"
  } else if (count >= 5) {
    heading.style.color = "orange"
  } else {
    heading.style.color = "white"
  }
}

// Listen for button clicks

btn.addEventListener("click", () => {
  count = count + 1
  updateDisplay()
})

resetBtn.addEventListener("click", () => {
  count = 0
  updateDisplay()
})
