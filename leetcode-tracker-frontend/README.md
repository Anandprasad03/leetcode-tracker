# LeetCode Tracker

A full-stack web application that helps users track their LeetCode problem-solving progress, organize solved problems, maintain personal notes, and visualize their progress through an interactive dashboard.

## Features

### Authentication
- Secure user signup and login.
- JWT-based authentication.
- Password encryption using BCrypt.
- Protected application routes.
- Automatic token attachment to API requests.

### Question Management
- Add LeetCode problems to your personal solved list.
- View all saved questions.
- Delete questions from your personal list.
- Filter questions by difficulty: Easy, Medium, and Hard.
- Search questions by title or topic.
- Open the original LeetCode problem directly.

### Personal Notes
- Maintain separate notes for each question.
- Edit and update notes.
- Dedicated **My Notes** section to access saved notes.
- View and edit notes without modifying shared problem information.

### Dashboard and Analytics
- View total solved questions.
- Track Easy, Medium, and Hard question counts.
- Visualize difficulty-wise progress using charts.
- Compare solved questions across difficulty levels.
- View topic-wise problem-solving progress.

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development and build tool |
| Tailwind CSS | Styling and responsive UI |
| React Router | Client-side routing |
| Axios | Backend API communication |
| Lucide React | Icons |
| Recharts | Dashboard charts |

### Backend

| Technology | Purpose |
|---|---|
| Java | Programming language |
| Spring Boot | Backend framework |
| Spring Security | Authentication and authorization |
| Spring Data JPA | Database operations |
| PostgreSQL | Relational database |
| Supabase | Hosted PostgreSQL database |
| JWT | Token-based authentication |
| BCrypt | Password hashing |
| Maven | Dependency management |

---

## Project Structure

### Backend

```text
src/main/java/com/leetcode/tracker/
│
├── config/
│   ├── SecurityConfig.java
│   └── JwtAuthenticationFilter.java
│
├── dto/
│   ├── AuthResponseDto.java
│   ├── LoginDto.java
│   ├── SignupDto.java
│   ├── StatsDto.java
│   ├── UserResponseDto.java
│   └── QuestionDto.java
│
├── controller/
│   ├── UserController.java
│   └── QuestionController.java
│
├── entity/
│   ├── User.java
│   ├── Problem.java
│   └── UserQuestion.java
│
├── exception/
│   ├── GlobalExceptionHandler.java
│   ├── DuplicateResourceException.java
│   ├── ResourceNotFoundException.java
│   └── IncorrectPasswordException.java
│
├── repository/
│   ├── QuestionRepository.java
│   ├── UserQuestionRepository.java
│   └── UserRepository.java
│
├── service/
│   ├── JwtService.java
│   ├── UserService.java
│   ├── CustomUserDetailsService.java
│   └── QuestionService.java
│
└── LeetcodeTrackerApplication.java
```

### Frontend

```text
frontend/
│
├── src/
│   │
│   ├── api/
│   │   ├── axiosInstance.js
│   │   └── authApi.js
│   │
│   ├── components/
│   │   ├── MainLayout.jsx
│   │   └── LoadingButton.jsx
│   │
│   ├── context/
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Questions.jsx
│   │   └── Notes.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## Database Design

The application uses three main entities.

### 1. User

Stores user account information such as username, email, and encrypted password.

### 2. Problem

Stores common LeetCode problem information, including title, difficulty, topic, and LeetCode URL.

### 3. UserQuestion

Acts as a junction entity between users and problems. Stores user-specific information, including personal notes.

**Database relationships:**

- One user can have multiple questions.
- One problem can belong to multiple users.
- A user cannot add the same problem more than once.
- Personal notes are stored separately for each user.
- Deleting a question from one user's list does not delete the shared problem or affect other users.

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/signup` | Register a new user |
| POST | `/api/users/login` | Authenticate and receive JWT |
| GET | `/api/users/me` | Get authenticated user |

### Questions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/questions` | Add a question |
| GET | `/api/questions` | Get all user's questions |
| GET | `/api/questions/easy` | Get Easy questions |
| GET | `/api/questions/medium` | Get Medium questions |
| GET | `/api/questions/hard` | Get Hard questions |
| DELETE | `/api/questions/{title}` | Delete a question from user's list |
| PUT | `/api/questions/{questionId}/notes` | Update personal notes |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Get dashboard statistics |

---

## Frontend and Backend Integration

The frontend communicates with the Spring Boot backend using Axios.

- The backend API base URL is configured in `axiosInstance.js`.
- JWT tokens are stored in local storage after successful login.
- An Axios request interceptor automatically attaches the JWT token to authenticated requests.
- React Router manages navigation between application pages.
- Protected routes prevent unauthenticated users from accessing the dashboard, questions, and notes pages.
- Recharts is used to visualize question-solving statistics.

---

## Getting Started

### Prerequisites

- Java JDK
- Maven
- Node.js and npm
- PostgreSQL database or Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/Anandprasad03/leetcode-tracker.git
cd leetcode-tracker
```

### 2. Configure Backend Environment Variables

Configure the following environment variables:

```text
DB_PASSWORD=your_database_password
JWT_SECRET=your_base64_encoded_secret
```

### 3. Configure Database

Update `src/main/resources/application.properties`:

```properties
spring.application.name=leetcode-tracker

spring.datasource.url=jdbc:postgresql://<host>:5432/postgres
spring.datasource.username=<database_username>
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=${JWT_SECRET}
jwt.expiration=86400000
```

### 4. Run the Backend

```bash
mvn spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## Security

- Passwords are stored using BCrypt hashing.
- Protected endpoints require JWT authentication.
- JWT tokens expire after 24 hours.
- Spring Security manages authentication and authorization.
- Users can access and modify only their own question records and notes.

---

## Future Improvements

- LeetCode API integration.
- Automatic synchronization of solved problems.
- More detailed progress analytics.
- Streak tracking and daily goals.
- Additional filtering and sorting options.

---

## Author

**Anand Prasad**

- GitHub: [Anandprasad03](https://github.com/Anandprasad03)

---

*Built to practice full-stack development, REST API design, database relationships, authentication, and interactive data visualization.*