# Simple Portfolio Website (React)

A beginner-friendly portfolio website with 5 sections (Home, About,
Skills, Projects, Contact), a Header, a Footer, and a simple Login.

## How to run this project

1. Open this folder in a terminal
2. Install the packages:
   ```
   npm install
   ```
3. Start the project:
   ```
   npm run dev
   ```
4. Open the link shown in the terminal (usually http://localhost:5173)

## Login info

This project has a simple demo login (not real security, just for practice):

- Username: `admin`
- Password: `admin123`

You can find this in `src/components/Login.jsx`.

## How the project is organized

```
src/
  App.jsx          -> main component, holds login state
  App.css          -> all the styling
  components/
    Header.jsx     -> top navigation bar
    Footer.jsx     -> bottom footer
    Home.jsx       -> home section
    About.jsx      -> about section
    Skills.jsx     -> skills section
    Projects.jsx   -> projects section
    Contact.jsx    -> contact form section
    Login.jsx      -> login popup
```

## Things you can try changing (good practice!)

- Change the name "John Doe" in `Home.jsx` and `About.jsx` to your own name
- Add or remove skills in the `skillsList` array in `Skills.jsx`
- Add your own projects in the `projectList` array in `Projects.jsx`
- Change the accent color by editing `#00bcd4` in `App.css`
