import React from 'react'
import ErrorBoundary from './components/Error'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main'


const App = () => {
  
  return (
    <>
      <ErrorBoundary/>
      <Sidebar/>
      <Main/>
    </>
  )
}

export default App