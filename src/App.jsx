import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import sun from "./image/sun.jpg";
import mercury from "./image/mercury.jpg";
import venus from "./image/venus.jpg";
import earth from "./image/earth.jpg";
import mars from "./image/mars.jpg";
import jupiter from "./image/jupiter.jpg";
import saturn from "./image/saturn.jpg";
import uranus from "./image/uranus.jpg";
import neptune from "./image/neptune.jpg";
function App() {
 const planets = [
  { name: "Sun", type: "The Sun is a yellow dwarf star and the largest object in our system, holding over 99% of its total mass.", image: sun },
  { name: "Mercury", type: " The smallest and closest planet to the Sun. Because it has almost no atmosphere, it experiences extreme temperature fluctuations", image: mercury },
  { name: "Venus", type: " The second planet and the hottest in the Solar System. It is often called Earth's twin due to its similar size, but it has a thick, toxic atmosphere that traps heat.", image: venus },
  { name: "Earth", type: " The third planet from the Sun and the only known world to harbor life. Its surface is covered by 71% water and it has one natural satellite, the Moon.", image: earth },
  { name: "Mars", type: "( Known as the Red Planet due to iron oxide (rust) on its surface, it is a cold, dry, rocky world with a very thin atmosphere.)", image: mars },
  { name: "Jupiter", type: " The largest planet in the Solar System—so huge that over 1,000 Earths could fit inside it. It features the Great Red Spot, a massive storm that has raged for centuries", image: jupiter },
  { name: "Saturn", type: " The second-largest planet, instantly recognizable by its vast and spectacular rings made of icy particles, comets, and asteroids", image: saturn },
  { name: "Uranus", type: " An icy giant that is unique because it spins almost entirely on its side, likely due to an ancient collision. It has a pale blue color caused by methane in its atmosphere.", image: uranus },
  { name: "Neptune", type: " The farthest planet from the Sun, making it one of the coldest places in the system. It is a brilliant blue and has supersonic winds and a thick, stormy atmosphere", image: neptune },
];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #020617, #0f172a)",
        color: "white",
      }}
    >
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">
            ☀️ Solar System Explorer 🌙
          </span>
        </div>
      </nav>

      <div className="container py-5">

        <motion.div
          className="text-center"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
        >
          <h1 style={{ fontSize: "90px" }}>🌞🌕</h1>
        </motion.div>

        <motion.h1
          className="text-center display-3 fw-bold"
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Explore Our Solar System
        </motion.h1>

        <motion.p
          className="text-center fs-4 text-light mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Our Solar System is a vast planetary system consisting of our star (the Sun), eight planets, dwarf planets, and millions of smaller bodies like asteroids and comets.
        </motion.p>

        <div className="row">
          {planets.map((planet, index) => (
            <motion.div
              className="col-md-4 mb-4"
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="card bg-dark text-white shadow-lg h-100"
                whileHover={{
                scale: 1.08,
                 y: -12,
                 }}
              >
                <>
  <img
    src={planet.image}
    alt={planet.name}
    className="card-img-top"
    style={{
      height: "250px",
      objectFit: "cover",
    }}
  />

  <div className="card-body text-center">
    <h3>{planet.name}</h3>
    <p>{planet.type}</p>
  </div>
</>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;