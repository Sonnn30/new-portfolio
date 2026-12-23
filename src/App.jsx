import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Hero1 from './components/hero1'
import Navbar from './components/navbar'
import Hero2 from './components/hero2'
import Project from './components/project'
import Connect from './components/connect'
import Footer from './components/footer'
import Project_detail from './components/project_detail'
import Tech_stack from './components/tech_stack'
import Chatbot from './components/chatbot'
import Journey from "./components/journey"
import Welcome from './components/welcome'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const { pathname } = useLocation()
  const isDetail = pathname === '/project-detail'

  return (
    <main className={`flex flex-col ${isDetail ? '' : 'gap-25'}`}>
      <ScrollToTop />
      <Welcome />
      {!isDetail && <Navbar/>}
      <Routes>
        <Route path='/' element={
          <>
            <Hero1/>
            <div id="profile"><Hero2/></div>
            <Tech_stack/>
            <Journey/>
            <div id="portfolio"><Project/></div>
            <div id="contact"><Connect/></div>
            <Chatbot/>
          </>
        }/>
        <Route path='/project-detail' element={<Project_detail/>}/>
      </Routes>
      <Footer/>
    </main>
  )
}

export default App