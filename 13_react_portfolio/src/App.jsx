import './App.css';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'];

const projects = [
  { title: 'E-Commerce App', text: 'Full stack shop with cart, payments and seller panel.', tag: 'Node / MongoDB' },
  { title: 'Snake and Ladder', text: 'Two player browser game built with plain JavaScript.', tag: 'JavaScript' },
  { title: 'University Finder', text: 'Search universities by country using a public API.', tag: 'API' }
];

function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div>
      <header className='nav'>
        <span className='logo'>Your Name</span>
        <nav>
          <a href='#about'>About</a>
          <a href='#skills'>Skills</a>
          <a href='#projects'>Projects</a>
          <a href='#contact'>Contact</a>
        </nav>
      </header>

      <div className='hero'>
        <h1>Hi, I am Your Name</h1>
        <p>Full Stack Web Developer</p>
        <a className='btn' href='#projects'>View My Work</a>
      </div>

      <Section id='about' title='About Me'>
        <p>I am a student who enjoys building web applications. Replace this text with a short introduction about yourself, your college and your interests.</p>
      </Section>

      <Section id='skills' title='Skills'>
        <div className='chips'>{skills.map(s => <span key={s} className='chip'>{s}</span>)}</div>
      </Section>

      <Section id='projects' title='Projects'>
        <div className='cards'>
          {projects.map(p => (
            <div className='card' key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <small>{p.tag}</small>
            </div>
          ))}
        </div>
      </Section>

      <Section id='contact' title='Contact'>
        <p>Email: yourname@example.com</p>
        <p>GitHub: github.com/yourname | LinkedIn: linkedin.com/in/yourname</p>
      </Section>

      <footer>&copy; 2026 Your Name</footer>
    </div>
  );
}
