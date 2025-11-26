import style from './Scrollbar.module.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
// import { BiArrowBack } from 'react-icons/bi';


const rawImg = import.meta.glob(('../../../assets/slidebar/*.{webp,jpg,jpeg,png}'),{eager:true});

const settings = {
    dots: true,
    infinite: true,
    speed: 100,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
  };

const Scrollbar = () => {
  const arrImg = Object.values(rawImg).map((img:any)=>img.default);
  return (
    <div style={{ width: "100%", margin: "0 auto" }}>
      <Slider {...settings} className={style.ScrollbarImg}>
        {arrImg.map((src, i) => (
          <div key={i} className={style.listImages}>
            <img src={src} className={style.orderImg} alt={`Slide ${i + 1}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Scrollbar