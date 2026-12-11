
# 🚀 SHAKEEL.DEV — Developer Portfolio

A modern, responsive and premium personal portfolio website built to showcase my skills, projects, technical knowledge and development journey as a Python Full Stack Developer.

## 👨‍💻 About Me

Hi, I'm **Shaik Shakeel**, a B.Tech Computer Science and Engineering (IoT) graduate and aspiring Python Full Stack Developer.

I am passionate about building responsive web applications, backend systems and real-world technology solutions.

- 🎓 Qualification: B.Tech CSE – IoT
- 💻 Role: Python Full Stack Developer (Fresher)
- 🐍 Backend: Python, FastAPI, Django
- 🌐 Frontend: HTML, CSS, JavaScript, React.js
- 🗄️ Database: MongoDB, MySQL
- 🚀 Goal: Build scalable and impactful applications

## ✨ Features

- Premium and responsive portfolio design
- Interactive hero section with typing animation
- About me and technical skills sections
- Projects showcase
- YouTube channel section
- Social media links
- Contact form with backend integration
- FastAPI REST API
- MongoDB contact message storage
- Admin login and contact message dashboard
- View and delete contact messages

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Font Awesome
- Devicon

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### Database
- MongoDB
- PyMongo

### Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## 📁 Project Structure

```text
SHAKEEL-DEVELOPER-HUB/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── admin.html
│   └── shakeel.jpg
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   └── routes.py
│
├── .env
├── requirements.txt
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shakeel645/SHAKEEL-DEVELOPER-HUB.git
```

### 2. Open the Project

```bash
cd SHAKEEL-DEVELOPER-HUB
```

### 3. Install Dependencies

```bash
py -m pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=shakeel_portfolio
ADMIN_API_KEY=your_private_admin_key
```

Replace `your_private_admin_key` with your own secret key.

### 5. Start MongoDB

Make sure MongoDB is installed and running locally.

### 6. Run the Backend

```bash
cd backend
py -m uvicorn app:app --reload
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 7. Run the Frontend

Open `frontend/index.html` using VS Code Live Server.

Admin Dashboard:

Open `frontend/admin.html` using Live Server.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome |
| GET | `/api/health` | Check backend and database |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/admin/contacts` | Retrieve contact messages |
| DELETE | `/api/admin/contacts/{message_id}` | Delete a message |

Admin endpoints require the `X-Admin-Key` request header.

## 📌 Featured Projects

### 1. Secure Digital Health Vault
A digital platform concept for secure health information management and patient-clinic communication.

### 2. Plant Leaf Disease Detection
A machine learning project using CNN and image processing to identify plant leaf diseases.

### 3. TaskNova
A task management web application built using Python Flask and SQLite.

## 🔐 Security Notes

- Never upload `.env` to GitHub.
- Never expose your admin API key in public source code.
- Configure environment variables securely.
- Use HTTPS and proper authentication before production deployment.

## 🚀 Future Improvements

- JWT-based admin authentication
- Cloud MongoDB integration
- Portfolio analytics dashboard
- Email notifications
- Deployment and production configuration
- Enhanced security and validation

## 📬 Contact

**Shaik Shakeel**

- GitHub: https://github.com/shakeel645
- YouTube: Coding Tech With Shakeel

## ⭐ Support

If you find this project interesting, consider giving it a star on GitHub.

---

**Built with passion by Shaik Shakeel ❤️**
