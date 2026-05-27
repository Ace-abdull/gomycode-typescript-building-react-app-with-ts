/**
 * TYPESCRIPT CONVERSION STEPS FOR FUNCTIONAL COMPONENT (Greeting):
 *
 * 1. Define a Props Interface: Create a TypeScript interface to define prop types
 *    - In JS: props were untyped ({ name })
 *    - In TS: we explicitly define what props this component accepts
 *
 * 2. Add Type Annotation to Function: Specify the component accepts GreetingProps
 *
 * 3. Add Return Type: Specify that JSX.Element is returned (React component)
 *
 * 4. Benefits of TypeScript:
 *    - Compile-time error checking for missing/wrong prop types
 *    - IDE autocomplete and IntelliSense support
 *    - Self-documenting code through explicit types
 *    - Type-safe refactoring
 */

import React from "react";

/**
 * STEP 1: Define the Props Interface
 * This interface describes all the props the Greeting component expects
 * @property name - The name to greet (string type)
 */
interface GreetingProps {
  name: string;
}

/**
 * STEP 2 & 3: Functional Component with TypeScript
 *
 * Syntax breakdown:
 * - ({ name }: GreetingProps) - Destructure props and specify GreetingProps type
 * - `: React.JSX.Element` - Specify the return type is a JSX element
 *
 * The component now has full type safety
 */
const Greeting = ({ name }: GreetingProps): React.JSX.Element => {
  return (
    // Tailwind CSS classes for styling:
    // bg-blue-100 - light blue background
    // p-6 - padding on all sides
    // rounded-lg - rounded corners
    // shadow-md - medium shadow effect
    // text-center - center align text
    // text-2xl - large text size
    // text-gray-800 - dark gray color
    <div className="bg-blue-100 p-6 rounded-lg shadow-md text-center">
      <h1 className="text-2xl font-bold text-gray-800">Hello, {name}! 👋</h1>
    </div>
  );
};

export default Greeting;
