# 📝 Premium Online Quiz Portal

A sleek, responsive, and secure single-page online examination web application. Built with modern frontend workflows, featuring a global countdown timer, dynamic state management, and an interactive fluid user interface.

---

## 🚀 Live Demo

Click the badge below to test the live application deployment:

[![Live Demo](https://img.shields.io/badge/Demo-Live_Preview-0369a1?style=for-the-badge&logo=vercel&logoColor=white)](https://eyad-makboul.github.io/online-Quiz/)

---

## ✨ Key Features

* **Global Countdown Timer:** A unified 1-minute exam timer that persists seamlessly across question navigation.
* **Smart State Retention:** Users can freely navigate back and forth between questions to review or modify their choices before submitting.
* **Anti-Double Submit Guard:** Built-in programmatic lock (`isSubmitted` flag) and strict UI component disabling to prevent duplicate exam submissions or post-timeout modifications.
* **Dynamic Visual Alerts:** The timer automatically triggers a pulsing danger theme when time falls below 10 seconds.
* **Premium UI/UX Layout:** Implemented fully interactive card selections utilizing glassmorphism aesthetics, fluid hover configurations, and crisp responsiveness.

---

## 🛠️ Built With (Technologies Used)

The core architecture leverages vanilla web technologies enhanced with robust styling frameworks:

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Structure** | ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat&logo=html5&logoColor=white) | Semantic component configuration |
| **Styling Framework** | ![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=flat&logo=bootstrap&logoColor=white) | Grid structure & basic responsive scaffolding |
| **Custom Presentation** | ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=flat&logo=css3&logoColor=white) | Custom Glassmorphism, animations, & interactive layouts |
| **Core Logic** | ![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=flat&logo=javascript&logoColor=black) | Dynamic DOM manipulation, timing mechanics, and state tracking |

---

## 📂 Project Structure

```text
online-Quiz/
├── index.html     # Application structure & Bootstrap markup
├── test.css       # Premium custom stylesheets & animations
└── test.js        # OOP-based question structures, timer logic, & validation
