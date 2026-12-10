import FrostWindow from '../components/FrostWindow'
import { LandingPage } from './LandingV2'

/*
 * The home page: a frosted window at the top (wipe the glass to see the hills
 * behind it, and watch it fog back over), then the rest of the landing page.
 * The version with the tangle in its place lives at /mockup/tangle-home.
 */
export default function HomeV3() {
  return <LandingPage figure={<FrostWindow />} wide />
}
