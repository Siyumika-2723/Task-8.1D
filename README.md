# Task 8.1D - Question Management System

A React-based web application for managing questions and articles with Firebase backend integration.

## Project Description

This application was developed as part of Task 8.1D to demonstrate proficiency in React development, Firebase integration, and modern web application architecture. The system allows users to create, view, filter, and manage questions and articles with real-time updates.

## Features

### ✅ Core Features
- **Post Creation**: Create questions or articles with image upload
- **Firebase Storage**: Upload and store images in Firebase Storage
- **Real-time Updates**: Live updates using Firestore onSnapshot
- **CRUD Operations**: Create, Read, Update, Delete questions
- **Filtering System**: Filter by title, tags, and date
- **Responsive Design**: Mobile-friendly using Semantic UI React

### ✅ Post Form Features
- Radio button selection between Question and Article types
- Title, abstract, and article text fields
- Image upload with progress indicator
- Tag system for categorization
- Form validation and error handling

### ✅ Question Management
- Question cards with expandable details
- Delete functionality with confirmation modal
- Date formatting and display
- Image display in expanded view
- Real-time list updates

### ✅ Filter & Search
- Text search by title
- Tag-based filtering with dynamic dropdown
- Date range filtering
- Sort options (newest, oldest, alphabetical)
- Clear filters functionality

## Technology Stack

- **Frontend**: React 18, React Router Dom
- **UI Framework**: Semantic UI React
- **Backend**: Firebase Firestore (NoSQL database)
- **Storage**: Firebase Storage (image hosting)
- **Real-time**: Firestore onSnapshot listeners

## Project Structure

```
Task 8.1/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── PostForm.jsx         # Post creation form
│   │   ├── ImageUploader.jsx    # Firebase Storage integration
│   │   ├── QuestionList.jsx     # Question display and management
│   │   ├── QuestionCard.jsx     # Individual question cards
│   │   └── FilterBar.jsx        # Search and filter controls
│   ├── firebase/
│   │   └── firebaseConfig.js    # Firebase configuration
│   ├── pages/
│   │   └── FindQuestionPage.jsx # Question browsing page
│   ├── App.js                   # Main application component
│   ├── App.css                  # Application styles
│   ├── index.js                 # React entry point
│   └── index.css                # Global styles
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Firebase Configuration

The application is configured to use Firebase project: `task-8-1d-ba430`

### Firestore Schema
```javascript
// Collection: questions
{
  title: "How to center a div?",
  description: "I need help centering a div...",
  abstract: "Short description...",
  articleText: "Full article content...",
  tags: "CSS, HTML, Frontend",
  imageUrl: "https://firebasestorage.googleapis.com/...",
  createdAt: serverTimestamp(),
  type: "question" // or "article"
}
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase project with Firestore and Storage enabled

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd "Task 8.1"
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - The Firebase configuration is already set up in `src/firebase/firebaseConfig.js`
   - Ensure your Firebase project has Firestore and Storage enabled
   - Update security rules as needed

4. Start the development server:
```bash
npm start
```

5. Open http://localhost:3000 in your browser

### Available Scripts

- `npm start` - Runs the development server
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (irreversible)

## Usage

### Creating Posts
1. Navigate to the home page
2. Select post type (Question or Article)
3. Fill in the title, description, and tags
4. Optionally upload an image
5. Click "Post" to submit

### Browsing Questions
1. Click "Find Questions" in the navigation
2. Use the filter bar to search by:
   - Title keywords
   - Tags
   - Date
   - Sort order
3. Click "Expand" on cards to see full details
4. Use "Delete" to remove questions

### Image Upload
- Supports common image formats (JPEG, PNG, GIF)
- Maximum file size: 5MB
- Images are stored in Firebase Storage
- Progress indicator during upload

## Security Considerations

### Firestore Security Rules
For development, the database is in test mode. For production, implement proper security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /questions/{document} {
      allow read, write: if true; // Update for production
    }
  }
}
```

### Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read, write: if true; // Update for production
    }
  }
}
```

## Deployment

### Firebase Hosting (Recommended)
```bash
npm run build
npx firebase-tools
firebase init hosting
firebase deploy
```

### Other Options
- Netlify
- Vercel
- GitHub Pages (with proper routing setup)

## Features in Detail

### Real-time Updates
- Uses Firestore `onSnapshot` for live data
- Automatic UI updates when questions are added/deleted
- No manual refresh required

### Image Management
- Automatic filename generation with timestamps
- Error handling for upload failures
- File type and size validation
- Preview functionality

### Responsive Design
- Mobile-first approach
- Semantic UI React components
- Flexible grid system
- Touch-friendly interactions

## Known Issues

- Image uploads may be slow on slower connections
- Large number of questions may impact performance
- Date filtering is currently day-based only

## Future Enhancements

- User authentication and authorization
- Question editing functionality
- Comments and replies system
- Advanced search with full-text capabilities
- Drag-and-drop question reordering
- Email notifications
- Analytics and reporting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes as part of SIT313 coursework.

## Support

For issues and questions, please create an issue in the GitHub repository or contact the development team.

---

**Note**: This is a student project for Task 8.1D in SIT313. The Firebase configuration and security rules are set for demonstration purposes and should be updated for production use.
