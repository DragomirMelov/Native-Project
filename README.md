#🌍 TravelDiary 

##📦 Download APK
⬇️ **Download the APK here** => 
https://expo.dev/accounts/dragomelovs-team/projects/courseproject/builds/18665503-7c97-4597-bca9-1e6096f72235
dropBox Link
https://www.dropbox.com/scl/fi/3zgt15ekp1aaqhucxlt7d/application-18665503-7c97-4597-bca9-1e6096f72235.apk?rlkey=ye5oxoidagg8drnfp4ifh2nid&st=l1nig814&dl=0

##🛠️ How to Install and Run

1. Clone the repository.
2. Run `npm install` to install all dependencies.
3. Add your Supabase environment variables in the `.env.local` file (`EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`).
4. Run `npx expo start` to start the development server.
5. Scan the QR code with the **Expo Go** app or run on an emulator.


## 1. Project Overview


| Property | Value |
|---|---|
| **Application Name** | TravelDiary |
| **Application Category / Topic** | Travel / Places Catalog |
| **Main Purpose** | TravelDiary is a mobile application that allows users to document and share the places they have visited. Users can create a personal catalog of locations, attach photos, rate their experiences, and keep track of their travel history. |

---

## 2. User Access & Permissions

### Guest (Not Authenticated)

Available screens or actions: Guests can only access the Authentication Stack. They can view the Login screen or navigate to the Register screen to create an account. They can only view posts, but do not have the right to create, edit, or delete them.

### Authenticated User

Main sections / tabs: Home Feed,  Create Post, Profile.

Details screens: Tapping a place opens the Details Screen showing the full image, title, location, date, rating, and description.

Create / Edit / Delete actions: Users can create new posts. They can only edit or delete posts that they have created (enforced by UI conditional rendering and Supabase Row Level Security)

## Authentication & Session Handling
Authentication Flow

When the app starts, the Provider reads the SecureStore to check for an existing token.

The Context checks the auth state. If a token is found, the app renders the Main App Navigator.

On successful Login/Register, Supabase returns a JWT token, which is saved securely using a custom useSecureState hook.

On Logout, the SecureStore keys are deleted, the state is set to null, and the app automatically redirects back to the Auth Stack.

### Session Persistence


- **How is the user session stored?** The JWT token and user data are stored securely using `expo-secure-store`.
- **How is automatic login handled?** The custom `useSecureState` hook loads the token on mount. An Axios interceptor automatically attaches the token to every API request, allowing the user to stay logged in even after completely closing the app.

---
## 4. Navigation Structure

### Root Navigation Logic
- In `App.js`, I am using a Bottom Navigator. It contains three navigators, including `HomeNav`—which handles the "Discover" page—as well as the detail and edit screens.

The other two navigators are ProfilesNav and CartNav.
CartNav is a single-screen navigator used to display the screen for creating a component.
ProfilesNav contains logic that, if the user is authenticated, hides the two forms within the Auth navigator and displays a screen containing profile information.

The Auth navigator has two screens login and register, they are forms for authentication

### Main Navigation
- The main app uses a **Bottom Tab Navigator** with 3 sections: Discover, Make Post, and Profile.

### Nested Navigation
- **Yes.** The Discover Tab and Profile Tab contain nested `Stack Navigators`.
- **Example:** The Home Stack (`HomeNav.jsx`) includes: `Home` (List) → `PlaceDetail` (Details) → `Edit` (Form). This keeps the bottom tabs visible while navigating through nested screens.

### How is the user session stored?
The user session is stored securely using expo-secure-store. When a user logs in or registers, Supabase returns a JWT (JSON Web Token) along with the user data. This token is saved in the device's encrypted keychain using a custom hook called useSecureState. We do not use AsyncStorage because sensitive tokens should never be stored in plain text.

### How is automatic login handled after app restart?
Automatic login is handled through a combination of the custom useSecureState hook and an Axios interceptor:

On App Start: When the app restarts, the Provider component mounts. The useSecureState hook automatically reads the encrypted token from SecureStore.

State Update: If a valid token is found, the global auth state is set to true.

Protected Navigation: The Root.jsx navigator sees that auth is true and automatically bypasses the Login screen, rendering the Main App (Bottom Tabs) directly.

API Requests: An Axios interceptor automatically retrieves the token from SecureStore and attaches it as a Bearer token to every outgoing network request, so the user stays authenticated without ever having to type their password again.

When a user logsout, the token is deleted from secure storage.

## 5. List → Details Flow

### List / Overview Screen
- **Data displayed:** The Home screen displays a scrollable vertical feed of places (image, title, rating, category).
- **Interaction:** Users can scroll, use Pull-to-Refresh to get the latest data, or tap on a card to view more.

### Details Screen
- **Navigation triggered:** `navigation.navigate('PlaceDetail', { placeId: item.id })` is triggered on tap.
- **Data received:** The Details screen receives the `placeId` via route parameters. It uses this ID to fetch the specific object from the database.

---

## 6. Data Source & Backend

| Property | Value |
|---|---|
| **Backend Type** | Real backend (Supabase) |
| **Database** | PostgreSQL (via Supabase REST API) |
| **Authentication** | Supabase Auth |
| **Storage** | Supabase Storage (for post images) |
| **Security** | Row Level Security (RLS) policies implemented |

---
# 7. Data Operations (CRUD)

| Operation | Implementation Details |
|---|---|
| **Read (GET)** | Fetched on the Home screen via `placesApi.getAll()`, and on Details via `placesApi.getById(placeId)`. |
| **Create (POST)** | Implemented in `CreatePost` screen. Image is uploaded to Supabase Storage, then data is sent via `placesApi.create()`. |
| **Update (PATCH)** | Implemented in `EditPost` screen via `placesApi.update(id, payload)`. |
| **Delete (DELETE)** | Implemented in Details screen via `placesApi.remove(id)` with a confirmation Alert. |
| **UI Refresh** | After mutation, `navigation.goBack()` is called. `useFocusEffect` automatically re-fetches fresh data. |



## 8. Forms & Validation

### Forms Used
1. Login Form
2. Registration Form
3. Create Post Form
4. Edit Post Form

### Validation Rules
- **Password Field (Register):** Required, minimum 6 characters, and must match the "Confirm Password" field.
- **Title Field (Create/Edit):** Required, must be at least 3 characters long.
- **Location Field (Create/Edit):** Required, cannot be empty.
- **Image Field:** Requires either a picked image from the gallery or a valid HTTP URL.

---


## 9. Native Device Features

| Feature | Implementation |
|---|---|
| **Camera / Image Picker** | `expo-image-picker` |

**Usage Description:**
Used in the `CreatePost` and `EditPost` screens. When the user taps "📸 Pick New Image", the app requests gallery permissions and allows the user to select a photo. The photo is then uploaded to Supabase Storage, and the public URL is saved to the database.


## 10. Typical User Flow

1.  User lands on the Discover (Home) feed and taps 
2.  User Profile the Screen and is greeted with the Register screen.
3.  chooses whether to authenticate via login or registration
4.  After authentication, it proceeds to create a new post.
5.  After making a post, he goes to the "Discover screen."
6.  If he wants to delete or edit his post, he presses on it, and two buttons appear at the bottom of the screen.
7.  You click "Edit," a form appears where you make changes, and after saving, it takes you to the "Discover" screen.
8. If you press "Delete," an alert will appear asking if you are sure you want to delete it; if you proceed, you will be taken to the "Discovery screen."


## 11. Error & Edge Case Handling

- **Authentication Errors:** Supabase errors (e.g., wrong password, email already in use) are caught and displayed using user-friendly `Alert.alert` popups.
- **Network/Data Errors:** If the database connection fails, the Home screen displays an error message with a "Retry" button. Forms show loading spinners (`ActivityIndicator`) while submitting.
- **Empty States:** If the database is empty, the list displays a friendly "No places added yet" message.
- **Keyboard UX:** `KeyboardAvoidingView` and `ScrollView` are strictly configured on all forms to ensure the keyboard never covers the active input field.

