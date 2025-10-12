# 📂 Excel File Uploader

![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/Status-Active-success)

> 🚀 A modern **Excel File Uploader** built using **React + TypeScript + Vite**.  
> Upload, preview, and manage Excel files instantly with a clean, responsive UI.

---

## ✨ Features

✅ Upload `.xlsx` or `.xls` Excel files  
✅ Parse and preview Excel data in real-time  
✅ File validation (type, size, errors)  
✅ Responsive and modern UI  
✅ Clear or re-upload anytime  
✅ Built-in ESLint + Prettier setup  
✅ Lightning-fast Vite HMR ⚡  
✅ 100% TypeScript type safety 🧠  

---

## 🧠 Tech Stack

| 🧩 Technology | 💡 Purpose |
|----------------|-------------|
| ⚛️ **React** | Frontend library for UI |
| 🧠 **TypeScript** | Type safety and scalability |
| ⚡ **Vite** | Super-fast dev environment |
| 📊 **SheetJS (xlsx)** | Parse and read Excel files |
| 🎨 **Tailwind CSS** *(optional)* | Clean and responsive styling |
| 🧹 **ESLint + Prettier** | Code quality and formatting |

---

## 🛠️ Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/excel-uploader.git
cd excel-uploader
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Development Server

```bash
npm run dev
```

Open your browser at 👉 **[http://localhost:5173](http://localhost:5173)**

---

## 📁 Folder Structure

```
excel-uploader/
├── src/
│   ├── components/
│   │   ├── FileUploader.tsx
│   │   ├── DataTable.tsx
│   │   └── Header.tsx
│   ├── utils/
│   │   └── excelParser.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles/
│       └── index.css
├── public/
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── package.json
```

---

## 🧩 ESLint Configuration

Enable **type-aware linting** for production-grade code:

```js
export default tseslint.config({
  extends: [
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also add **React-specific lint rules**:

```bash
npm install eslint-plugin-react-x eslint-plugin-react-dom --save-dev
```

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```

---

## 🧠 How It Works

1️⃣ Select an Excel file (`.xlsx` or `.xls`)  
2️⃣ The app uses **SheetJS (xlsx)** to parse and read its data  
3️⃣ Data is displayed instantly in a beautiful, responsive table  
4️⃣ You can clear or upload another file anytime  

---

## 🧱 Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview it locally:

```bash
npm run preview
```

---

## 📸 Demo Preview

| 🖱️ Upload Excel | 📊 Data Preview |
|------------------|----------------|
| ![Upload Screen](https://via.placeholder.com/400x200?text=Upload+Excel+File) | ![Table Preview](https://via.placeholder.com/400x200?text=Excel+Data+Table) |

---

## 🧾 License

This project is licensed under the **MIT License**.  
See the [LICENSE](LICENSE) file for details.

---

## 💡 Author

👨‍💻 **Developed by [Your Name](https://github.com/<your-username>)**  
📧 Contact: youremail@example.com  
⭐ If you like this project, please **star the repo** and share your feedback!

---

### 🌟 Made with ❤️ using React + TypeScript
