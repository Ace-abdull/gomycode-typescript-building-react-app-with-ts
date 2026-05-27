/**
 * APP.TSX - Main Application Component
 *
 * This component demonstrates:
 * 1. Importing TypeScript React components
 * 2. Using Tailwind CSS for styling
 * 3. Composing multiple components together
 */

import Greeting from "./Greeting";
import Counter from "./Counter";

/**
 * App Component
 * Main container that showcases the converted TypeScript components
 */
function App(): React.JSX.Element {
  return (
    // Main container with Tailwind styling
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      {/* Page Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          ⚛️ React + TypeScript Components
        </h1>
        <p className="text-gray-300 text-lg">
          Styled with Tailwind CSS and converted to TypeScript
        </p>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
        {/* Component 1: Greeting (Functional Component) */}
        <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6">
            📝 Functional Component: Greeting
          </h2>
          <Greeting name="TypeScript Developer" />

          {/* Explanation */}
          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <p className="text-gray-300 text-sm">
              <strong>TypeScript Features Used:</strong>
              <br />
              ✅ Props Interface (GreetingProps)
              <br />
              ✅ Type annotation on destructured props
              <br />✅ JSX.Element return type
            </p>
          </div>
        </div>

        {/* Component 2: Counter (Class Component) */}
        <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6">
            🔢 Class Component: Counter
          </h2>
          <Counter />

          {/* Explanation */}
          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <p className="text-gray-300 text-sm">
              <strong>TypeScript Features Used:</strong>
              <br />
              ✅ State Interface (CounterState)
              <br />
              ✅ Component&lt;Props, State&gt; generic
              <br />✅ Arrow method with return type
            </p>
          </div>
        </div>
      </div>

      {/* Conversion Guide Section */}
      <footer className="max-w-6xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h2 className="text-3xl font-bold text-white mb-6">
          📚 Conversion Guide: JavaScript → TypeScript
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Functional Component Guide */}
          <div>
            <h3 className="text-xl font-bold text-blue-400 mb-4">
              ✨ Functional Component (Greeting)
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                📌 <strong>Define Props Interface:</strong> Create interface for
                component props
              </li>
              <li>
                📌 <strong>Type Props:</strong> Add type to destructured props
                parameter
              </li>
              <li>
                📌 <strong>Return Type:</strong> Specify React.JSX.Element as
                return type
              </li>
              <li>
                📌 <strong>Result:</strong> Full type safety for all props
              </li>
            </ul>
          </div>

          {/* Class Component Guide */}
          <div>
            <h3 className="text-xl font-bold text-purple-400 mb-4">
              ✨ Class Component (Counter)
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                📌 <strong>State Interface:</strong> Define shape of state
                object
              </li>
              <li>
                📌 <strong>Generic Type:</strong> Use Component&lt;Props,
                State&gt;
              </li>
              <li>
                📌 <strong>Type State:</strong> Declare state with interface
                type
              </li>
              <li>
                📌 <strong>Result:</strong> Type-safe state management
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-700 rounded-lg border-l-4 border-green-500">
          <p className="text-green-400 font-semibold mb-2">
            ✅ Key Benefits of TypeScript:
          </p>
          <p className="text-gray-300 text-sm">
            • Early error detection • Better IDE support • Self-documenting code
            • Easier refactoring • Scalable applications
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
