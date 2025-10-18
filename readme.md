🧪 TypeScript Node.js Express MongoDB CRUD Project Setup
This is a step-by-step guide to setting up a TypeScript-based Node.js Express MongoDB CRUD API using best practices like OOP, MVC architecture, and strict TypeScript configuration.

📦 Prerequisites
Before starting, make sure you have the following installed:

Node.js (v16+ recommended)
npm (comes with Node.js)
MongoDB (local or Atlas)

📁 Step 1: Create Project Folder
mkdir ts-express-mongo-crud
cd ts-express-mongo-crud

📄 Step 2: Initialize npm
npm init -y

This creates a package.json file with default values.

🔌 Step 3: Install Dependencies
Install production dependencies:
npm install express mongoose dotenv cors helmet morgan
Install development dependencies:
npm install --save-dev typescript ts-node nodemon @types/express @types/node

🧑‍💻 Step 4: Initialize TypeScript
npx tsc --init
This creates a tsconfig.json file. Update it for better compatibility:

📂 Step 5: Create Folder Structure
✅ Recommended tsconfig.json Settings
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "lib": ["ES2020", "DOM"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  },
  "include": ["src/**/*"]
}

Final folder structure:

ts-express-mongo-crud/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── middlewares/
│   ├── validators/
│   ├── app.ts
│   └── server.ts
│
├── dist/
├── uploads/
├── .env
├── package.json
├── tsconfig.json
└── README.md

📝 Step 6: Add .env File
Create .env at the root:

🧩 Step 7: Add Scripts in package.json
"scripts": {
  "build": "tsc",
  "start": "node dist/server.js",
  "dev": "ts-node src/server.ts",
  "serve": "nodemon --exec ts-node src/server.ts"
}

🧪 Step 8: Start the Development Server
Run in development mode:
npm run dev
Or with auto-reload:
npm run serve

🚀 Build for Production
npm run build

Then start the compiled version:
npm start