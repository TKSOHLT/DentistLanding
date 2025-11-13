import Card from './components/Card.js';

export default function Team() {
  // src images
  const doctorOneSrc = '/images/team/doctor1.png';
  const doctorTwoSrc = '/images/team/doctor2.png';
  const doctorThreeSrc = '/images/team/doctor3.png';

  return (
    <section id="nosotros">
      <div className="mt-[100px] pb-[100px]">
        <div className="relative container mx-auto">
          <div className="flex justify-center mb-10">
            <h1 className="text-5xl font-bold text-center">Conoce a nuestro equipo</h1>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Cards */}
            <Card srcDoc={doctorOneSrc}></Card>
            <Card srcDoc={doctorTwoSrc} name='Dra. Perla Rodríguez'></Card>
            <Card srcDoc={doctorThreeSrc}></Card>
          </div>
        </div>
      </div>
    </section>
  );
}
