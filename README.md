# 🌾 Enterprise Agro Marketplace Management System

<p align="center">
  <img src="assets/banner.png" alt="Enterprise Agro Marketplace Management System Banner">
</p>

<p align="center">

<p align="center">

<a href="LIVE_DEMO">
<img src="https://img.shields.io/badge/Live_Demo-Online-success?style=for-the-badge">

</a>

<a href="YOUR_GITHUB">

<img src="https://img.shields.io/badge/Source_Code-GitHub-black?style=for-the-badge">

</a>

<a href="#installation--local-setup">

<img src="https://img.shields.io/badge/Get_Started-Installation-blue?style=for-the-badge">

</a>

</p>

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.6-brightgreen)
![Angular](https://img.shields.io/badge/Angular-13.0.3-red)
![MySQL](https://img.shields.io/badge/MySQL-8.0.45-blue)
![JWT](https://img.shields.io/badge/JWT-Secured-success)
![REST API](https://img.shields.io/badge/REST-183_APIs-informational)
![Database](https://img.shields.io/badge/Database-51_Tables-blueviolet)
![License](https://img.shields.io/badge/License-MIT-yellow)

</p>

<p align="center">

A full-stack enterprise-grade **B2B Procurement & Supply Chain Management Platform** built with **Angular**, **Spring Boot**, **Spring Security**, **JWT Authentication**, and **MySQL**.

</p>

---

## 🎥 Project Demo

Watch the demonstration of the Enterprise Agro Marketplace Management System:

https://github.com/user-attachments/assets/4530292d-c35b-4bad-aca1-ffebdee6b539

---

## ✨ Project at a Glance

| Feature | Value |
|----------|------:|
| 🏢 Business Type | Enterprise B2B Procurement Platform |
| 👥 User Roles | 3 (Admin, Supplier, Buyer) |
| 🔌 REST APIs | 183 |
| 🗄️ Database Tables | 51 |
| 🧩 Angular Components | 120+ |
| 📦 Feature Modules | 41 |
| 🔐 Security | Spring Security + JWT |
| 🏬 Inventory | Multi-Warehouse |
| 📱 Responsive | Desktop, Tablet & Mobile |

---

# 📑 Table of Contents

- [Project Overview](#-project-overview)
- [Business Problem](#-business-problem)
- [Solution & Key Capabilities](#-solution--key-capabilities)
- [System Modules](#-system-modules)
- [Business Workflow](#-business-workflow)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [REST API Overview](#-rest-api-overview)
- [Installation & Local Setup](#-installation--local-setup)
- [Application Preview](#-application-preview)
- [Future Enhancements](#-future-enhancements)
- [About the Developer](#-about-the-developer)
- [License](#-license)

---

# 📖 Project Overview

The **Enterprise Agro Marketplace Management System** is a full-stack, role-based B2B procurement and supply chain management platform designed to digitalize agricultural trading between buyers, suppliers, and administrators.

Traditional agricultural procurement often involves fragmented communication, manual quotation handling, limited inventory visibility, and inefficient order tracking. This platform addresses these challenges by providing a centralized marketplace where buyers can discover products, request quotations, compare supplier offers, place orders, and monitor the complete fulfillment lifecycle.

The system extends beyond a conventional e-commerce platform by incorporating enterprise business processes such as supplier onboarding and approval, product moderation, multi-warehouse inventory management, quotation workflows, shipment management, automated invoice generation, payment processing, analytics dashboards, and business reporting.

Built with a modern three-tier architecture using **Angular**, **Spring Boot**, **MySQL**, and **Spring Security with JWT Authentication**, the platform provides dedicated portals for **Admin**, **Supplier**, and **Buyer**, ensuring that each user interacts with workflows tailored to their responsibilities while maintaining secure, role-based access control.

---

# 🎯 Business Problem

Agricultural procurement frequently relies on manual communication channels, disconnected spreadsheets, phone calls, and paper-based processes. These approaches create several operational challenges:

- Limited visibility into supplier products and inventory.
- Inefficient quotation and price negotiation.
- Manual supplier verification and onboarding.
- Lack of centralized order and shipment tracking.
- Delayed invoice and payment processing.
- Difficulty generating operational and financial reports.
- Limited transparency across the procurement lifecycle.

As organizations grow, these disconnected processes reduce operational efficiency and make procurement management increasingly difficult.

The Enterprise Agro Marketplace Management System addresses these challenges by providing a centralized, secure, and scalable digital platform that connects buyers, suppliers, and administrators throughout the complete procurement lifecycle.

---

# 🚀 Solution & Key Capabilities

The Enterprise Agro Marketplace Management System provides a complete digital ecosystem for managing the agricultural procurement lifecycle. The platform integrates business operations, security, inventory management, financial processes, and analytics into a unified enterprise solution.

## 🔐 Enterprise Security

- Spring Security powered authentication and authorization
- JWT-based secure access control
- Refresh Token mechanism
- Remember Me functionality
- Role-Based Access Control (RBAC)
- Protected REST APIs

---

## 👥 Multi-Role Business Platform

The system provides three dedicated business portals:

- **Admin Portal**
- **Supplier Portal**
- **Buyer Portal**

Each portal contains business-specific modules, dashboards, and workflows designed for its respective role.

---

## 🏢 Supplier Onboarding & Verification

- Supplier self-registration
- Company information submission
- Document verification
- Admin approval workflow
- Pending / Approved / Rejected onboarding states

---

## 📦 Product Lifecycle Management

- Product creation
- Product categorization
- Product media management
- Administrative approval workflow
- Marketplace publishing after approval

---

## 🏬 Multi-Warehouse Inventory Management

- Multiple warehouse support
- Stock monitoring
- Inventory transactions
- Automatic inventory deduction after orders
- Warehouse-based inventory tracking

---

## 💬 Request for Quotation (RFQ)

```text
Buyer Requests Quotation
            │
            ▼
Supplier Submits Quotation
            │
            ▼
Buyer Compares Quotations
            │
            ▼
Buyer Selects Best Offer
            │
            ▼
Purchase Order Created
```

---

## 🛒 Complete Order Lifecycle

- Shopping Cart
- Checkout
- Delivery Information
- Order Processing
- Shipment
- Delivery Tracking

Supported order statuses:

- Pending
- Confirmed
- Processing
- Shipped
- Delivered
- Cancelled

---

## 🚚 Shipment Management

- Shipment creation
- Delivery monitoring
- Shipment tracking
- Logistics workflow

---

## 🧾 Invoice & Payment

- Automatic invoice generation
- Cash on Delivery (COD)
- Demo online payment
- Payment recording
- Invoice management

---

## 📈 Business Intelligence

Enterprise dashboards provide:

- Analytics Dashboard
- Sales Reports
- Order Conversion Reports
- Finance Collection Reports
- Logistics Performance Reports

---

## 🔔 Notification System

The platform includes an integrated in-app notification system to keep Buyers, Suppliers, and Administrators informed throughout the procurement lifecycle.

---

# 🏗️ System Modules

The platform is organized into three independent role-based portals. Each portal is designed around specific business responsibilities and is protected through Spring Security with JWT-based Role-Based Access Control (RBAC).

<p align="center">
  <img src="docs/architecture/rbac-diagram.png" alt="Role-Based Access Control Diagram" width="90%">
</p>

---

## 👨‍💼 Admin Portal

The Admin Portal provides centralized control over platform operations, user governance, marketplace management, approvals, analytics, and business reporting.

| Module | Responsibilities |
|---------|------------------|
| 📊 Dashboard | Business KPIs, operational statistics, and analytics |
| 👥 User & Access Management | Manage users, roles, and permissions |
| 🏢 Company Management | Manage registered companies |
| 🤝 Supplier Management | Review supplier documents and approve/reject suppliers |
| 🛒 Buyer Management | Manage buyer accounts |
| 🗂️ Catalog Management | Categories, subcategories, brands, units, and product attributes |
| 📦 Product Management | Review, approve, and manage marketplace products |
| 🏬 Warehouse & Inventory | Monitor warehouses, inventory, and stock transactions |
| 📑 Order Management | Monitor the complete order lifecycle |
| 🚚 Shipment Management | Track supplier shipments |
| 🧾 Invoice Management | View and manage invoices |
| 💳 Payment Management | Record and monitor payments |
| 📈 Reports & Analytics | Sales, finance, logistics, and order conversion reports |
| ⚙️ Platform Configuration | System administration and configuration |

---

## 🚜 Supplier Portal

The Supplier Portal enables vendors to manage products, inventory, warehouses, quotations, shipments, invoices, and daily business operations.

| Module | Responsibilities |
|---------|------------------|
| 📊 Dashboard | Business overview and supplier KPIs |
| 📦 Product Catalog | Create and manage products |
| 🖼️ Product Media | Upload product images |
| 🧩 Product Variants | Manage product variations |
| 💬 Quotation Management | Respond to buyer RFQs |
| 🛒 Order Management | Process customer orders |
| 🏬 Warehouse Management | Manage multiple warehouses |
| 📦 Inventory Management | Add and monitor stock |
| 🚚 Shipment Management | Create and monitor shipments |
| 🧾 Invoice Management | View automatically generated invoices |
| 👤 Company Profile | Maintain supplier information |
| ⚙️ Account Settings | Personal and business settings |

---

## 🛍️ Buyer Portal

The Buyer Portal provides a complete purchasing experience from product discovery to order completion.

| Module | Responsibilities |
|---------|------------------|
| 📊 Dashboard | Buyer activity overview |
| 🌾 Marketplace | Browse products, suppliers, and categories |
| 🛒 Shopping Cart | Manage products before checkout |
| ❤️ Wishlist | Save products for future purchase |
| 💬 Request for Quotation (RFQ) | Submit quotation requests |
| 📄 Quotation Comparison | Compare supplier quotations |
| 📦 Order Management | View current and previous orders |
| 🚚 Shipment Tracking | Monitor deliveries |
| 🧾 Invoice Management | Access generated invoices |
| 💳 Payment Management | Cash on Delivery and Demo Payment |
| 👤 Company Profile | Maintain buyer profile |
| ⚙️ Account Settings | Personal preferences |
| ❓ Help Center | Access support resources |

---

# 🔄 Business Workflow

The Enterprise Agro Marketplace Management System follows a structured procurement lifecycle connecting Buyers, Suppliers, and Administrators through secure enterprise workflows.

<p align="center">
  <img src="docs/architecture/business-workflow.png" alt="Business Workflow Diagram" width="95%">
</p>

---

## Business Workflow Summary

### Supplier Onboarding

- Supplier Registration
- Company & Document Submission
- Admin Verification
- Approval / Rejection
- Supplier Dashboard Access

### Product Publishing

- Supplier Creates Product
- Product Review
- Product Approval
- Marketplace Publishing

### Procurement Lifecycle

- Buyer Browses Marketplace
- RFQ Submission
- Supplier Quotation
- Buyer Comparison
- Order Creation
- Inventory Update
- Shipment Creation
- Automatic Invoice Generation
- Payment Recording
- Delivery Completion

### Inventory Workflow

Supplier

↓

Warehouse

↓

Inventory

↓

Customer Order

↓

Automatic Stock Reduction

### Order Status Flow

Pending

↓

Confirmed

↓

Processing

↓

Shipped

↓

Delivered

Alternative Flow:

Pending

↓

Cancelled

---

# 🏛️ System Architecture

The application follows a modern three-tier architecture separating presentation, business logic, and persistence into independent layers.

<p align="center">
  <img src="docs/architecture/system-architecture.png" alt="System Architecture Diagram" width="95%">
</p>

---

## Architecture Layers


Presentation Layer

↓

Business Layer

↓

Persistence Layer

### Pattern:

MVC

Repository

Service Layer

Dependency Injection

REST Architecture

### Presentation Layer

Angular 13 provides:

- Responsive UI
- Role-specific dashboards
- Route Guards
- JWT Token Management
- REST API Communication
- Business Workflows

---

### Business Layer

Spring Boot provides:

- Business Logic
- Authentication & Authorization
- RFQ Processing
- Inventory Management
- Order Management
- Shipment Processing
- Invoice Generation
- Payment Processing
- Analytics & Reporting

---

### Persistence Layer

MySQL stores:

- Users
- Roles
- Companies
- Products
- Warehouses
- Inventory
- Quotations
- Orders
- Shipments
- Invoices
- Payments
- Notifications

(51 relational tables)

---

## Security Architecture

<p align="center">
  <img src="docs/architecture/jwt-authentication-flow.png" alt="JWT Authentication Flow" width="90%">
</p>

Security implementation includes:

- Spring Security
- JWT Authentication
- Refresh Token
- Remember Me
- Role-Based Access Control
- Protected REST APIs
- Angular Route Guards

---

# 💻 Technology Stack

## Frontend

| Technology | Purpose |
|------------|---------|
| Angular 13.0.3 | Single Page Application |
| TypeScript | Application Logic |
| HTML5 | User Interface |
| CSS3 | Styling |
| Bootstrap | Responsive Design |
| RxJS | Reactive Programming |

---

## Backend

| Technology | Purpose |
|------------|---------|
| Java 17 | Programming Language |
| Spring Boot | Backend Framework |
| Spring Security | Security |
| JWT | Authentication |
| Spring Data JPA | Data Access |
| Hibernate | ORM |
| Maven | Build Tool |

---

## Database

| Technology | Purpose |
|------------|---------|
| MySQL 8.0.45 | Relational Database |
| 51 Tables | Enterprise Data Model |

---

## Development Tools

| Tool | Purpose |
|------|---------|
| Visual Studio Code | Frontend Development |
| Eclipse IDE | Backend Development |
| Postman | API Testing |
| MySQL Workbench | Database Administration |
| Git | Version Control |
| GitHub | Source Code Hosting |

---

## Project Statistics

| Metric | Value |
|---------|------:|
| Angular Components | **120+** |
| Feature Modules | **41** |
| REST APIs | **183** |
| Database Tables | **51** |
| User Roles | **3** |
| Architecture | **Three-Tier Enterprise Architecture** |
| Security | **Spring Security + JWT** |
| Inventory Model | **Multi-Warehouse** |

---

# 📁 Project Structure

The repository follows a modular full-stack architecture, separating the frontend, backend, documentation, and database resources into clearly defined directories.

```text
enterprise-agro-marketplace-management-system/
│
├── frontend/                     # Angular 13 Client Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   ├── shared/
│   │   │   ├── layout/
│   │   │   ├── features/
│   │   │   └── app-routing.module.ts
│   │   ├── assets/
│   │   └── environments/
│   ├── package.json
│   └── angular.json
│
├── backend/                      # Spring Boot REST API
│   ├── src/
│   ├── uploads/
│   ├── pom.xml
│   └── mvnw
│
├── docs/
│   ├── architecture/
│   └── screenshots/
│
├── database/
│   ├── schema.sql
│   └── README.md
│
├── README.md
├── LICENSE
└── .gitignore
```

---

## Frontend Organization

The Angular application follows a feature-based architecture.

| Folder | Responsibility |
|---------|----------------|
| core | Authentication, Guards, Services |
| shared | Reusable Components, Models, Utilities |
| layout | Header, Sidebar, Dashboard Layout |
| features | Business Modules |
| assets | Images & Static Resources |
| environments | Environment Configuration |

---

## Backend Organization

The Spring Boot backend follows a layered enterprise architecture.

| Layer | Responsibility |
|-------|----------------|
| Controller | REST API Endpoints |
| Service | Business Logic |
| Repository | Database Access |
| Entity | JPA Entity Models |
| Configuration | Security & Application Configuration |
| Resources | Properties & Static Resources |

---

## Design Principles

The project follows modern software engineering principles:

- Layered Architecture
- Separation of Concerns
- Modular Feature Organization
- RESTful API Design
- Role-Based Access Control (RBAC)
- Reusable Components
- Maintainable Code Structure
- Enterprise Scalability

---

# 🗄️ Database Design

The application uses **MySQL 8.0.45** with a normalized relational database consisting of **51 interconnected tables** supporting enterprise procurement operations.

---

## Database Overview

| Property | Value |
|----------|------:|
| Database | MySQL 8.0.45 |
| Tables | **51** |
| ORM | Hibernate (JPA) |
| Data Access | Spring Data JPA |
| Architecture | Relational Database |

---

## Business Domains

The database is organized into the following logical domains:

- Authentication & Security
- Company Management
- Supplier Management
- Buyer Management
- Product Catalog
- Warehouse Management
- Inventory Management
- RFQ Management
- Order Management
- Shipment Management
- Invoice Management
- Payment Management
- Notification System
- Reporting & Analytics

---

## Entity Relationship Diagram

The complete database schema is available in:

```text
database/schema.sql
```

A high-level ER diagram is available in:

```text
docs/architecture/
```

---

# 🔌 REST API Overview

The backend exposes a comprehensive RESTful API supporting all Buyer, Supplier, and Admin business operations.

---

## API Statistics

| Property | Value |
|----------|------:|
| API Architecture | REST |
| Authentication | JWT Bearer Token |
| Authorization | Spring Security RBAC |
| Total APIs | **183** |
| Data Format | JSON |

---

## API Modules

### Authentication

- Login
- Registration
- Refresh Token
- Remember Me
- Logout

---

### User Management

- User
- Company
- Buyer
- Supplier
- Roles
- Permissions

---

### Product Catalog

- Categories
- Products
- Product Images
- Variants
- Marketplace

---

### Inventory

- Warehouses
- Inventory
- Stock Transactions

---

### Procurement

- RFQ
- Supplier Quotations
- Order Management
- Shipment
- Invoice
- Payment

---

### Reporting

- Dashboard Analytics
- Sales Reports
- Finance Collection Reports
- Logistics Reports
- Order Conversion Reports

---

## API Security

Every protected endpoint is secured using:

- Spring Security
- JWT Authentication
- Refresh Token
- Role-Based Authorization

---

# 🚀 Installation & Local Setup

Follow these steps to run the project locally.

---

## Prerequisites

| Software | Version |
|-----------|---------|
| Java | 17 |
| Angular CLI | 13.x |
| Node.js | Latest LTS |
| npm | Latest |
| MySQL | 8.0.45 |
| Git | Latest |

Recommended tools:

- Visual Studio Code
- Eclipse IDE
- MySQL Workbench
- Postman

---

## Clone Repository

```bash
git clone https://github.com/akibuddin111/enterprise-agro-marketplace-management-system.git

cd enterprise-agro-marketplace-management-system
```

---

## Database Setup

Create the database.

```sql
CREATE DATABASE newb2b;
```

Import the schema.

```text
database/schema.sql
```

---

## Backend

```bash
cd backend

mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

---

## Frontend

```bash
cd frontend

npm install

ng serve
```

Frontend URL:

```text
http://localhost:4200
```

---

## Runtime Storage

Uploaded product images are stored in:

```text
backend/uploads/
```

---

## Environment Variables

The backend supports the following configurable environment variables:

| Variable | Description |
|----------|-------------|
| DB_URL | Database URL |
| DB_USERNAME | Database Username |
| DB_PASSWORD | Database Password |
| SERVER_PORT | Application Port |
| JPA_DDL_AUTO | Hibernate DDL Strategy |
| FLYWAY_ENABLED | Enable/Disable Flyway |
| UPLOAD_DIR | Upload Directory |

---

## Application Startup Order

```text
1. Start MySQL

↓

2. Start Spring Boot Backend

↓

3. Start Angular Frontend

↓

4. Open Browser

↓

5. Login / Register

↓

6. Use the Platform
```

---

## Default Authentication

Users can register as:

- Buyer
- Supplier

Supplier accounts remain in **Pending** status until approved by an administrator.

---

## API Testing

REST APIs can be tested using:

- Postman
- Browser Developer Tools
- Angular Frontend

Protected endpoints require a valid JWT Bearer Token.

---

# 📸 Application Preview

The following screenshots highlight the key modules and business workflows implemented in the Enterprise Agro Marketplace Management System.

Each portal is designed around a specific business role, providing secure and role-based access to enterprise procurement and supply chain operations.

---

# 🌐 Public Portal

## Landing Page

The landing page introduces the platform and allows visitors to explore products before authentication while encouraging buyers and suppliers to register.

![Landing Page](docs/screenshots/01-landing-page.png)

---

## User Login

Secure authentication powered by Spring Security and JWT.

![Login](docs/screenshots/02-login.png)

---

## User Registration

Buyers and suppliers can register through dedicated onboarding workflows.

![Registration](docs/screenshots/03-registration.png)

---

# 👨‍💼 Admin Portal

## Admin Dashboard

Provides centralized visibility into business KPIs, operational statistics, approvals, reports, and enterprise analytics.

![Admin Dashboard](docs/screenshots/04-admin-dashboard.png)

---

## Supplier Approval

Administrators review supplier registrations, verify submitted documents, and approve or reject onboarding requests.

![Supplier Approval](docs/screenshots/05-supplier-approval.png)

---

## Product Approval

Products submitted by suppliers remain pending until reviewed and approved by administrators.

![Product Approval](docs/screenshots/10-product-approval.png)

---

## Reports & Analytics

Interactive dashboards provide business insights through sales reports, finance collection reports, logistics performance reports, and order conversion analytics.

![Reports Dashboard](docs/screenshots/15-reports-dashboard.png)

---

# 🚜 Supplier Portal

## Supplier Dashboard

Provides suppliers with an operational overview of products, inventory, quotations, orders, and shipments.

![Supplier Dashboard](docs/screenshots/06-supplier-dashboard.png)

---

## Product Management

Suppliers create, maintain, and organize marketplace products before submitting them for administrative approval.

![Product Management](docs/screenshots/08-product-management.png)

---

## Warehouse & Inventory Management

Supports multi-warehouse inventory operations with stock monitoring and automatic inventory updates after successful orders.

![Inventory Management](docs/screenshots/11-inventory-management.png)

---

## Shipment Management

Suppliers create shipment records and manage product deliveries throughout the order lifecycle.

![Shipment Tracking](docs/screenshots/14-shipment-tracking.png)

---

# 🛍️ Buyer Portal

## Buyer Dashboard

Provides buyers with quick access to marketplace activities, quotations, orders, invoices, and payments.

![Buyer Dashboard](docs/screenshots/07-buyer-dashboard.png)

---

## Marketplace

Browse products, categories, and suppliers through a centralized B2B marketplace.

![Marketplace](docs/screenshots/09-marketplace.png)

---

## Shopping Cart & Checkout

Buyers can add products to their cart, complete checkout, and submit delivery information to place orders securely.

![Checkout](docs/screenshots/12-checkout.png)

---

## Order Tracking

Track order progress from confirmation to shipment and delivery.

![Order Tracking](docs/screenshots/13-order-tracking.png)

---

# 📱 Responsive Design

The application is fully responsive and optimized for desktop, tablet, and mobile devices, ensuring a consistent user experience across multiple screen sizes.

![Responsive Design](docs/screenshots/16-responsive-design.png)

---

# 🔮 Future Enhancements

Future enhancements may include:

- Production payment gateway integration (SSLCommerz, Stripe, or PayPal)
- Real-time notifications using WebSocket technology
- Email verification and password recovery
- Advanced analytics dashboards with interactive charts and business insights
- AI-powered product recommendations and demand forecasting
- Flutter-based mobile application for Buyers and Suppliers
- Docker containerization and CI/CD pipeline
- Cloud deployment with automated scaling and monitoring

---

# 👨‍💻 About the Developer

This project was independently designed and developed as a full-stack enterprise software portfolio project to demonstrate practical experience in building scalable, role-based business applications.

The system was developed using **Angular**, **Spring Boot**, **Java**, **Spring Security**, **JWT Authentication**, **Hibernate**, and **MySQL**, with a strong focus on enterprise architecture, secure RESTful APIs, modular design, and business workflow automation.

Through this project, I gained hands-on experience in:

- Enterprise software architecture
- Spring Boot REST API development
- Spring Security & JWT Authentication
- Angular application development
- Relational database design
- Procurement & supply chain workflow implementation
- Clean architecture and software engineering best practices

I am continuously expanding my expertise in Full-Stack Development, Cloud Technologies, Mobile Application Development, and AI-assisted software engineering while building practical, production-inspired applications.

---

## 📫 Connect With Me

- **Name:** Md. Akib Uddin Satej
- **LinkedIn:** https://linkedin.com/in/akibuddin111
- **GitHub:** https://github.com/akibuddin111
- **Email:** akibuddin111@gmail.com

---

# 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project in accordance with the terms of the MIT License.

See the [LICENSE](LICENSE) file for complete license information.

---

## ⭐ Support

If you found this project helpful or interesting, consider giving it a **Star ⭐** on GitHub.

Feedback, suggestions, and contributions are always welcome.
