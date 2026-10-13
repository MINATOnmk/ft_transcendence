import './App.css'
// Header is a JavaScript module without TypeScript declarations.
// @ts-expect-error
import Header from '../src/pages/SearchDoctor-page/components/Header.jsx'

function App() {

  return (
    <>
      <Header/>
    </>
  )
}

export default App
