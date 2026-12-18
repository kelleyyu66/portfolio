import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import HomeSplit from './pages/HomeSplit'
import Placeholder from './pages/Placeholder'
import CaseStudy from './pages/CaseStudy'
import RoadTripJam from './pages/RoadTripJam'
import RoadTripJamV1 from './pages/RoadTripJamV1'
import Playbook from './pages/Playbook'
import Recoolit from './pages/Recoolit'
import PlantBased from './pages/PlantBased'
import About from './pages/About'
import LandingV2 from './pages/LandingV2'
import HomeV3 from './pages/HomeV3'
import HomeV2 from './pages/HomeV2'

export default function App() {
  return (
    <Routes>
      {/* the home page brings its own header and footer, so it sits outside the site chrome */}
      <Route index element={<HomeV3 />} />
      {/* where the home page was drafted; anyone with an old link lands on it */}
      <Route path="mockup/home-v3" element={<Navigate to="/" replace />} />
      <Route path="mockup/landing-v2" element={<Navigate to="/" replace />} />
      {/* the same page with the tangle at the top, as it was before the window */}
      <Route path="mockup/tangle-home" element={<LandingV2 />} />
      <Route element={<Layout />}>
        {/* the pond home page that came before, kept out of the way */}
        <Route path="mockup/pond-home" element={<Home />} />
        <Route path="mockup/split-hero" element={<HomeSplit />} />
        <Route path="mockup/home-v2" element={<HomeV2 />} />
        <Route path="work" element={<Placeholder title="work" />} />
        {/* written pages; the rest still use the template */}
        <Route path="work/road-trip-jam" element={<RoadTripJam />} />
        {/* the study as it was before the redesign: unlisted, linked from nowhere */}
        <Route path="work/road-trip-jam-v1" element={<RoadTripJamV1 />} />
        {/* the Road Trip Jam study was published under its old slug; keep that
            URL working for anyone who already has it */}
        <Route
          path="work/finding-magic-on-the-road"
          element={<Navigate to="/work/road-trip-jam" replace />}
        />
        <Route path="work/playbook" element={<Playbook />} />
        <Route path="work/recoolit" element={<Recoolit />} />
        <Route path="work/plant-based-challenge" element={<PlantBased />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="playground" element={<Placeholder title="playground" />} />
        <Route path="about" element={<About />} />
        <Route path="resume" element={<Placeholder title="resume" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
