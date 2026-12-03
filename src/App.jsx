import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Evento, Viaggio, Programma, Faq, Footer } from './components/Sections.jsx'
import RoomChapters from './components/RoomChapters.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import MobileBar from './components/MobileBar.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#registrati">Vai alla registrazione</a>
      <Nav />
      <main id="top">
        <Hero />
        <Evento />
        <Viaggio />
        <RoomChapters />
        <Programma />
        <Faq />
        <RegistrationForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
