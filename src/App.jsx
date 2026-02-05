import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoadingProvider } from './contexts/LoadingContext'
import DefaultLayout from "./layouts/DefaultLayout"
import HomePage from "./pages/HomePage"
import ProjectPage from "./pages/ProjectPage"



function App() {

  return (
    <>
      <LoadingProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path='/project/:id' element={<ProjectPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LoadingProvider>
    </>
  )
}

export default App
