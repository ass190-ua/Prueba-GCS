// [Feature: System] [Ticket: PAD-SYS-000-INFRA-T01]
import { useState } from 'react'

function App() {
    const [count, setCount] = useState(0)

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold text-green-600 mb-4">
                Padel Reservation System
            </h1>
            <div className="card bg-white p-6 rounded-lg shadow-md">
                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    onClick={() => setCount((count) => count + 1)}
                >
                    count is {count}
                </button>
                <p className="mt-4 text-gray-600">
                    Environment Scaffolding Complete (Vite + React + Tailwind)
                </p>
            </div>
        </div>
    )
}

export default App
