# Evermind: Digital Life Lessons

**Evermind** is a platform where people write down the lessons life taught them, keep them private or share them publicly, and learn from lessons other people share. It has Free and Premium plans (৳1500 one-time with Stripe), reactions, favorites, comments, reports and a full admin dashboard.

- **Live site:** https://YOUR-CLIENT.vercel.app
- **Server repository:** add your server repository link here
- **Admin email:** `ADD-YOUR-ADMIN-EMAIL`
- **Admin password:** `ADD-YOUR-ADMIN-PASSWORD`

## Key features
- **Better Auth** for registration, email/password login and Google login; every new account starts as a Free `user`
- Home page with a Swiper hero slider, featured lessons, "why learning from life matters", top contributors of the week and most saved lessons (Framer Motion animations)
- **Public Lessons** with server-side search, category and emotional-tone filters, sorting (newest, most saved) and pagination
- **Premium lessons are really locked**: Free users see a blurred card and the server never sends the story or image
- Lesson details with like, save to favorites, report (with a reason), comments, share buttons, reading time, view count and similar lessons
- Free plan (up to 10 lessons) and **Premium plan** bought with **Stripe Checkout**; a **webhook** sets `isPremium`
- User dashboard: add, update, delete lessons, change privacy and access level, favorites with filters, profile editing
- Dashboard home with stat cards, a weekly chart, a recent-lessons list, an **activity heatmap** and a day streak
- **Admin dashboard**: platform analytics with charts, manage users (role, delete), manage lessons (feature, review, filter, delete) and reported lessons (view, ignore, delete)
- Secure API: the server verifies the token on every protected route; only owners and admins can edit or delete a lesson
- Dark / light theme toggle, loading spinners and skeletons, custom 404 page, fully responsive
- Reloading any private page keeps the user on that page

## NPM packages
`next`, `react`, `react-dom`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `swiper`, `framer-motion`, `react-toastify`, `react-share`, `recharts`, `react-icons`, `lucide-react`, `canvas-confetti`, `tailwindcss`

## Run locally
```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
```
The API (separate repository) must run at `NEXT_PUBLIC_API_URL`. See `.env.example` for every variable.
