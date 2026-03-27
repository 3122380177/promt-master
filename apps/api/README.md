# API (NestJS)

Backend API built with NestJS, Prisma, and PostgreSQL.

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the values:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
JWT_SECRET="your-secret-key-here"
PORT=3001
```

Generate JWT secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# (Optional) Seed database
npx prisma db seed
```

### Run Development Server

```bash
npm run start:dev
```

API will be available at [http://localhost:3001](http://localhost:3001)

## 📁 Project Structure

```
src/
├── modules/                ← Feature modules
│   └── [module-name]/
│       ├── dto/            ← Data Transfer Objects
│       ├── entities/       ← Database entities
│       ├── [module].controller.ts
│       ├── [module].service.ts
│       └── [module].module.ts
├── common/                 ← Shared code
│   ├── decorators/         ← Custom decorators
│   ├── filters/            ← Exception filters
│   ├── guards/             ← Auth guards
│   ├── interceptors/       ← Interceptors
│   └── pipes/              ← Validation pipes
├── config/                 ← Configuration
├── app.module.ts           ← Root module
└── main.ts                 ← Entry point
```

## 🛠️ Available Scripts

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run E2E tests

## 🗄️ Database Commands

```bash
# Open Prisma Studio (Database GUI)
npx prisma studio

# Create a new migration
npx prisma migrate dev --name migration_name

# Generate Prisma client
npx prisma generate

# Reset database (⚠️ deletes all data)
npx prisma migrate reset
```

## 📚 Tech Stack

- **Framework:** NestJS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT + Passport
- **Validation:** class-validator + class-transformer
- **TypeScript:** Full type safety

## 🔐 Authentication

JWT-based authentication with access and refresh tokens:
- Access tokens: Short-lived (1 hour)
- Refresh tokens: Long-lived (7 days)

## 📖 Learn More

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
