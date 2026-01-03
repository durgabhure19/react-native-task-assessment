# React Native Task Assessment

## 📱 Project Overview
This is a React Native (Expo + TypeScript) application built as part of a technical assessment.

The app fetches posts from a public API, displays them in a clean UI, allows searching posts by title, and persists the search input using AsyncStorage.

---

## 🚀 Features
- Fetch posts from API
- Display posts using FlatList
- Search posts by title (case-insensitive)
- Save and restore search input using AsyncStorage
- Error handling for API failure
- Empty state handling ("No posts found")
- Clean and modern UI
- Reusable PostCard component

---

## 🧩 Tech Stack
- React Native (Expo)
- TypeScript
- AsyncStorage
- Fetch API

---

## 📂 Folder Structure
app/
├── index.tsx
├── components/
│ └── PostCard.tsx
├── services/
│ └── api.ts


---

## ▶️ How to Run the Project
```bash
npm install
npx expo start
