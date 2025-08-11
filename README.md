# Fashion Thoughts - LinkedIn-Style Social Network

A professional social networking platform built with Node.js, Express, MongoDB, and modern frontend technologies.

## 🚀 Features

### Core Features
- **User Authentication** - Register, login, logout with JWT tokens
- **Profile Management** - Update profile info and upload profile photos
- **Social Posts** - Create posts with text and media (images/videos)
- **Job Listings** - Post and apply for jobs
- **Connections** - Connect with other users
- **Real-time Interactions** - Like, comment, and share posts

### Technical Features
- **Cloud Storage** - Images stored on Cloudinary
- **Database** - MongoDB Atlas for data persistence
- **Authentication** - JWT-based secure authentication
- **File Upload** - Multer for handling file uploads
- **Responsive Design** - Mobile-first LinkedIn-style UI

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account

## 🛠️ Installation

### 1. Clone and Install Dependencies
```bash
npm install
```

### 2. Environment Setup
1. Copy `env.example` to `.env`
2. Update the `.env` file with your credentials:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/fashionthoughts?retryWrites=true&w=majority

# JWT Secret (generate a strong secret)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server Configuration
PORT=3000
NODE_ENV=development
```

### 3. Get Your Credentials

#### MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string from "Connect" → "Connect your application"

#### Cloudinary
1. Go to [Cloudinary](https://cloudinary.com/)
2. Create a free account
3. Get your Cloud name, API Key, and API Secret from the dashboard

### 4. Run the Application

#### Development Mode
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
├── models/              # Database models
│   ├── User.js         # User model
│   ├── Post.js         # Post model
│   └── Job.js          # Job model
├── routes/              # API routes
│   ├── auth.js         # Authentication routes
│   ├── users.js        # User management routes
│   ├── posts.js        # Post management routes
│   └── jobs.js         # Job management routes
├── middleware/          # Custom middleware
│   ├── auth.js         # Authentication middleware
│   └── upload.js       # File upload middleware
├── utils/              # Utility functions
│   └── cloudinary.js   # Cloudinary integration
├── uploads/            # Temporary file storage
├── public/             # Static files
├── server.js           # Main server file
├── package.json        # Dependencies
└── .env               # Environment variables
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/profile-photo` - Upload profile photo
- `GET /api/users/:id` - Get user by ID
- `POST /api/users/connect/:id` - Connect with user
- `DELETE /api/users/connect/:id` - Disconnect from user

### Posts
- `POST /api/posts` - Create new post
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get specific post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comment` - Add comment

### Jobs
- `POST /api/jobs` - Create job listing
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get specific job
- `POST /api/jobs/:id/apply` - Apply for job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

## 🎨 Frontend Features

### LinkedIn-Style UI
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Themes** - Professional color schemes
- **Profile Photo Modal** - Click to view and edit profile photos
- **Media Picker** - Camera, gallery, and file upload options
- **Real-time Updates** - Dynamic content loading
- **Smooth Animations** - Professional user experience

### Key Components
- **Navigation Bar** - LinkedIn-style header with search
- **Profile Cards** - User information display
- **Post Feed** - Social media-style posts
- **Job Listings** - Professional job board
- **Messaging Widget** - Real-time chat interface

## 🔧 Development

### Adding New Features
1. Create model in `models/` directory
2. Add routes in `routes/` directory
3. Update frontend JavaScript to use new endpoints
4. Test thoroughly

### Database Schema
The application uses MongoDB with Mongoose ODM. Key collections:
- **Users** - User profiles and authentication
- **Posts** - Social media posts with media
- **Jobs** - Job listings and applications

### File Upload Flow
1. Frontend selects file
2. Multer middleware handles upload
3. File uploaded to Cloudinary
4. Cloudinary URL stored in database
5. Local file deleted

## 🚀 Deployment

### Environment Variables
Ensure all environment variables are set in production:
- `MONGODB_URI` - Production MongoDB connection
- `JWT_SECRET` - Strong secret key
- `CLOUDINARY_*` - Cloudinary credentials
- `NODE_ENV=production`

### Security Considerations
- Use HTTPS in production
- Set secure JWT secret
- Enable CORS properly
- Validate all inputs
- Rate limiting for API endpoints

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using Node.js, Express, MongoDB, and modern web technologies** 