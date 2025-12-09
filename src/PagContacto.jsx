function PagContacto() {
  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4">📞 Contactos</h1>

      <div className="text-center">
        <img
          src="https://www.tuexperto.com/wp-content/uploads/2021/06/google-contacts-1.jpg"
          alt="Contacto"
          style={{ width: "250px", borderRadius: "10px" }}
        />
      </div>

      <p className="text-center mt-3">
        Si necesitas comunicarte conmigo, aquí tienes mis datos principales.
        Estoy disponible para consultas, proyectos y colaboraciones académicas.
      </p>

      <div className="card shadow mt-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <div className="card-body">

          <h4 className="card-title text-center mb-3">Información de contacto</h4>

          <p><strong>👤 Nombre:</strong> Diego Daniel Huayhua Huayhua</p>
          <p><strong>📧 Correo:</strong> diegodanielhh123@gmail.com</p>
          <p><strong>💻 GitHub:</strong> DiegoDanielHh</p>

          <div className="text-center mt-3">

            <a
              href="https://github.com/DiegoDanielHh"
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark"
            >
              Ver GitHub
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}

export default PagContacto;
