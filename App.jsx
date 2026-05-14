import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListHotels from './ListHotels';
import NewHotel from './NewHotel';
import SingleHotel from './SingleHotel';

function App() {
  

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<ListHotels />} />
        <Route path="/uj-szallas" element={<NewHotel />} />
        <Route path="/szallas/:id" element={<SingleHotel />} />
        

      </Routes>

    </BrowserRouter>
  )
}

export default App
