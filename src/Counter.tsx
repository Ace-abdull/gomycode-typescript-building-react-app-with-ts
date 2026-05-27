/**
 * TYPESCRIPT CONVERSION STEPS FOR CLASS COMPONENT (Counter):
 *
 * 1. Define State Interface: Specify what properties the state object contains
 *    - In JS: state = { count: 0 } - untyped
 *    - In TS: Create interface for state shape
 *
 * 2. Extend React.Component with Generic Types
 *    - React.Component<Props, State>
 *    - First generic: Props the component receives
 *    - Second generic: Internal state shape
 *
 * 3. Type Arrow Methods: Bind 'this' context with explicit type annotation
 *
 * 4. Add Method Return Types: Specify what each method returns
 *
 * 5. Benefits:
 *    - Type-safe state updates
 *    - Prevents accessing non-existent state properties
 *    - Clear contract between props and state
 *    - Better error messages during development
 */

import React, { Component } from "react";

/**
 * STEP 1: Define the State Interface
 * This interface describes the shape of the component's internal state
 * @property count - Counter value (number type)
 */
interface CounterState {
  count: number;
}

/**
 * STEP 2: Define Props Interface (empty for this component)
 * Even if the component has no props, it's good practice to define it
 */
interface CounterProps {}

/**
 * STEP 3: Class Component with TypeScript
 *
 * Syntax breakdown:
 * - Component<CounterProps, CounterState>
 *   - First generic: {} because this component accepts no props
 *   - Second generic: CounterState because state has count: number
 *
 * The class now has full type safety for state management
 */
class Counter extends Component<CounterProps, CounterState> {
  /**
   * Initialize the state with proper typing
   * Without TS: state = { count: 0 }
   * With TS: We declare it here with full type info
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * STEP 4: Arrow Method with Type Annotation
   *
   * Arrow functions automatically bind 'this' context
   * @returns void - this method doesn't return anything, it updates state
   */
  increment = (): void => {
    // TypeScript ensures count exists on state and is a number
    // setState is type-safe - TS knows what properties are in CounterState
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * STEP 5: Render Method with Return Type
   * @returns JSX.Element - the rendered JSX
   */
  render(): React.JSX.Element {
    return (
      // Tailwind CSS classes for styling:
      // bg-gradient-to-r - gradient background
      // from-purple-500 to-indigo-600 - gradient colors
      // p-8 - padding
      // rounded-xl - rounded corners
      // shadow-lg - large shadow
      // text-white - white text
      // max-w-md - max width constraint
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-8 rounded-xl shadow-lg text-white max-w-md">
        {/* Counter Display Section */}
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide opacity-90">
            Counter Value
          </p>
          <p className="text-5xl font-bold mt-2">{this.state.count}</p>
        </div>

        {/* Increment Button Section */}
        <button
          onClick={this.increment}
          // Tailwind CSS button styling:
          // bg-white - white background
          // hover:bg-gray-100 - hover state
          // text-indigo-600 - indigo text
          // font-bold - bold font
          // py-2 px-4 - padding
          // rounded-lg - rounded corners
          // transition - smooth transition
          className="w-full bg-white hover:bg-gray-100 text-indigo-600 font-bold py-2 px-4 rounded-lg transition duration-200 transform hover:scale-105"
        >
          ➕ Increment
        </button>

        {/* Display current count info */}
        <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-lg">
          <p className="text-sm opacity-90">
            Current count: <span className="font-bold">{this.state.count}</span>
          </p>
        </div>
      </div>
    );
  }
}

export default Counter;
