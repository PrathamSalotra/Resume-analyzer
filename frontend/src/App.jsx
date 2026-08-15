import React from 'react'
import { RouterProvider } from "react-router-dom";
import { router } from "./app.routes.jsx";
import { AuthProvider } from './features/auth/auth.context.jsx';

function App() {
  return (
    <AuthProvider>{/* now the whole application has the access of the auth provider values*/}
      <RouterProvider router={router}/>
    </AuthProvider>
  )
}

export default App
