# User Directory - Brokod Internship Assignment

A modern, responsive React application that displays user information fetched from a public API with advanced search and filtering capabilities.

## 🚀 Features

- **User Display**: Shows name, email, and company information in a clean card layout
- **Advanced Search**: Filter users by name, email, or company name
- **Sorting**: Sort users alphabetically by name or company
- **Detailed View**: Modal popup with complete user information including:
  - Phone number
  - Website (clickable link)
  - Full address
  - Company catchphrase
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Graceful error messages if API fails
- **Empty States**: Helpful message when no results found
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI**: Glassmorphism effects, smooth animations, and gradient backgrounds

## 🛠️ Technologies Used

- **React 19** - Latest version with functional components and hooks
- **TypeScript** - Type-safe code
- **Tailwind CSS 4** - Modern utility-first styling
- **Vite** - Fast build tool and dev server
- **JSONPlaceholder API** - Public REST API for user data

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 API Endpoint

The application fetches data from:
```
https://jsonplaceholder.typicode.com/users
```

## 💡 Key Implementation Details

### React Best Practices
- Functional components with hooks (`useState`, `useEffect`)
- TypeScript interfaces for type safety
- Clean component structure
- Proper error handling and loading states

### User Experience
- Instant search with no delay
- Click anywhere on card to view details
- Click outside modal to close
- Clear search button when typing
- Results counter
- Smooth animations and transitions

### Responsive Design
- Mobile-first approach
- Grid layout: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Touch-friendly buttons and interactions

## 📱 Features Breakdown

### Search Functionality
- Real-time filtering as you type
- Searches across name, email, and company name
- Clear button to reset search

### Sorting Options
- Sort by Name (A-Z)
- Sort by Company (A-Z)
- Visual indicator for active sort

### User Cards
- Avatar with first letter of name
- Hover effects with scale animation
- Company and location icons
- Gradient "View Details" button

### Detail Modal
- Full user information
- Color-coded information cards
- Direct email link
- External website link
- Smooth scale-in animation

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradients**: Purple, pink, and rose color scheme
- **Animations**: Fade-in, scale, and hover effects
- **Icons**: SVG icons for better scalability
- **Typography**: Inter font for modern look

## 📝 Assignment Requirements Checklist

✅ Fetch users from JSONPlaceholder API  
✅ Display name, email, and company name  
✅ Clean, responsive layout  
✅ Search bar to filter by name  
✅ "View Details" button for each user  
✅ Show phone, website, and address in modal  
✅ Modern React best practices  
✅ Functional components and hooks  
✅ Clean component structure  

## 🎯 Bonus Features Added

- TypeScript for type safety
- Sort functionality
- Enhanced search (name, email, company)
- Loading skeletons
- Error handling
- Empty states
- Results counter
- Direct email link
- Smooth animations
- Professional UI/UX

## 👨‍💻 Developer

Built as part of the Brokod Software Engineer Intern application process.

---

**Submission Date**: November 7, 2025
