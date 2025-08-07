# Admin Panel & Multi-Role Content Management Design

Here is a detailed, structured plan for the design and implementation of a multi-role admin system for the news site.

### **Part 1: Core Architecture & Technology**

A solid foundation is necessary to move from static JSON files to a dynamic, multi-user system.

1.  **Authentication:**
    *   **Technology:** **NextAuth.js** will be used for its security and flexibility within the Next.js ecosystem.
    *   **Strategy:** A "Credentials" provider will be implemented, allowing users to log in with an email and a hashed password.

2.  **Database & Data Modeling:**
    *   **Technology:** A relational database like **PostgreSQL** will be used, managed by the **Prisma** ORM.
    *   **Why Prisma?** It offers type-safety, simplified queries, and smooth database migrations.
    *   **New Data Models:**
        *   `User`:
            *   `id`: Unique identifier
            *   `name`: String
            *   `email`: String (unique)
            *   `password`: String (securely hashed)
            *   `role`: Enum (`AUTHOR` or `ADMIN`)
        *   `Article`:
            *   `id`, `title`, `slug`, `excerpt`, `content`, `imageUrl`
            *   `authorId`: Foreign key linking to the `User` model.
            *   `status`: Enum (`DRAFT`, `PENDING_REVIEW`, `PUBLISHED`)
            *   `createdAt`, `updatedAt`, `publishedAt`
        *   `FeaturedContent`:
            *   `id`: Unique identifier
            *   `sectionName`: String (e.g., "homepage_hero", "explained_featured")
            *   `articleId`: Foreign key linking to the `Article` model.
            *   `order`: Integer (for display order)

3.  **Admin Panel Structure:**
    *   A new protected route group will be created at `/admin`. Access will require authentication, redirecting unauthenticated users to a login page.

---

### **Part 2: Page-by-Page Design Breakdown**

#### **1. Login Page (`/login`)**

*   **UI:** A clean form with Email and Password fields and a "Sign In" button.
*   **Logic:** Uses NextAuth.js for authentication. Redirects to `/admin/dashboard` on success or shows an error on failure.

#### **2. Admin Dashboard (`/admin/dashboard`)**

*   **For Both Roles:** Welcome message, "+ New Article" button, list of recent articles.
*   **For Super Admin Only:** Stats overview (e.g., "Articles Pending Review"), and quick links to "Manage Featured Content", "Manage Users", and "Site Settings".

#### **3. Article Management (`/admin/articles`)**

*   **UI:** A filterable table view of articles with columns for Title, Author, Status, and Last Updated. Actions include "Edit", "Delete", and "View Live".
*   **Role-Based Logic:** Authors see only their articles. Admins see all articles and can publish those pending review.

#### **4. Article Editor (`/admin/articles/new` and `/admin/articles/edit/[id]`)**

*   **UI:** A two-column layout with a rich-text editor and a sidebar for metadata (Title, Excerpt, Image, Status).
*   **Action Buttons:**
    *   **Authors:** "Save Draft", "Submit for Review".
    *   **Admins:** "Save Draft", "Publish".

#### **5. Featured Content Management (`/admin/featured`) - Admin Only**

*   **UI:** A visual, drag-and-drop interface with lists corresponding to featured sections of the site.
*   **Logic:** Updates the `FeaturedContent` table to control what appears on the frontend.

#### **6. Site Settings (`/admin/settings`) - Admin Only**

*   **UI:** A simple page with toggle switches.
*   **Key Setting:** A toggle for "**Allow authors to publish articles directly**" to control the publishing workflow.

---
