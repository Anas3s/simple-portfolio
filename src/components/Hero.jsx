import photo from '../assets/anas.jpg'

function Hero() {
  return (
    <header className="hero">
      <div className="container hero-inner">
        <img src={photo} alt="Belhadj Anas" className="hero-photo" data-aos="fade-right" />

        <div data-aos="fade-left">
          <h1>Hi, I'm Belhadj Anas</h1>
          <p className="hero-text">
            Computer Science student learning full-stack web development
            and the basics of cybersecurity.
          </p>
          <a href="#projects" className="btn">See my work</a>
        </div>
      </div>
    </header>
  )
}

export default Hero
