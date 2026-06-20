# Social App

A simple social mobile application built with React Native and Expo Go.

## Screens

### Home Screen
Displays a list of posts fetched from the GoRest API. Each post card shows:
- User avatar
- Username
- Post title
- Post content preview

### Post Details Screen
Displays the full post and its comments. Shows:
- User avatar
- Username
- Full post title and content
- List of comments with commenter name and avatar

## Tech Stack
- React Native
- Expo Go
- TypeScript
- React Navigation

## API
Data is fetched from [GoRest](https://gorest.co.in/):
- Posts: `https://gorest.co.in/public/v2/posts`
- Comments: `https://gorest.co.in/public/v2/posts/{post_id}/comments`

## How to Run

1. Install dependencies:
    npm install
2. Start the app:
    npx expo start
3. Scan the QR code with Expo Go on your phone

## Screenshots

### Home Screen
![Home Screen](screenshots/home.jpeg)

### Post Details Screen
![Post Details](screenshots/details.jpeg)