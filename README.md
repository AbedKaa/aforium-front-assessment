Afforium FrontEnd Assessment
Small React + typeScript app that consumes the rick and morty API

Technologies Used:
React + TypeScript (vite)
React router (react-router-dom)
React query (@tanstack/react-query)
Tailwind CSS
Axios

intallation and run:
npm install (npm i)
npm run dev 

Routes:
"/" Characters List:
Display character card (image, name, status, species)
Pagination (Previous / Next + current page)
Search by name
"/character/:id" character details:
image, name, status, species, gender
origin name, location
episod apperances count

Notes / Decisions:
React Query is used for fetching and caching (clean loading / error handling)
Query keys include all parameters that affect results (page, search) to avoid wrong cache data
search is debounced to reduce unnecessary API calls.
Episodes appearances count is derived from character.episode.length (no extra API call needed)
styling is kept simple using tailwind fro a clean, readable UI.