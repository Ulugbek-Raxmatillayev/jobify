# Frontend-Backend Integration Guide

## Overview

The frontend is now fully integrated with the NestJS backend API. All API calls are handled through a centralized API client with automatic token management and error handling.

## API Client Setup

### Base Configuration

The API client is configured in `lib/api/client.ts`:
- Base URL: `http://localhost:3000/api/v1` (configurable via `NEXT_PUBLIC_API_URL`)
- Automatic JWT token injection from cookies/localStorage
- Automatic token refresh on 401 errors
- Global error handling

### Authentication Flow

1. **Login/Register**: Tokens are stored in both localStorage and cookies
2. **Token Refresh**: Automatically handled by axios interceptors
3. **Logout**: Clears tokens from all storage locations

## API Modules

### Auth (`lib/api/auth.ts`)
- `register()` - User/Worker registration
- `login()` - User authentication
- `refreshToken()` - Token refresh
- `logout()` - User logout

### Users (`lib/api/users.ts`)
- `getProfile()` - Get current user profile
- `updateProfile()` - Update user profile
- `getAllUsers()` - Admin: Get all users
- `getUserById()` - Admin: Get user by ID

### Workers (`lib/api/workers.ts`)
- `getAllWorkers()` - Get workers list with filters
- `getWorkerById()` - Get worker profile
- `getMyProfile()` - Worker: Get own profile
- `updateMyProfile()` - Worker: Update own profile

### Job Requests (`lib/api/job-requests.ts`)
- `createRequest()` - Create new job request
- `getUserRequests()` - User: Get own requests
- `getWorkerRequests()` - Worker: Get incoming requests
- `updateRequestStatus()` - Worker: Accept/Reject/Complete request

### Videos (`lib/api/videos.ts`)
- `createVideo()` - Worker: Upload video
- `getAllVideos()` - Get videos list
- `getVideoById()` - Get video details
- `getMyVideos()` - Worker: Get own videos
- `deleteVideo()` - Worker: Delete video

### Laws (`lib/api/laws.ts`)
- `getAllLaws()` - Get laws list
- `getLawById()` - Get law details
- `getCategories()` - Get law categories

### AI Tutor (`lib/api/ai-tutor.ts`)
- `chat()` - Send message to AI assistant
- `getUserSessions()` - Get chat history

### Admin (`lib/api/admin.ts`)
- `getDashboardStats()` - Get admin analytics
- `assignWorkerToUser()` - Assign worker to user

## React Hooks

### `useAuth()`
Hook for authentication state and role-based routing:
```typescript
const { user, isAuthenticated, logout, isLoading } = useAuth('USER')
```

### `useApi<T>()`
Generic hook for API calls with loading/error states:
```typescript
const { data, loading, error, execute, reset } = useApi<ResponseType>()
```

## Route Protection

### Middleware (`middleware.ts`)
- Protects routes requiring authentication
- Redirects to login if no token found
- Preserves redirect URL for post-login navigation

### Page-Level Protection
Use `useAuth()` hook with required role:
```typescript
const { user, isAuthenticated } = useAuth('USER')
```

## Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

## Error Handling

All API errors are handled consistently:
- Network errors: Displayed to user
- 401 errors: Automatic token refresh or redirect to login
- Validation errors: Shown in form fields
- Server errors: Displayed with user-friendly messages

## State Management

- **Zustand Store**: `lib/store/auth-store.ts` for authentication state
- **React Hooks**: `hooks/useApi.ts` for API call state
- **Local State**: Component-level state for forms and UI

## Integration Checklist

- [x] API client with interceptors
- [x] Authentication flow (login/register/logout)
- [x] Token management (storage & refresh)
- [x] User dashboard integration
- [x] Workers listing & profile
- [x] Job request creation
- [x] AI tutor chat integration
- [x] Route protection middleware
- [x] Error handling & loading states
- [x] Role-based access control

## Next Steps

1. Add video upload functionality
2. Implement real-time notifications
3. Add file upload handling
4. Implement search functionality
5. Add pagination for lists
6. Add caching for API responses

