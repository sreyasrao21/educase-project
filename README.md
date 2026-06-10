# PopX - React JS Interview Task

A pixel-perfect, responsive React JS application based on the Adobe XD mobile application designs. The interface is framed as a mobile viewport centered on desktop viewports and expands to fullscreen on mobile devices. It includes dynamic state preservation between pages using React Context.

## 🚀 Live Demo & Repository
- **GitHub Repository**: [github.com/isaacmanohar/popx-react-app](https://github.com/isaacmanohar/popx-react-app)
- **Live Deployment**: `Pending Deployment`

---

## 🎨 Features & Implementation Details

1. **Pixel-Perfect Screen Layouts**:
   - **Landing Screen (`/`)**: Displays clean welcome headings and description alongside stacked purple (primary) and light lavender (secondary) buttons.
   - **Login Screen (`/login`)**: Supports email/password credentials. The "Login" button starts as disabled/grey and lights up dynamically when both fields are populated.
   - **Signup Screen (`/signup`)**: Fully functional form capturing Name, Phone, Email, Password, Company, and Agency status. Pushes the submit button to the bottom using flex configurations.
   - **Profile Screen (`/profile`)**: Displays the registered user's Name and Email dynamically from state, falling back to the mockup defaults ("Marry Doe" / "Marry@Gmail.Com") if visited directly.

2. **Mobile Viewport Frame**:
   - The entire app is enclosed in a responsive wrapper. On desktop screens, it is styled with rounded screen borders, custom shadow elevation, and an integrated status bar. On screens smaller than 450px, it dynamically becomes standard fullscreen.

3. **Floating Border Labels**:
   - Custom `InputField` component utilizing absolute overlays and background mask colors to make input labels sit directly on the input borders, matching the XD designs perfectly.

4. **Shared State Management**:
   - Integrated `AuthContext` to carry registration entries over to the user's profile view automatically upon submit.

---

## 🛠️ Technology Stack
- **Framework**: React JS (bootstrapped with Vite)
- **Routing**: React Router DOM (v6)
- **Styling**: Pure Vanilla CSS (custom properties for tokens, modular component-specific styling)
- **Icons**: Inline SVGs for lightweight, crisp rendering without external icon-font dependencies.
- **Fonts**: Inter (via Google Fonts)

---

## 📁 Project Structure
```text
reactjs-intern/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Brand graphics/SVGs
│   ├── components/         # Reusable presentation components
│   │   ├── Button.jsx             # Reusable primary/secondary buttons
│   │   ├── Button.css
│   │   ├── InputField.jsx         # Custom input with outline labels
│   │   ├── InputField.css
│   │   ├── RadioGroup.jsx         # Custom agency radio buttons
│   │   ├── RadioGroup.css
│   │   ├── MobileContainer.jsx    # Centered mobile framing layout
│   │   └── MobileContainer.css
│   ├── context/            # Shared React Context providers
│   │   └── AuthContext.jsx        # Keeps signup/login info in memory
│   ├── pages/              # App screen modules
│   │   ├── LandingScreen.jsx
│   │   ├── LandingScreen.css
│   │   ├── LoginScreen.jsx
│   │   ├── LoginScreen.css
│   │   ├── SignupScreen.jsx
│   │   ├── SignupScreen.css
│   │   ├── ProfileScreen.jsx
│   │   └── ProfileScreen.css
│   ├── App.jsx             # App layout and route configurations
│   ├── index.css           # Global resets and CSS variables (theme)
│   └── main.jsx            # Application entrypoint
├── index.html              # Core HTML file
├── package.json
└── vite.config.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Steps to Run Locally

1. **Clone the Repository**:
   ```bash
   git clone <repository_url>
   cd reactjs-intern
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The local server will run at `http://localhost:5173/`.

4. **Build for Production**:
   ```bash
   npm run build
   ```
   The compiled build files will be located in the `/dist` directory.
