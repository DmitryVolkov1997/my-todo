import './App.css'
import {Route, Routes} from "react-router";
import HomePage from "@/pages/home/HomePage.jsx";
import CompletedPage from "@/pages/completed-page/CompletedPage.jsx";
import TodayTasksPage from "@/pages/today-tasks-page/TodayTasksPage.jsx";

function App() {
    return (
        <Routes>
            <Route path='/' element={<HomePage/>}/>
            <Route path='/tasks/today' element={<TodayTasksPage/>}/>
            <Route path='/tasks/completed' element={<CompletedPage/>}/>
        </Routes>
    )
}

export default App
