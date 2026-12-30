# Hanzi Market

Hanzi Market is a web forum for learners of the Chinese language. The forum houses many topics related to language learning, studying tips, Chinese culture, and more. Users will be able to interact through posts and comments, which will have a built-in Hanzi-to-Pinyin converter to ease the reading process for beginners. The app is inspired by Reddit and Stack Exchange, as well as my own struggles in learning the Chinese language.

## Features

- Topics, posts, and comments fully editable by the user using CRUD methods, provided they have the appropriate authorization.
- Upvote/downvote system for posts and comments, as well as being able to follow topics.
- Customizable interface, including but is not limited to: themes, language, simplified/traditional Chinese characters, …
- Hanzi-to-Pinyin visual tool to help beginners read posts and comments.

## Branches

- ```main``` - Main production branch
- ```dev``` - Main development branch
- ```user-actions``` - WIP features such as adding posts, comments and reactions
- ```i18n``` - WIP i18n features

## Setup

Checkout to the ```user-actions``` branch for the most features available.

Create ```.env``` and fill it in with VITE_API_URL (can use ```VITE_API_URL="http://localhost:8000"``` for quick local setups)

Then run:

```shell
pnpm i
pnpm dev
```

## Navigating the code
This is the current file structure of the ```user-actions``` branch.
```
./
├── public/
├── src/
│   ├── api/   
│   ├── components/   
│   ├── models/      
│   ├── pages/    
│   ├── utils/       
│   ├── App.tsx      
│   ├── index.css      
│   ├── main.tsx      
├── README.md
├── package.json
└── pnpm-lock.yaml
```

Main directories/files to note:
- `api` contains the endpoints connecting to the back-end.
- `components` contains the components that couldn't be resolved with just MUI, and needed to be isolated.
- `models` contains the type definitions of the various structures the forum uses (e.g. Comments, Posts, Topics, ...)
- `pages` contains the page structure as well as various layouts
- `utils` contains useful utility functions such as ```cn()```.
- `App.tsx` is the entry point of the website, as well as where the routes are defined.

## Declaration of AI Use
Claude was only used for brainstorming ideas and learning the ins-and-outs of Go and other tools. **Otherwise, AI was not used for any of the programming.**


\
_Made with love,\
Khuat Dang Khoi_
