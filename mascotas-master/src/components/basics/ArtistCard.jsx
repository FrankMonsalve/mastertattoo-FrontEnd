import PropTypes from 'prop-types';
import  imgCayms from '../../assets/icons/CAYMS.png';
import '../../styles/ArtistCard.css'

const ArtistCard = ({name, img, Instagram}) => {
  return (
      <div className='card'>  
        <article>
          <section>
            <h3>Jhonatan Cayms: {name}</h3>
            <a href='https://www.instagram.com/caymstattooart/' target='_blank'>{Instagram}</a>
          </section>
          <section className='img-artista'>
            <img src={imgCayms}>{img}</img>
          </section> 
        </article>    
      </div>
  )
}
  ArtistCard.propTypes = {
  name: PropTypes.string.isRequired,
  Instagram: PropTypes.string,
  img: PropTypes.element,
}
export default ArtistCard;
