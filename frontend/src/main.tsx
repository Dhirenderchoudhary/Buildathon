import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import { dark } from '@clerk/themes'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY


const rootElement = document.getElementById('root');

if (rootElement) {
  if (!PUBLISHABLE_KEY) {
    createRoot(rootElement).render(
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-8 font-sans">
        <div className="max-w-md w-full space-y-6 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 text-red-500 mb-4">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">Configuration Missing</h1>
          <p className="text-slate-400">
            Please add your <code className="bg-slate-800 px-2 py-1 rounded text-red-400">VITE_CLERK_PUBLISHABLE_KEY</code> to a <code className="bg-slate-800 px-2 py-1 rounded text-white">.env</code> file to continue.
          </p>
          <div className="pt-4 border-t border-slate-800">
            <p className="text-sm text-slate-500">Voyage requires authentication to function.</p>
          </div>
        </div>
      </div>
    );
  } else {
    createRoot(rootElement).render(
      <BrowserRouter>
        <ClerkProvider
          publishableKey={PUBLISHABLE_KEY}
          appearance={{
            baseTheme: dark,
            elements: {
              card: 'bg-white/20 border-white/20 shadow-2xl',
            },
          }}
        >
          <App />
        </ClerkProvider>
      </BrowserRouter>
    );
  }
}
