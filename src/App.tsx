import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Discover from './pages/Discover';
import Editor from './pages/Editor';
import Profile from './pages/Profile';
import Detail from './pages/Detail';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Discover />} />
          <Route path="create" element={<Editor />} />
          <Route path="profile" element={<Profile />} />
          <Route path="artwork/:id" element={<Detail />} />
        </Route>
      </Routes>
    </Router>
  );
}
