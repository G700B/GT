function Home() {
  return (
    <>
      <section className="py-5 bg-white text-dark">
        <div className="container mt-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-5 fw-bold mb-4">
                Información sobre Reactivos químicos antes de su manipulación
              </h1>
              <p className="lead">
                Esta plataforma permite consultar fichas técnicas y protocolos de seguridad para el manejo responsable de sustancias químicas. Pensado para laboratorios, industrias o instituciones educativas.
              </p>
              <p>
                Accedé a datos esenciales antes de la manipulación, prevención ante incidentes, primeros auxilios, y escaneo inmediato mediante códigos QR.
              </p>
              <a href="/php/informacion.php" className="btn btn-primary btn-lg mt-3">
                Explorar Reactivos
              </a>
            </div>
            <div className="col-md-6 text-center">
              <img
                src="https://i0.wp.com/beliquimica.com.pe/wp-content/uploads/2023/02/Rombo-de-pictograma-CLP.png?w=920&ssl=1"
                alt="Seguridad Química"
                className="img-fluid"
                style={{ maxHeight: "300px" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container text-center">
          <div className="row g-4">
            <div className="col-md-4">
              <i className="fas fa-vials fa-3x text-primary mb-3"></i>
              <h5>Consulta de Reactivos</h5>
              <p>Accedé a fichas detalladas con propiedades físicas, químicas y riesgos asociados.</p>
            </div>
            <div className="col-md-4">
              <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
              <h5>Seguridad y Prevención</h5>
              <p>Revisá protocolos antes de manipular y conocé cómo actuar ante derrames o accidentes.</p>
            </div>
            <div className="col-md-4">
              <i className="fas fa-qrcode fa-3x text-primary mb-3"></i>
              <h5>Escaneo de Códigos QR</h5>
              <p>Escaneá etiquetas para acceder a la información de forma rápida desde cualquier dispositivo.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
