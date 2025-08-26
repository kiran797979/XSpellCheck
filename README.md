# XSpellCheck

A React functional component-based spell checking application that provides real-time spell checking with custom dictionary suggestions.

## Features

- **Real-time spell checking**: Automatically checks spelling as you type
- **Custom dictionary**: Includes common misspellings like "teh" → "the", "wrok" → "work", etc.
- **Case-insensitive checking**: Works regardless of text case
- **First error priority**: Shows suggestion for the first detected misspelled word
- **Clean minimal UI**: Centered layout with focused user experience

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Building for Production

To create a production build:
```bash
npm run build
```

## Usage

1. Open the application in your browser
2. Type text in the textarea
3. If you type a misspelled word from the custom dictionary, you'll see a suggestion below the textarea
4. The suggestion format is: "Did you mean: [correct-word]?"

## Custom Dictionary

The application currently checks for these common misspellings:
- teh → the
- wrok → work  
- fot → for
- exampl → example

## Project Structure

```
src/
  ├── App.jsx          # Main component with spell checking logic
  ├── App.css          # Styling for the application
  ├── main.jsx         # React entry point
  └── index.css        # Global styles
```

## Technologies Used

- React 19+ with functional components and hooks
- Vite for build tooling
- CSS for styling
- ES6+ JavaScript

## License

This project is open source and available under the MIT License.
