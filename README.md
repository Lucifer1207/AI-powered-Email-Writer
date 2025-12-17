# 📧 AI-Powered Email Writer (Gmail Extension)

A full-stack **AI-powered email reply generator** that integrates directly with **Gmail**.
This application automatically reads email content and generates **context-aware replies** using the **Gemini AI API**.

The project consists of a **Spring Boot backend**, **React frontend**, and a **Chrome extension** that injects an **“AI Reply”** button into Gmail’s reply interface for seamless usage.

---

## 🚀 Features

* AI-generated email replies using Gemini API
* Automatic email content extraction from Gmail
* Custom **“AI Reply”** button inside Gmail UI
* One-click reply generation
* REST API–based backend architecture
* Mock response support when AI API is unavailable

---

## 🛠 Tech Stack

### **Backend**

* Java
* Spring Boot
* Maven
* Gemini AI API

### **Frontend**

* React.js
* JavaScript
* Vite

### **Browser Extension**

* Chrome Extension
* JavaScript (Gmail DOM manipulation)

### **Tools Used**

* IntelliJ IDEA
* VS Code
* Postman
* Git & GitHub

---

## 📁 Folder Structure

```text
ai-powered-email-writer/
│
├── backend/        # Spring Boot backend
│   ├── src/
│   └── pom.xml
│
├── frontend/       # React frontend
│   ├── src/
│   └── public/
│
├── extension/      # Gmail Chrome extension
│
└── README.md
```

---

## ⚙️ How It Works

1. User opens an email in **Gmail** and clicks **Reply**
2. A custom **“AI Reply”** button appears (added by the Chrome extension)
3. Clicking the button:

   * Extracts the email content from Gmail
   * Sends the content to the Spring Boot backend
4. Backend calls the **Gemini API** to generate a reply
5. The generated reply is returned and inserted into the Gmail reply box

---

## 🔑 Gemini API Note

This project uses the **Gemini API**, which requires a paid API key.

* With a valid API key → AI replies are generated normally
* Without an API key → mock responses are returned for testing and demonstration

This approach ensures the project remains **interview-ready** even without an active API subscription.

---

## 🧪 Running the Project Locally

### **Backend Setup**

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Add your Gemini API key in `application.properties`:

```properties
gemini.api.key=YOUR_API_KEY
```

### **Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

### **Chrome Extension Setup**

1. Open Chrome and navigate to `chrome://extensions`
2. Enable **Developer Mode**
3. Click **Load unpacked**
4. Select the `extension` folder
5. Open Gmail and refresh the page

---

## 📚 Learning & Highlights

* Integrated AI APIs into a real-world application
* Built a complete full-stack system using Java & React
* Developed a Chrome extension for Gmail UI enhancement
* Implemented RESTful APIs and client–server communication
* Designed fallback strategies for API unavailability

---

## 📌 Future Enhancements

* Multiple reply tones (formal, casual, concise)
* User authentication & preferences
* Support for other email platforms
* Enhanced UI/UX
* Deployment & scalability improvements

---

## 🤝 Connect with Me

If you liked the project or have suggestions, feel free to connect!

**LinkedIn:** [https://linkedin.com/in/harsh-singh-023912286](https://linkedin.com/in/harsh-singh-023912286)

---

## ⭐ Show Your Support

If you found this project helpful, please consider giving it a star on GitHub! 🌟
