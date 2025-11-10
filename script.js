let principal = 0;
document.getElementById("amount").addEventListener("input", (e) => {
  principal = e.target.value;
});

let term = 0;
document.getElementById("term").addEventListener("input", (e) => {
  term = e.target.value;
});

let rate = 0;
document.getElementById("rate").addEventListener("input", (e) => {
  let interest = e.target.value;
  rate = interest / 100 / 12;
})

const monthlyPayment = () => {
  let option = document.querySelector('input[name="type"]:checked');
  let number = term * 12;
  let payment = principal * rate * Math.pow(1 + rate, number) / (Math.pow(1 + rate, number) - 1);
  let interestOnly = principal * rate;
  if (option.value === "repayment") {
    document.getElementById("monthly").innerText = payment.toFixed(2);
  } else {
    document.getElementById("monthly").innerText = interestOnly.toFixed(2);
    // return interestOnly;
  }
  return payment;
}

const total = (pay) => {
  let option = document.querySelector('input[name="type"]:checked');
  let totalPaid = pay * (term * 12);
  let totalInterest = totalPaid - principal
  if (option.value === "repayment") {
    document.getElementById("total").innerText = totalPaid.toFixed(2);
  } else {
    document.getElementById("total").innerText = totalInterest.toFixed(2);
  }
}

let button = document.getElementById("div5").addEventListener("click", () => {
  monthlyPayment();
  total(monthlyPayment());
  
  document.querySelector(".emptyResult").style.display = "none";
  document.querySelector(".completeResult").style.display = "flex";
})

document.getElementById("reset").addEventListener("click", function() {
  location.reload();
})


