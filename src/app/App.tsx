import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { TimelineSection } from "./components/TimelineSection";
import { FinalSection } from "./components/FinalSection";
import nuestroComienzo from '../assets/images/2d21b403860d190c7c76441036c5e9966a7e4e36.png';
import headerImage from '../assets/images/da5c0e70e11b60fd0cb69721b6b01a5eb8f83133.png';
import viajeChina from '../assets/images/cfa5afbdaa1cd153d819b77c52190640e91ea35e.png';
import primeraEscapada from '../assets/images/a734feda58129cfc71705c36511d5b936b07d4d9.png';
import cenasConversaciones from '../assets/images/af284698f52ff3d85587c2bc3d1ae607034912df.png';
import momentosEspeciales from '../assets/images/c27df734a7df5e7d6c957344f8431f0fe66b0aae.png';
import finalImage from '../assets/images/72946ce3de1d6a8a1766ca2cd22f4805a8b7fed9.png';

export default function App() {
  const timelineEvents = [
    {
      date: "Febrero 2025",
      title: "Nuestro Comienzo",
      description: "El día que me armé de valor para pedirte estar juntos por siempre, nunca olvidaré el caos que fue prepararlo todo, pero salió bien.",
      imageUrl: nuestroComienzo
    },
    {
      date: "Abril 2025",
      title: "Ir al Cine Juntos",
      description: "Algunas películas que te han gustado, otras que no tanto, pero lo importante siempre ha sido hacer cosas juntos y pasarlo bien.",
      imageUrl: primeraEscapada
    },
    {
      date: "Junio 2025",
      title: "Nuestras comidas juntos",
      description: "Tantas cosas ricas que hemos comido que es difícil acordarse de todas, pero yo me quedo con la comida en el Voltereta, ya que fue lo primero que hice con el primer sueldo del McDonalds.",
      imageUrl: momentosEspeciales
    },
    {
      date: "Noviembre 2025",
      title: "Nuestro Viaje a Madrid",
      description: "Nuestro corto pero intenso viaje, espero que mereciera la pena acabar con los pies muertos tras 3 días de hacer de todo e ir al concierto juntos.",
      imageUrl: cenasConversaciones
    },
    {
      date: "Diciembre 2026",
      title: "Viaje a China",
      description: "Y todo lo que aun nos queda por hacer, pero lo mas impactante es el viaje a China, aún me da incertidumbre saber como va a ser, pero seguro que estando juntos va a ser genial.",
      imageUrl: viajeChina
    }
  ];

  return (
    <div className="bg-white">
      <HeroSection 
        imageUrl={headerImage}
      />
      
      <StatsSection />

      <div className="relative bg-gradient-to-b from-white via-pink-50 to-white py-8">
        <div className="text-center mb-8 px-6">
          <h2 className="text-3xl mb-4">Nuestra Historia</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cada momento contigo ha sido un regalo. Aquí están algunos de los momentos más especiales de nuestro primer año.
          </p>
        </div>

        {timelineEvents.map((event, index) => (
          <TimelineSection
            key={index}
            date={event.date}
            title={event.title}
            description={event.description}
            imageUrl={event.imageUrl}
            index={index}
          />
        ))}
      </div>

      <FinalSection 
        imageUrl={finalImage}
      />
    </div>
  );
}