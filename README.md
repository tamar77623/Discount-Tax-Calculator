# Discount & Tax Calculator 🧮

A sleek, responsive, and lightweight web application built to simplify financial calculations. It helps users easily calculate discounts, tax amounts, final prices, and accurate installment repayment periods (broken down into years and remaining months).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## ✨ Features

- 🏷️ **Discount & Tax Calculation:** Instantly calculates the discount amount, price after discount, tax added, and total final price.
- 📅 **Installment & Tenure Estimation:** Divides total payable amounts by monthly payments to output exact repayment periods in **years** and **months**.
- 📋 **One-Click Copy to Clipboard:** Integrated `Clipboard API` allowing users to quickly copy calculated results.
- 🎨 **Modern Glassmorphism UI:** Clean, responsive design crafted with HTML5 and CSS3.
- ⚡ **Lightweight & Fast:** Pure vanilla JavaScript with zero external dependencies.

---

## 🚀 Live Demo

You can try the live application here:  
👉 **[Live Demo Link](https://your-github-username.github.io/discount-tax-calculator)** *(Replace with your actual link)*

---

## 🛠️ Built With

- **HTML5:** Semantic structure.
- **CSS3:** Glassmorphism UI styling, Flexbox layout, and custom properties.
- **JavaScript (ES6+):** DOM manipulation, mathematical formulas, and the Web Clipboard API.

---

## 📖 How It Works (Formulas)

1. **Discount Amount:** $\text{Original Price} \times \left(\frac{\text{Discount \%}}{100}\right)$
2. **Price After Discount:** $\text{Original Price} - \text{Discount Amount}$
3. **Tax Amount:** $\text{Price After Discount} \times \left(\frac{\text{Tax \%}}{100}\right)$
4. **Final Price:** $\text{Price After Discount} + \text{Tax Amount}$
5. **Repayment Tenure:**
   - $\text{Total Months} = \lceil \frac{\text{Final Price}}{\text{Monthly Payment}} \rceil$
   - $\text{Years} = \lfloor \frac{\text{Total Months}}{12} \rfloor$
   - $\text{Remaining Months} = \text{Total Months} \pmod{12}$

---

## 💻 Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-github-username/discount-tax-calculator.git](https://github.com/your-github-username/discount-tax-calculator.git)
