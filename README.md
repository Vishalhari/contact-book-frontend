# Contact Management Frontend

A modern, responsive web application for managing your contacts, built with Next.js. This application features user authentication and full CRUD operations for contacts, wrapped in a polished user interface.

## Features

- **User Authentication:**
  - Secure registration and login flows.
  - Protected dashboard access.
- **Contact Management:**
  - View a list of all your contacts.
  - Add new contacts via a convenient, user-friendly modal interface.
  - Delete contacts with graceful error handling and user feedback.
- **Modern UI/UX:**
  - Clean and attractive design utilizing Tailwind CSS and Bootstrap.
  - Responsive layout seamlessly adapting to desktop and mobile devices.
  - Helpful visual feedback for form validation and API errors.

## Technology Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Bootstrap](https://getbootstrap.com/)
- **HTTP Client:** [Axios](https://axios-http.com/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd contact-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   The project requires certain environment variables to connect to its backend component. Check `.env.local` (or create one) to configure settings like `NEXT_PUBLIC_API_URL`.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure Highlights

- `app/Auth/`: Contains components and logic for User Authentication (e.g., Dashboard, Registration).
- `app/contacts/`: Contains the main Contacts management page, displaying the list of contacts and handling the add/delete logic.

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check issues page.

## License

This project is available under the MIT License.
