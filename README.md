# Excel File Uploader

![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/Status-Active-success)

A modern **Excel File Uploader** built using **React + TypeScript + Vite**.  
Upload, preview, and manage Excel files instantly with a clean and responsive UI.

---

## Features

- Upload `.xlsx` or `.xls` Excel files  
- Parse and preview Excel data in real-time  
- Validate file type and size  
- Responsive and minimal UI  
- Option to clear or re-upload files  
- Built-in ESLint + Prettier setup  
- Powered by Vite for fast development and HMR  
- Fully type-safe using TypeScript  

---

## Tech Stack

| Technology | Purpose |
|-------------|----------|
| React | Frontend UI framework |
| TypeScript | Static typing for scalability |
| Vite | Fast build tool and dev server |
| SheetJS (xlsx) | Parse and read Excel files |
| Tailwind CSS *(optional)* | Clean, responsive styling |
| ESLint + Prettier | Code quality and formatting |

---

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/<your-username>/excel-uploader.git
cd excel-uploader
```

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Then open your browser at [http://localhost:5173](http://localhost:5173)

---

## Folder Structure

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

## ESLint Configuration

Enable type-aware linting for better production quality:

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

You can also add React-specific lint rules:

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

## How It Works

1. Select an Excel file (`.xlsx` or `.xls`)  
2. The app uses **SheetJS (xlsx)** to parse and extract data  
3. Data is displayed in a responsive table  
4. You can clear or upload another file anytime  

---

## Build for Production

To build the project for production:

```bash
npm run build
```

To preview the build locally:

```bash
npm run preview
```

---

## License

This project is licensed under the **MIT License**.  
See the [LICENSE](LICENSE) file for details.

---

## Author

Developed by [Your Name](https://github.com/<your-username>)  
If you find this project helpful, consider giving it a ⭐ on GitHub!
