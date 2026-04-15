import { About } from './components/About'
import { Contact } from './components/Contact'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { NavBar } from './components/NavBar'
import { Services } from './components/Services'

function App() {


  return (
    <main>
      <NavBar />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Contact />
    </main>
  )
}

export default App
