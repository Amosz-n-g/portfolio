import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Videos from './components/Videos'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Videos />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
