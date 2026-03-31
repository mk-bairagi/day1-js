// 1. Select all elements
const billInput = document.querySelector("#bill")
const tipInput = document.querySelector("#tipPercent")
const calcBtn = document.querySelector("#calcBtn")
const results = document.querySelector("#results")
const error = document.querySelector("#error")
const billResult = document.querySelector("#billResult")
const tipResult = document.querySelector("#tipResult")
const totalResult = document.querySelector("#totalResult")
const quickTipBtns = document.querySelectorAll(".tip-btn")

// 2. Quick tip buttons
quickTipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    quickTipBtns.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
    tipInput.value = btn.dataset.tip
  })
})

// 3. Calculate function
const calculate = () => {
  const bill = parseFloat(billInput.value)
  const tip = parseFloat(tipInput.value)
  const tipValue = isNaN(tip) ? 0 : tip

  if (!bill || bill <= 0 || isNaN(bill)) {
    error.classList.add("show")
    results.classList.remove("show")
    return
  }

  error.classList.remove("show")

  const tipAmount = bill * (tipValue / 100)
  const total = bill + tipAmount
  const people = parseInt(document.querySelector("#people").value) || 1

  billResult.textContent = "₹" + bill.toFixed(2)
  tipResult.textContent = "₹" + tipAmount.toFixed(2)
  totalResult.textContent = "₹" + total.toFixed(2)
  document.querySelector("#perPerson").textContent = "₹" + (total / people).toFixed(2)

  results.classList.add("show")
}

// 4. Event listeners
calcBtn.addEventListener("click", calculate)
billInput.addEventListener("input", calculate)
tipInput.addEventListener("input", calculate)