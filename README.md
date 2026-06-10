# PopX

A React-based mobile-first UI with account registration, login flows, and a profile screen. Features interactive animations including a custom character illustration with coin throw transition effects.

**Live:** [popx-react-app-main.vercel.app](https://popx-react-app-main.vercel.app)

---

## Screens

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Welcome screen with character illustration, floating coins, and signup/login buttons |
| Signup | `/signup` | Registration form (name, phone, email, password, company, agency type) |
| Login | `/login` | Email + password sign-in |
| Profile | `/profile` | Account settings with avatar (upload or generated initials) |

## Built With

- **React 19** + **Vite 8**
- **React Router DOM 7**
- **CSS** with custom properties (no framework)
- **Inline SVGs** for icons and illustrations
- **Inter** (Google Fonts)

## Run Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173/`.

## Build

```bash
npm run build
```

Output goes to `/dist`.
