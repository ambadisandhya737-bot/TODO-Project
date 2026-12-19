# Full Stack To-Do List Management System

A beginner-friendly Full Stack **To-Do List Management System** built with **ASP.NET Core Web API**, **Entity Framework Core**, **Microsoft SQL Server**, and **Angular**.

## Features
- Add a new task with title & description
- View all tasks
- View task by ID (via API & Swagger)
- Edit / update existing tasks
- Delete tasks
- Mark tasks as completed / pending
- Filter tasks (**All**, **Pending**, **Completed**)
- Search tasks by title
- Input validation on both frontend and backend
- Clean, responsive UI with the heading **My To-Do List**

## Technology Stack
- **Backend:** C#, ASP.NET Core Web API (.NET 9), Entity Framework Core 9, Swagger (Swashbuckle)
- **Frontend:** Angular, TypeScript, HTML, CSS, HttpClient
- **Database:** Microsoft SQL Server (`TodoDB` -> `Tasks` table)
- **Version Control:** Git & GitHub

## Folder Structure
```text
TodoManagementSystem/
├── Backend/
│   └── TodoAPI/           # ASP.NET Core Web API
├── Frontend/
│   └── todo-angular/      # Angular Frontend
├── Database/
│   └── TodoDB.sql         # SQL Server database & table script
├── Screenshots/           # Place app screenshots here
├── README.md
└── .gitignore
```

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all tasks (supports `?search=` and `?status=pending\|completed`) |
| `GET` | `/api/tasks/{id}` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/{id}` | Update an existing task |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

Swagger UI: `http://localhost:5100/swagger`

## How to Run Locally

### 1. Database Setup
Run `Database/TodoDB.sql` in SQL Server Management Studio (SSMS) or via `sqlcmd` against your local SQL Server instance.

### 2. Backend (ASP.NET Core Web API)
```powershell
cd Backend/TodoAPI
dotnet run
```
The API starts at `http://localhost:5100` (Swagger at `http://localhost:5100/swagger`).

### 3. Frontend (Angular)
```powershell
cd Frontend/todo-angular
npm start
```
Open `http://localhost:4200` in your browser.

## Push to GitHub
```powershell
git init
git add .
git commit -m "Initial commit: Full Stack Todo Management System"
git branch -M main
git remote add origin https://github.com/ambadisandhya737-bot/TodoManagementSystem.git
git push -u origin main
```

> **Security Note:** Never commit database passwords, API keys, or secrets to GitHub. Local override files (`appsettings.Local.json`, `.env`) are already listed in `.gitignore`.
