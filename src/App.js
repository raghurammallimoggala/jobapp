import {BrowserRouter,Routes, Route, Navigate} from "react-router-dom"
import Login from "./components/Login"
import Home from "./components/Home"
import Jobs from "./components/Jobs"
import JobItemDetails from "./components/JobItemDetails"
import NotFound from "./components/NotFound"
import './App.css';

const App=()=>(
<BrowserRouter>
<Routes>
  <Route  path="/login" element={<Login/>}/>
  <Route  path="/" element={<Home/>}/>
  <Route  path="/jobs" element={<Jobs/>}/>
  <Route  path="/jobs/:id" element={<JobItemDetails/>}/>
  <Route  path="/not-found" element={<NotFound/>}/>
  <Route  path="*" element={<Navigate to="/not-found" replace />} />
</Routes>
</BrowserRouter>
)
export default App;
