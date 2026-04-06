# Currency Exchange Dashboard

This project is a simple web application designed to help users view and convert currency exchange rates. It provides an intuitive interface to select a base currency, input an amount, and instantly see its equivalent value in several other major currencies.

## Features

-   **Base Currency Selection**: Choose from a predefined list of base currencies (e.g., USD, EUR, GBP).
-   **Amount Input**: Enter any numerical amount in the selected base currency.
-   **Real-time Conversion Display**: See the converted values for various target currencies updated as you type or change the base currency.
-   **Responsive Design**: Built with Tailwind CSS for a clean, modern, and responsive user interface.

## Technologies Used

-   **React.js**: For building the interactive user interface.
-   **JavaScript**: The core programming language.
-   **Tailwind CSS**: For utility-first styling and responsive design.
-   **Node.js**: As the runtime environment for development tools (e.g., npm).

## How to Run Locally

Follow these steps to get the project up and running on your local machine.

### Prerequisites

Make sure you have Node.js and npm (Node Package Manager) installed on your system.

-   [Node.js (includes npm)](https://nodejs.org/)

### Installation

1.  **Clone the repository (or create the project files locally):**

    ```bash
    git clone <repository-url>
    cd currency-exchange-dashboard
    ```

    (If you're creating the project from scratch, simply create a new directory and place the files inside).

2.  **Install dependencies:**

    Navigate to the project's root directory in your terminal and install the required packages:

    ```bash
    npm install
    ```

### Running the Application

After installing the dependencies, you can start the development server:

```bash
npm start
```

This command will open the application in your default web browser at `http://localhost:3000` (or another available port). The app will automatically reload if you make any changes to the source code.

### Building for Production

To create an optimized production build of the application, run:

```bash
npm run build
```

This will compile the React application into static files in the `build/` directory, ready for deployment.
