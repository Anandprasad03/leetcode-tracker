# LeetCode Tracker

A backend application built with **Spring Boot and PostgreSQL** that helps users track their LeetCode problem-solving progress, manage solved questions, and maintain personal notes for each problem.

## Features

- **User Authentication:** Secure signup and login functionality.
- **JWT Authentication:** Stateless authentication using JSON Web Tokens.
- **Password Encryption:** Passwords securely hashed using BCrypt.
- **Add Questions:** Add LeetCode problems to your personal solved list.
- **View Questions:** Retrieve all questions associated with the authenticated user.
- **Delete Questions:** Remove questions from your personal solved list.
- **Personal Notes:** Add and update notes for individual questions.
- **Dashboard Statistics:** View your total solved questions and difficulty-wise statistics.
- **User-specific Data:** Each user has an independent question list and personal notes.

## Tech Stack

| Technology | Purpose |
|---|---|
| Java | Programming Language |
| Spring Boot | Backend Framework |
| Spring Security | Authentication and Authorization |
| Spring Data JPA | Database Operations |
| PostgreSQL | Relational Database |
| Supabase | Hosted PostgreSQL Database |
| JWT | Token-based Authentication |
| BCrypt | Password Hashing |
| Maven | Dependency Management |
| Postman | API Testing |

## Project Structure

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

## Database Design

The application uses three main entities:

### 1. User
Stores user account information such as username, email, and encrypted password.

### 2. Problem
Stores common LeetCode problem information, including title, difficulty, topic, and LeetCode URL.

### 3. UserQuestion
Acts as a junction entity between users and problems. Stores user-specific information, including personal notes.

**Database relationship:**

- One user can have multiple questions.
- One problem can belong to multiple users.
- A user cannot add the same problem more than once.
- Personal notes are stored separately for each user.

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
| DELETE | `/api/questions/{title}` | Delete a question from user's list |
| PUT | `/api/questions/{questionId}/notes` | Update personal notes |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Get dashboard statistics |

## Authentication

The application uses JWT-based authentication.

1. Register or log in to receive an access token.
2. Include the token in the Authorization header for protected endpoints.

```http
Authorization: Bearer <your-jwt-token>
```

JWT tokens expire after 24 hours.

## Getting Started

### Prerequisites

- Java JDK
- Maven
- PostgreSQL database or Supabase account
- Postman (for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/Anandprasad03/leetcode-tracker.git
```

### 2. Navigate to the Project

```bash
cd leetcode-tracker
```

### 3. Configure Environment Variables

Configure the following environment variables:

```text
DB_PASSWORD=your_database_password
JWT_SECRET=your_base64_encoded_secret
```

### 4. Configure Database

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

### 5. Run the Application

Using Maven:

```bash
mvn spring-boot:run
```

The application will start at:

```text
http://localhost:8080
```

## Security

- Passwords are stored using BCrypt hashing.
- Protected endpoints require JWT authentication.
- Spring Security manages authentication and authorization.
- Users can access and modify only their own question records and notes.

## Future Improvements

- Frontend integration.
- LeetCode API integration.
- Advanced filtering and searching.
- Progress visualization and analytics.

## Author

**Anand Prasad**

- GitHub: [Anandprasad03](https://github.com/Anandprasad03)

---

*Built to practice backend development, REST API design, database relationships, and secure authentication using Spring Boot.*
