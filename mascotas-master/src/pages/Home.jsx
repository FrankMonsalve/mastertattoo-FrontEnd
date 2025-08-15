import "../styles/global.css";
import imageOrigin from "../assets/icons/anime.png";
import imageSalud from "../assets/icons/realismoColor.png";
import imageDatos from "../assets/icons/realismoSombras.png";
import Card from "../components/basics/Card";
import './home.css';


const Home = () => {
    return (
        <>
            <h3 className="subtitle-main">Descubre el arte del tatuaje</h3>
            <div className="container-cards">
                <div className="card-wrapper">
                    <Card image={imageOrigin} text="Sobre nosotros" />
                    <p className="card-description">Conoce la historia y la pasión detrás de Master Tattoo.</p>
                </div>
                <div className="card-wrapper">
                    <Card className="middle-card" image={imageSalud} text="Nuestro método" />
                    <p className="card-description">Descubre nuestro proceso para garantizar tatuajes de calidad.</p>
                </div>
                <div className="card-wrapper">
                    <Card image={imageDatos} text="Cuidados del tatuaje" />
                    <p className="card-description">Consejos esenciales para mantener tu tatuaje impecable.</p>
                </div>
            </div>
           
        </>
    );
}

export default Home;
