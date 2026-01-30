## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[Vue 3 Frontend Application]
    B --> C[Express.js Backend API]
    C --> D[PostgreSQL Database]
    C --> E[Prisma ORM]
    C --> F[JWT Authentication]
    C --> G[File Storage Service]

    subgraph "Frontend Layer"
        B
    end

    subgraph "Backend Layer"
        C
        E
        F
    end

    subgraph "Data Layer"
        D
    end

    subgraph "Storage Layer"
        G
    end
```

## 2. Technology Description
- **Frontend**: Vue 3 (Composition API) + Vite + Tailwind CSS + Pinia + Vue Router
- **Initialization Tool**: Vite (vue-ts template)
- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT with refresh tokens
- **File Storage**: Local storage or S3-compatible service

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| /login | Authentication page for students and admins |
| /register | Student registration form |
| /student/dashboard | Student dashboard with profile and stats |
| /admin/dashboard | Admin dashboard with analytics |
| /admin/students | Student management interface |
| /admin/attendance | Attendance marking and reports |
| /admin/performance | Performance tracking and history |
| /admin/announcements | Announcement management |
| /profile | User profile editing |

## 4. API Definitions

### 4.1 Authentication APIs
```
POST /api/auth/login
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| email | string | true | User email address |
| password | string | true | User password |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| token | string | JWT access token |
| refreshToken | string | JWT refresh token |
| user | object | User data with role |

```
POST /api/auth/refresh
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| refreshToken | string | true | JWT refresh token |

### 4.2 Student APIs
```
GET /api/students
```
Response: Array of student objects with pagination

```
POST /api/students
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| firstName | string | true | Student first name |
| lastName | string | true | Student last name |
| email | string | true | Student email |
| password | string | true | Student password |
| dateOfBirth | date | true | Date of birth |
| guardianName | string | true | Guardian name |
| guardianPhone | string | true | Guardian phone |
| role | string | true | Player role (batsman/bowler/all-rounder) |
| medicalInfo | string | false | Medical information |
| photo | file | false | Student photo |

```
PUT /api/students/:id
```
Request: Partial student object for updates

```
DELETE /api/students/:id
```
Response: Success status

### 4.3 Attendance APIs
```
POST /api/attendance
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| studentId | string | true | Student ID |
| date | date | true | Attendance date |
| status | string | true | Status (present/absent) |

```
GET /api/attendance?studentId=&dateFrom=&dateTo=
```
Response: Array of attendance records

### 4.4 Performance APIs
```
POST /api/performance
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| studentId | string | true | Student ID |
| matchType | string | true | Type of match/session |
| runs | number | false | Runs scored |
| wickets | number | false | Wickets taken |
| fitnessScore | number | false | Fitness rating (1-10) |
| remarks | string | false | Coach remarks |
| date | date | true | Performance date |

## 5. Server Architecture Diagram

```mermaid
graph TD
    A[Client Request] --> B[Express Router]
    B --> C[Auth Middleware]
    C --> D[Role Guard Middleware]
    D --> E[Controller Layer]
    E --> F[Service Layer]
    F --> G[Prisma ORM]
    G --> H[(PostgreSQL)]
    
    E --> I[File Service]
    I --> J[Local/S3 Storage]
    
    E --> K[Error Handler]
    K --> L[Error Response]
    
    subgraph "Request Processing"
        B
        C
        D
    end
    
    subgraph "Business Logic"
        E
        F
    end
    
    subgraph "Data Access"
        G
        H
    end
```

## 6. Data Model

### 6.1 Entity Relationship Diagram
```mermaid
erDiagram
    USER ||--o{ STUDENT : "can be"
    USER ||--o{ ADMIN : "can be"
    STUDENT ||--o{ ATTENDANCE : "has"
    STUDENT ||--o{ PERFORMANCE : "has"
    STUDENT ||--o{ FEEDBACK : "receives"
    ADMIN ||--o{ ANNOUNCEMENT : "creates"
    ADMIN ||--o{ FEEDBACK : "provides"
    ADMIN ||--o{ SCHEDULE : "manages"

    USER {
        string id PK
        string email UK
        string password_hash
        string role
        datetime created_at
        datetime updated_at
    }

    STUDENT {
        string id PK
        string user_id FK
        string first_name
        string last_name
        date date_of_birth
        string guardian_name
        string guardian_phone
        string player_role
        string medical_info
        string photo_url
        boolean is_active
        datetime created_at
        datetime updated_at
    }

    ADMIN {
        string id PK
        string user_id FK
        string first_name
        string last_name
        string phone
        datetime created_at
    }

    ATTENDANCE {
        string id PK
        string student_id FK
        date attendance_date
        string status
        datetime created_at
    }

    PERFORMANCE {
        string id PK
        string student_id FK
        string match_type
        int runs
        int wickets
        int fitness_score
        string remarks
        date performance_date
        datetime created_at
    }

    ANNOUNCEMENT {
        string id PK
        string admin_id FK
        string title
        string content
        string priority
        datetime created_at
        datetime updated_at
    }

    FEEDBACK {
        string id PK
        string student_id FK
        string admin_id FK
        string content
        datetime created_at
    }

    SCHEDULE {
        string id PK
        string admin_id FK
        string title
        string description
        datetime schedule_date
        string type
        datetime created_at
    }
```

### 6.2 Data Definition Language (Prisma Schema)
```prisma
// This is your Prisma schema file
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  password_hash String
  role          UserRole
  created_at    DateTime  @default(now())
  updated_at    DateTime  @updatedAt
  
  student       Student?
  admin         Admin?
  
  @@map("users")
}

model Student {
  id             String        @id @default(uuid())
  user_id        String        @unique
  first_name     String
  last_name      String
  date_of_birth  DateTime
  guardian_name  String
  guardian_phone String
  player_role    PlayerRole
  medical_info   String?
  photo_url      String?
  is_active      Boolean       @default(true)
  created_at     DateTime      @default(now())
  updated_at     DateTime      @updatedAt
  
  user           User          @relation(fields: [user_id], references: [id])
  attendances    Attendance[]
  performances   Performance[]
  feedbacks      Feedback[]
  
  @@map("students")
}

model Admin {
  id          String         @id @default(uuid())
  user_id     String         @unique
  first_name  String
  last_name   String
  phone       String
  created_at  DateTime       @default(now())
  
  user        User           @relation(fields: [user_id], references: [id])
  announcements Announcement[]
  feedbacks   Feedback[]
  schedules   Schedule[]
  
  @@map("admins")
}

model Attendance {
  id              String      @id @default(uuid())
  student_id      String
  attendance_date DateTime    @db.Date
  status          AttendanceStatus
  created_at      DateTime    @default(now())
  
  student         Student     @relation(fields: [student_id], references: [id])
  
  @@unique([student_id, attendance_date])
  @@map("attendance")
}

model Performance {
  id            String      @id @default(uuid())
  student_id    String
  match_type    String
  runs          Int?
  wickets       Int?
  fitness_score Int?        @db.SmallInt
  remarks       String?
  performance_date DateTime @db.Date
  created_at    DateTime    @default(now())
  
  student       Student     @relation(fields: [student_id], references: [id])
  
  @@map("performance")
}

model Announcement {
  id         String      @id @default(uuid())
  admin_id   String
  title      String
  content    String
  priority   Priority
  created_at DateTime    @default(now())
  updated_at DateTime    @updatedAt
  
  admin      Admin       @relation(fields: [admin_id], references: [id])
  
  @@map("announcements")
}

model Feedback {
  id         String      @id @default(uuid())
  student_id String
  admin_id   String
  content    String
  created_at DateTime    @default(now())
  
  student    Student     @relation(fields: [student_id], references: [id])
  admin      Admin       @relation(fields: [admin_id], references: [id])
  
  @@map("feedback")
}

model Schedule {
  id           String      @id @default(uuid())
  admin_id     String
  title        String
  description  String?
  schedule_date DateTime
  type         ScheduleType
  created_at   DateTime    @default(now())
  
  admin        Admin       @relation(fields: [admin_id], references: [id])
  
  @@map("schedules")
}

enum UserRole {
  STUDENT
  ADMIN
}

enum PlayerRole {
  BATSMAN
  BOWLER
  ALL_ROUNDER
  WICKET_KEEPER
}

enum AttendanceStatus {
  PRESENT
  ABSENT
}

enum Priority {
  LOW
  MEDIUM
  HIGH
}

enum ScheduleType {
  TRAINING
  MATCH
  EVENT
}
```

### 6.3 Database Indexes and Performance
```sql
-- Performance indexes
CREATE INDEX idx_students_user_id ON students(user_id);
CREATE INDEX idx_students_active ON students(is_active);
CREATE INDEX idx_students_name ON students(first_name, last_name);
CREATE INDEX idx_attendance_student_date ON attendance(student_id, attendance_date);
CREATE INDEX idx_performance_student_date ON performance(student_id, performance_date);
CREATE INDEX idx_announcements_priority ON announcements(priority, created_at DESC);
CREATE INDEX idx_feedback_student ON feedback(student_id, created_at DESC);

-- Security policies (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance ENABLE ROW LEVEL SECURITY;
```

## 7. Security Implementation

### 7.1 JWT Configuration
```javascript
// JWT settings
const JWT_CONFIG = {
  accessTokenExpiry: '15m',
  refreshTokenExpiry: '7d',
  algorithm: 'HS256',
  issuer: 'cricket-academy-api'
};

// Rate limiting
const RATE_LIMIT_CONFIG = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
};
```

### 7.2 Middleware Stack
1. **CORS Middleware**: Configure allowed origins
2. **Rate Limiting**: Prevent abuse
3. **Helmet**: Security headers
4. **JWT Auth**: Token validation
5. **Role Guard**: Permission checking
6. **Input Validation**: Request sanitization
7. **Error Handler**: Centralized error handling

### 7.3 File Upload Security
- File type validation (images only)
- File size limits (5MB max)
- Filename sanitization
- Secure storage paths
- Virus scanning (optional)