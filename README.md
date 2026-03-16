# Spotify Backend Clone

A robust Node.js and Express backend API for a music streaming application, inspired by Spotify. This project provides authentication, role-based access control, file uploads via ImageKit, and comprehensive management of music tracks and albums.

## Features

- **User Authentication**: Secure JWT-based registration and login system.
- **Role-Based Access Control (RBAC)**: Differentiates between regular `user` and `artist` roles to restrict content creation capabilities.
- **Music Uploads**: Seamless handling of audio file uploads using `multer` and cloud storage via ImageKit.
- **Album Management**: Artists can group multiple music tracks into curated albums.
- **Pagination**: Optimized data fetching through database-level skip and limit logic.
- **Database Integration**: MongoDB object modeling handled by Mongoose.

## Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/), Cookies
- **File Handling**: [Multer](https://github.com/expressjs/multer) & [ImageKit](https://imagekit.io/)
- **Environment Management**: dotenvx

## Getting Started

### Prerequisites

- Node.js installed on your local machine
- A MongoDB cluster or local MongoDB server
- An ImageKit account for file storage

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Spotify Backend Clone"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your secret keys. **Do not commit this file.**
   ```env
   # Database
   MONGODB_URI=your_mongodb_connection_string
   
   # Authentication
   JWT_SECRET=your_super_secret_jwt_key
   
   # ImageKit Config
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The server will start (default is usually port 3000).

## API Endpoints Overview

### Authentication (`/api/auth`)
- `POST /register`: Register a new user (`user` or `artist`).
- `POST /login`: Authenticate and receive a JWT cookie.

### Music & Albums (`/api/music`)
*(Requires Authentication)*
- `GET /`: Retrieve all individual music tracks (paginated).
- `GET /albums`: Retrieve all albums.
- `GET /album/:id`: Retrieve details for a specific album by ID.
- `POST /logout`: Clear the authentication cookie.

*(Requires `artist` Role)*
- `POST /upload`: Upload a new music track. Requires a `multipart/form-data` request with a `music` file field.
- `POST /album`: Create a new album containing references to uploaded music tracks.

## License
MIT License
