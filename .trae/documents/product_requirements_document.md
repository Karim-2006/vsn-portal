## 1. Product Overview

A comprehensive web-based management system for cricket academies to streamline student registration, attendance tracking, performance monitoring, and administrative operations. This platform enables coaches and administrators to efficiently manage academy operations while providing students with personalized dashboards to track their progress and stay updated with academy announcements.

The portal solves the problem of manual academy management by digitizing student records, attendance, performance tracking, and communication between coaches and students, making cricket academy operations more efficient and data-driven.

## 2. Core Features

### 2.1 User Roles

| Role    | Registration Method                          | Core Permissions                                                                                         |
| ------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Student | Public registration form with admin approval | View personal profile, attendance history, performance stats, feedback, announcements                    |
| Admin   | Pre-configured admin accounts                | Full system access including student management, attendance marking, performance tracking, announcements |

### 2.2 Feature Module

The Cricket Academy Management Portal consists of the following main pages:

1. **Login Page**: User authentication with role-based redirect
2. **Student Registration Page**: Public registration form with photo upload
3. **Student Dashboard**: Profile view, attendance history, performance stats, feedback, announcements
4. **Admin Dashboard**: Analytics overview, quick actions, student management
5. **Student Management Page**: Search, view, edit, deactivate students
6. **Attendance Management Page**: Daily attendance marking, reports, history
7. **Performance Tracking Page**: Add match/session records, view performance history
8. **Announcements Page**: Create, edit, delete announcements

### 2.3 Page Details

| Page Name             | Module Name            | Feature description                                                                              |
| --------------------- | ---------------------- | ------------------------------------------------------------------------------------------------ |
| Login Page            | Authentication Form    | Login with email/password, JWT token generation, role-based navigation                           |
| Student Registration  | Registration Form      | Collect personal info, guardian info, role selection, medical info, photo upload with validation |
| Student Dashboard     | Profile Section        | Display student photo, personal details, medical info with edit capability                       |
| Student Dashboard     | Attendance History     | Show attendance records with date filter, present/absent status                                  |
| Student Dashboard     | Performance Stats      | Display runs, wickets, fitness scores in table/graph format                                      |
| Student Dashboard     | Coach Feedback         | Read coach comments and feedback on performance                                                  |
| Student Dashboard     | Announcements          | View latest academy announcements with timestamps                                                |
| Student Dashboard     | Schedule View          | Display upcoming training sessions and matches                                                   |
| Admin Dashboard       | Analytics Cards        | Show total students, new registrations, age group distribution                                   |
| Admin Dashboard       | Quick Actions          | Quick access to attendance, performance tracking, announcements                                  |
| Student Management    | Student Search         | Search students by name, role, or other criteria                                                 |
| Student Management    | Student Profile View   | Display complete student information with photo                                                  |
| Student Management    | Student Edit Form      | Update student information, change status, upload new photo                                      |
| Attendance Management | Daily Attendance       | Mark attendance for multiple students with date selection                                        |
| Attendance Management | Attendance Reports     | Generate attendance reports by date range or student                                             |
| Performance Tracking  | Add Performance Record | Input runs, wickets, fitness scores, remarks for matches/sessions                                |
| Performance Tracking  | Performance History    | View performance trends over time with graphs                                                    |
| Announcements         | Create Announcement    | Add new announcements with title, content, priority                                              |
| Announcements         | Manage Announcements   | Edit existing announcements, delete outdated ones                                                |

## 3. Core Process

### Student Flow

1. Student accesses registration page and fills out form with personal details, guardian information, role selection, and uploads photo
2. System validates input and saves to database (pending admin approval if enabled)
3. Student receives login credentials via email
4. Student logs in using email and password
5. JWT token is generated and stored in browser
6. Student dashboard loads showing profile, attendance, performance stats
7. Student can view announcements and schedules
8. Student can update profile photo and personal information

### Admin Flow

1. Admin logs in with pre-configured credentials
2. Admin dashboard shows academy overview with key metrics
3. Admin can search and manage all student records
4. Admin marks daily attendance for students
5. Admin adds performance records after matches/sessions
6. Admin creates and manages announcements
7. Admin generates attendance and performance reports

```mermaid
graph TD
    A[Login Page] --> B{Role Check}
    B -->|Student| C[Student Dashboard]
    B -->|Admin| D[Admin Dashboard]
    C --> E[View Profile]
    C --> F[View Attendance]
    C --> G[View Performance]
    C --> H[View Announcements]
    D --> I[Student Management]
    D --> J[Attendance Management]
    D --> K[Performance Tracking]
    D --> L[Announcements]
    I --> M[Search Students]
    I --> N[Edit Student]
    J --> O[Mark Attendance]
    J --> P[Generate Reports]
    K --> Q[Add Performance]
    K --> R[View History]
    L --> S[Create Announcement]
    L --> T[Manage Announcements]
```

## 4. User Interface Design

### 4.1 Design Style

* **Primary Colors**: Deep blue (#1e40af) for headers, emerald (#059669) for success states

* **Secondary Colors**: Light gray (#f3f4f6) for backgrounds, white for cards

* **Button Style**: Rounded corners (8px radius), subtle shadows on hover

* **Font**: Inter for headings, system-ui for body text

* **Layout Style**: Sidebar navigation with main content area, card-based information display

* **Icons**: Heroicons for consistent iconography throughout the application

### 4.2 Page Design Overview

| Page Name             | Module Name        | UI Elements                                                                                       |
| --------------------- | ------------------ | ------------------------------------------------------------------------------------------------- |
| Login Page            | Auth Form          | Centered card layout, gradient background, input fields with icons, primary blue submit button    |
| Student Registration  | Registration Form  | Multi-step form with progress indicator, file upload drag-and-drop area, form validation messages |
| Student Dashboard     | Profile Section    | Circular profile photo, information cards with icons, clean typography hierarchy                  |
| Student Dashboard     | Attendance History | Calendar view with color-coded attendance status, list view toggle option                         |
| Student Dashboard     | Performance Stats  | Interactive charts using Chart.js, data tables with sorting capability                            |
| Admin Dashboard       | Analytics Cards    | Metric cards with icons, percentage change indicators, responsive grid layout                     |
| Student Management    | Student List       | Searchable data table with pagination, action buttons per row, filter dropdowns                   |
| Attendance Management | Attendance Grid    | Checkbox grid for quick marking, date picker, bulk action buttons                                 |

### 4.3 Responsiveness

* **Desktop-first** approach with mobile optimization

* Sidebar collapses to hamburger menu on mobile devices

* Data tables become horizontally scrollable on smaller screens

* Form layouts adapt from multi-column to single-column on mobile

* Touch-friendly button sizes (minimum 44px height)

### 4.4 Loading States & Notifications

* Skeleton loaders for data-heavy components

* Toast notifications for success/error messages

* Progress indicators for file uploads

* Loading spinners for API calls

* Optimistic UI updates where appropriate

