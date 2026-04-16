# Nexdine (F&B ERP)

Nexdine is a scalable, multi-tenant Restaurant Management System (F&B ERP) built to handle modern restaurant operations ranging from administrative back-office tasks to real-time Kitchen Display Systems (KDS) and point-of-sale functionality (POS).

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Directory)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Database**: PostgreSQL
- **ORM tools**: [Drizzle ORM](https://orm.drizzle.team/)
- **Language**: TypeScript

## 📂 Project Structure

This application uses a domain-driven architectural structure, separating different concern modules into their respective directories:

```text
src/
├── app/
│   ├── (admin)/     # Back-office routines (Dashboard, HR, Menu, Stock mgmt)
│   ├── (kds)/       # Kitchen Display System (Real-time order statuses)
│   ├── (pos)/       # Point of Sale terminal interface
│   └── api/         # Global API endpoints (e.g. webhooks, edge APIs)
├── components/      # Shared reusable graphical UI elements (e.g., shadcn/ui)
├── core/            # Domain-driven modules containing business logic
├── db/              # Drizzle configuration and Database schemas definition
└── store/           # Client-side State Management (Zustand configuration)
```

## 🛠️ Branching Strategy

To enforce quality and clean version control, this repository utilizes Git hooks (Husky) with strict branching rules.

- **`main`** - Production-ready state. Direct commits are restricted.
- **`develop`** - Primary integration branch. Direct commits are restricted.
- **`feat/*`, `fix/*`, `chore/*`, `docs/*`** - Create these branches from `develop` to develop new features or fix bugs. 

**Working on a New Feature:**
```bash
# Branch out from develop
git checkout develop
git pull origin develop
git checkout -b feat/your-new-feature

# Write your code, then open a Pull Request against develop.
```

## ⚙️ Getting Started

1. **Install Dependencies Modules:**
   ```bash
   npm install
   ```
2. **Environment Configuration:**
   - Make a copy of `.env.local` to `.env` and fill out necessary database credentials.
   
3. **Database Initialization**
   - Push the schema to your database.
   ```bash
   npx drizzle-kit push
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🤝 Contributing

Before pushing any changes, ensure that you are adhering to our branching rules and that there are no type errors or typescript compilation issues locally. Husky pre-commit hooks will automatically lint and verify the branch naming rules.
