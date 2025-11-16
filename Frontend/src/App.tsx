import { Route, Routes } from "react-router";
import LandingPage from "./pages/LandingPage";
import MovingGridGallery from "./pages/MovingGridGallery";
import AnimatedShapeBackground from "./pages/AnimatedShapeBackground";

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />}></Route>
            <Route
                path="/moving-grid-gallery"
                element={<MovingGridGallery />}></Route>
            <Route
                path="/animated-shape-background"
                element={<AnimatedShapeBackground />}></Route>
        </Routes>
    );
}

export default App;
