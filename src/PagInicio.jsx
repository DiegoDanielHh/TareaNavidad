import "./estilo.css"
function PagInicio() {
  return (
    <div className="padre">
      <div className="titulo">
      </div>
      <div className="img">
        <img src="https://media.gq.com.mx/photos/656cc4bf087cdc20a791dc56/4:3/w_2912,h_2184,c_limit/adornos%20de%20navidad.jpg" alt="" />
        <h1 className="textoEncima1">🎄 ¡Bienvenido a la Navidad! 🎄</h1>
        <h3 className="textoEncima2">Disfruta de la magia navideña de Bolivia en nuestra web.</h3>
      </div>
      <h2>Tradiciones, sabores, cultura y magia en cada rincón del país.</h2>
      <br />
      <div className="container">
        <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="true">
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="https://cdn.bolivia.com/sdi/2018/12/11/la-paz-da-la-bienvenida-a-la-navidad-con-villancicos-y-enormes-arboles-693249.jpg" className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src="https://cdn.bolivia.com/sdi/2023/12/23/trabajo-confirma-feriados-por-navidad-y-ano-nuevo-1214688.jpg" className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src="https://www.opinion.com.bo/asset/thumbnail,992,558,center,center/media/opinion/images/2022/11/25/2022112521023879348.jpg" className="d-block w-100" alt="..."/>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

    </div>
  );
}

export default PagInicio;
