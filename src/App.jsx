const profile = {
  name: 'Mario Quiñones Castro',
  role: 'Alumno de Desarrollo Software',
  group: '9 Programacion',
  subject: 'Desarollo de app moviles',
  teacher: 'Profe. Myke',
  email: 'mario.quinones@Cesun.edu',
};

const skills = [
  'HTML semantico',
  'CSS Grid y Flexbox',
  'Componentes en React',
  'Diseno responsive',
];

const evidence = [
  {
    title: 'Distribucion',
    description:
      'La pantalla separa encabezado, panel informativo, resumen academico y tarjetas de contenido.',
  },
  {
    title: 'Usabilidad',
    description:
      'La informacion principal se ve de inmediato y los botones permiten navegar a cada seccion.',
  },
  {
    title: 'Estetica',
    description:
      'Se aplican colores equilibrados, jerarquia tipografica y espacios constantes para una vista limpia.',
  },
];

const agenda = [
  { label: 'Proyecto', value: 'Presentacion Mario Crank' },
  { label: 'Objetivo', value: 'Presentacion ' },
  { label: 'Entrega', value: 'Junio 2026' },
];


function App() {
  const goToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <main className="screen">
        <section className="hero-panel">
          <div className="identity-block">
            <span className="badge">Reporte de practica</span>
            <h1>Presentacion Mario Crank</h1>
            <p className="lead">
              Interfaz desarrollada para mostrar datos personales, informacion de Mario CRANK y evidencia de su aprendizaje en el curso de Desarrollo de App Moviles
              
            .
            </p>
            <div className="hero-actions">
              <button onClick={() => goToSection('perfil')}>Ver perfil</button>
              <button
                className="secondary"
                onClick={() => goToSection('rubrica')}
              >
                Revisar rubrica
              </button>
            </div>
          </div>

          <article className="student-card" id="perfil">
            <div className="avatar" aria-hidden="true">
              MC
            </div>
            <div>
              <p className="card-label">Alumno</p>
              <h2>{profile.name}</h2>
              <p className="card-role">{profile.role}</p>
            </div>
            <dl className="student-data">
              <div>
                <dt>Grupo</dt>
                <dd>{profile.group}</dd>
              </div>
              <div>
                <dt>Materia</dt>
                <dd>{profile.subject}</dd>
              </div>
              <div>
                <dt>Docente</dt>
                <dd>{profile.teacher}</dd>
              </div>
              <div>
                <dt>Correo</dt>
                <dd>{profile.email}</dd>
              </div>
            </dl>
          </article>
        </section>

        <section className="content-grid">
          <aside className="side-panel">
            <h3>Navegacion</h3>
            <button onClick={() => goToSection('resumen')}>Resumen</button>
            <button onClick={() => goToSection('habilidades')}>
              Habilidades
            </button>
            <button onClick={() => goToSection('rubrica')}>Rubrica</button>

            <div className="mini-note">
              Esta pantalla concentra la informacion principal del alumno en un
              solo lugar para facilitar su lectura.
            </div>
          </aside>

          <div className="main-stack">
            <section className="summary-panel" id="resumen">
              {agenda.map((item) => (
                <article className="summary-item" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </section>

            <section className="skills-panel" id="habilidades">
              <div className="section-heading">
                <p>Fortalezas</p>
                <h3>Habilidades aplicadas</h3>
              </div>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="rubric-panel" id="rubrica">
              <div className="section-heading">
                <p>Evaluacion</p>
                <h3>Criterios de la rubrica</h3>
              </div>
              <div className="evidence-grid">
                {evidence.map((item) => (
                  <article className="evidence-card" key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
