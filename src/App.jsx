import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import TrainingLock from "./components/TrainingLock";

import Home from "./pages/Home";
import Training from "./pages/Training";
import Progress from "./pages/Progress";
import Recovery from "./pages/Recovery";
import Account from "./pages/Account";
import NotFound from "./pages/NotFound";

import { TrainingProvider } from "./contexts/TrainingContext";

import "./App.css";

function App() {
  return (
    <TrainingProvider>
      <BrowserRouter>
        <Header />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/training"
            element={
              <TrainingLock>
                <Training />
              </TrainingLock>
            }
          />

          <Route path="/progress" element={<Progress />} />
          <Route path="/recovery" element={<Recovery />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TrainingProvider>
  );
}

export default App;