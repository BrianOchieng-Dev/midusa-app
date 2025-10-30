import './Project.css';
import poster1 from '../assets/poster1.webp'
import poster from '../assets/poster.webp'
import { Link } from "react-router-dom";
import poster2 from '../assets/poster2.png';
import poster3 from '../assets/poster3.png';
import poster4 from '../assets/poster4.png';  
import flyer1 from '../assets/flyer1.png'
import flyer2 from '../assets/flyer2.png'
import flyer3 from '../assets/flyer3.png'
import flyer4 from '../assets/flyer4.png'
import flyer5 from '../assets/flyer5.png'
import card1 from '../assets/card1.png'
import card2 from '../assets/card2.png'
import card3 from '../assets/card3.png'
import card4 from '../assets/card4.png'
import card5 from '../assets/card5.png'
import Footer from './Footer';
//import Nav from './Navbar'
function Projects() {
  const posters = [
    { id: 1, title: 'Business Poster', image: poster1},
    { id: 2, title: 'Fitness Poster', image: poster },
    { id: 3, title: 'Crochet Promo', image: poster2 },
    { id: 4, title: 'Advert Poster', image: poster3 },
    { id: 5, title: 'Praise Ad', image: poster4},
  ];

  const flyers = [
    { id: 1, title: 'Beauty Flyer', image: flyer1 },
    { id: 2, title: 'Restaurant Flyer', image: flyer2 },
    { id: 3, title: 'Gym Flyer', image: flyer3 },
    { id: 4, title: 'Event Flyer', image: flyer4 },
    { id: 5, title: 'Business Flyer', image: flyer5 },
  ];

  const cards = [
    { id: 1, title: 'Minimal Business Card', image: card1 },
    { id: 2, title: 'Creative Card', image: card2 },
    { id: 3, title: 'Corporate Card', image: card3 },
    { id: 4, title: 'Modern Card', image: card4 },
    { id: 5, title: 'Personal Card', image: card5},
  ];

  const renderGallery = (title, items) => (
    <div className="category">
      <h2>{title}</h2>
      <div className="project-grid">
        {items.map((item) => (
          <div key={item.id} className="project-card">
            <img src={item.image} alt={item.title} />
            <div className="overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
       
      </div>
    </div>
  );

  return (
    <>
    <section className="projects" id="projects">
      <h1 className="section-title">Our Projects</h1>
      <p className="section-sub">A selection of our creative works</p>

      {renderGallery(' Posters', posters)}
      {renderGallery(' Flyers', flyers)}
      {renderGallery(' Business Cards', cards)}
       <Link to="/" className="btn">← Back to Home</Link>
    </section>
    <Footer/>
    </>
  );
}

export default Projects;
