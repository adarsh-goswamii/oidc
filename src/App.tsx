import { Routes, Route } from 'react-router-dom';
import { Button } from '@/components/ui';

function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to OIDC
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A modern React application with TypeScript, Vite, Tailwind CSS, and more.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="default" size="md">
            Get Started
          </Button>
          <Button variant="outline" size="md">
            Learn More
          </Button>
        </div>
        <div className="mt-12 p-6 bg-white rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Tech Stack
          </h2>
          <ul className="grid grid-cols-2 gap-3 text-left text-gray-600">
            <li>✓ React 18+</li>
            <li>✓ TypeScript</li>
            <li>✓ Vite</li>
            <li>✓ Tailwind CSS</li>
            <li>✓ Radix UI</li>
            <li>✓ React Router</li>
            <li>✓ TanStack Query</li>
            <li>✓ React Hook Form + Zod</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;
