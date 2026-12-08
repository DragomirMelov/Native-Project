#🌍 TravelDiary 

##📦 Download APK
⬇️ **Download the APK here** => https://expo.dev/accounts/dragomelovs-team/projects/courseproject/builds/1fa075fb-2b84-444d-8c2b-6e9ec612756a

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

Main sections / tabs: Home Feed, Catalog (Grid), Create Post, Profile.

Details screens: Tapping a place opens the Details Screen showing the full image, title, location, date, rating, and description.

Create / Edit / Delete actions: Users can create new posts. They can only edit or delete posts that they have created (enforced by UI conditional rendering and Supabase Row Level Security)

1. Authentication & Session Handling
Authentication Flow

When the app starts, the Provider reads the SecureStore to check for an existing token.

The Context checks the auth state. If a token is found, the app renders the Main App Navigator.

On successful Login/Register, Supabase returns a JWT token, which is saved securely using a custom useSecureState hook.

On Logout, the SecureStore keys are deleted, the state is set to null, and the app automatically redirects back to the Auth Stack.

Session Persistence

How is the user session stored? The JWT token and user data are stored securely using expo-secure-store.

How is automatic login handled? The custom useSecureState hook loads the token on mount. An Axios interceptor automatically attaches the token to every API request, allowing the user to stay logged in even after completely closing the app.
