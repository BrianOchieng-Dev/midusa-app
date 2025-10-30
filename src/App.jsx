import Nav from './components/Navbar'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Learn from './components/Learn'
import design from './assets/design.png'
import img from './assets/img.svg'
import { FaArrowRight } from 'react-icons/fa'
import Card from './components/ServiceCard'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Projects from './components/Projects'
//import Price from './components/Price'
//import poster from './assets/poster.webp'
import { FaImage, FaFileLines, FaAddressCard } from "react-icons/fa6";

function App(){
  const h = "hero";
  return(
    <Routes>
    <Route path="/" element={
    <>
    <section id="home" className={h}>
    <header>
      <Nav/>
    </header>
    <div className='hero-text'>
      <div className="hero-span">
        <span>Founded</span>
        <span>By</span>
        <span>Midusa Brian</span>
      </div>
      <h1>
        Craft. Create <span className="h1-span">.Connect</span>
      </h1>
      <p>At Midusa Digital, we craft ideas into visuals, create powerful digital 
        identities, and connect businesses with the world.</p>
      <Learn/>
      <div className="hero-img">
        <img src={design} alt="hero-img" />
      </div>
    </div>
    </section>
    <main>
      <section id="about">
        <h2>About Us</h2>
        <div class="content">
        <div className='b-content'>
          <img src={img} alt="illustration" class="img"/>
        </div>
        <div className='b-content'>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptatum ad cupiditate
             minus quod necessitatibus quam eos vero beatae porro? Voluptate, animi itaque, voluptas
              officiis ducimus voluptates accusantium accusamus exercitationem nemo sequi neque asperiores vero id repellendus 
            rerum at pariatur dignissimos perspiciatis voluptatum! In beatae, sequi error quam deleniti ex.
          </p>
          <Link to="/projects" className="btn">
                      View our Portfolio <FaArrowRight/>
                    </Link>
        </div></div>
      </section>

      <section id="services">
        <h2>
          Our Services
        </h2>
        <p>Innovative digital solutions designed to elevate your brand</p>
        <div className="card">
          <Card
          icon={<FaImage/>}
          text="Poster Design"
          />
          <Card
          icon={<FaFileLines/>}
          text="Flyer Design"
         />
          <Card
          icon={<FaAddressCard/>}
          text="Business Card Design"/>
        </div>
      </section>
      <section id="contact">
        <Contact/>
        <Footer/>
      </section>

    </main>
    </>
    }/>
    <Route path="/projects" element={<Projects />} />
    </Routes>
  )
}
export default App