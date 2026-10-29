import { RouterProvider } from 'react-router-dom'
import './App.css'
import routes from './routes/routes.js'
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
        toastClassName="!rounded-xl !border !border-gray-200 !shadow-lg "
        progressClassName="!bg-[#1ABAB2]"
      />
      <RouterProvider router={routes} />
    </>
  );
}

export default App
