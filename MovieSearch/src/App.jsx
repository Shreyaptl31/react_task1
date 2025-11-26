import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Movie from './movie/Movie';


function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Movie />} />

        </Routes>
      </Router>
    </>
  )
}

export default App;
