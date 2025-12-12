import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<div className="p-8"><h1 className="text-2xl font-bold">B2B Order Management System</h1></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

