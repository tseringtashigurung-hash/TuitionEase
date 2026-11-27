# TuitionEase

**TuitionEase – A Web-Based Tuition Center Management System with Online Fee Payment**

A web application designed for small and medium tuition and coaching centers in Nepal.
It consolidates student records, attendance, exam results, fee collection, online payment,
and learning resource sharing into one platform with role-based access for admins, teachers,
and students.

---

## Tech Stack

| Layer            | Technology                              |
|------------------|-----------------------------------------|
| Frontend         | Next.js (JavaScript)                    |
| Backend          | Python – Django                         |
| Database         | PostgreSQL                              |
| File Storage     | Django media storage                    |
| Payment Gateway  | eSewa / Khalti (sandbox) and Cash       |
| Version Control  | Git & GitHub                            |
| Design Tools     | Figma (UI mockups), draw.io (diagrams)  |
| API Testing      | Postman                                 |

> **TODO: API approach to be decided** – Django will serve data to Next.js through an API.
> The specific library or approach has not been chosen yet.

---

## User Roles

- **Admin** – full access to all modules
- **Teacher** – attendance, results, resource sharing, alerts
- **Student** – view own attendance, results, resources, fee statement; make payments

---

## Modules

| #  | Module                                        | Description                                                                        |
|----|-----------------------------------------------|------------------------------------------------------------------------------------|
| 1  | Accounts & Login                              | User registration and role-based login (Admin, Teacher, Student)                   |
| 2  | Student / Teacher / Course / Batch Management | CRUD operations for all four entities                                              |
| 3  | Attendance Tracking                           | Admin marks attendance; teachers and students can view                             |
| 4  | Exam & Result Management                      | Teachers enter results; students view own results                                  |
| 5  | Learning Resource Sharing                     | Teachers upload notes, documents, links per batch; students view/download          |
| 6  | Fee Management                                | Monthly fee statements, due tracking, mode of payment, receipts                    |
| 7  | Online Fee Payment                            | eSewa / Khalti sandbox payments and Cash recording                                 |
| 8  | At-Risk Student Alert                         | Rule-based alerts on low attendance or marks (thresholds: TODO)                    |
| 9  | Dashboard & Reports                           | Summary of fees collected, pending dues, and attendance                            |
| 10 | Responsive Design                             | Mobile and desktop responsive layout (handled in frontend)                         |

---

## Development Iterations (Roadmap)

**Methodology: Iterative Model – Plan → Design → Implement → Test → Review**

| Iteration | Focus                                                                                                    |
|-----------|----------------------------------------------------------------------------------------------------------|
| 1         | Core system: database setup, authentication, role-based login (Admin, Teacher, Student)                  |
| 2         | Fee management module and online payment integration (eSewa / Khalti)                                    |
| 3         | Attendance tracking, exam results, learning resource sharing; review and improve earlier modules         |
| 4         | Dashboard, at-risk student alert; system-wide refinement, final testing and documentation                |

---

## Project Deliverables

- Web application (fully functional)
- Source code repository (Git / GitHub)
- PostgreSQL database
- Project report
- Testing report (unit, integration, user acceptance testing)
- Presentation / demonstration
- Setup guide (installation, configuration, usage)

---

## How to Run

> **TODO** – Fill in this section once the development environment is configured.

### Backend (Django)

```bash
# TODO: add setup steps (create virtualenv, install requirements, configure DB, run migrations, start server)
```

### Frontend (Next.js)

```bash
# TODO: add setup steps (npm install, set .env.local, npm run dev)
```

---

## Project Information

- **Student:** Tsering Tashi Gurung
- **Module:** CS6P05NP – Final Year Project
- **Institution:** Informatics College Pokhara / London Metropolitan University
