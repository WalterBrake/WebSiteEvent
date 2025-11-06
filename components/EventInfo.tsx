"use client";

export default function EventInfo() {
  const servicios = [
    {
      icon: "🎯",
      title: "Conferencias Inspiradoras",
      description:
        "Ponentes de clase mundial compartirán sus conocimientos y experiencias.",
    },
    {
      icon: "🤝",
      title: "Networking",
      description: "Conecta con profesionales y emprendedores de tu industria.",
    },
    {
      icon: "💡",
      title: "Talleres Prácticos",
      description: "Aprende habilidades prácticas en sesiones interactivas.",
    },
    {
      icon: "🏆",
      title: "Premios y Reconocimientos",
      description: "Participa en competencias y gana increíbles premios.",
    },
  ];

  const programacion = [
    { time: "09:00", event: "Registro y Bienvenida" },
    { time: "10:00", event: "Conferencia Principal" },
    { time: "12:00", event: "Coffee Break y Networking" },
    { time: "13:00", event: "Talleres Paralelos" },
    { time: "15:00", event: "Almuerzo" },
    { time: "16:00", event: "Sesiones de Trabajo" },
    { time: "18:00", event: "Cierre y Premiación" },
  ];

  return (
    <section id="evento" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Sobre el Evento
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un evento único donde la innovación, la tecnología y la creatividad
            se unen
          </p>
        </div>

        {/* servicios Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {servicios.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* programacion */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Agenda del Evento
          </h3>
          <div className="space-y-4">
            {programacion.map((item, index) => (
              <div
                key={index}
                className="flex items-center p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-24 font-bold text-lg">{item.time}</div>
                <div className="flex-1 text-lg">{item.event}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contadores del evento */}
        <div className="mt-20 text-center">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-indigo-50 rounded-xl">
              <div className="text-3xl font-bold text-indigo-600 mb-2">
                1000+
              </div>
              <div className="text-gray-700">Participantes</div>
            </div>
            <div className="p-6 bg-purple-50 rounded-xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
              <div className="text-gray-700">Ponentes</div>
            </div>
            <div className="p-6 bg-pink-50 rounded-xl">
              <div className="text-3xl font-bold text-pink-600 mb-2">20+</div>
              <div className="text-gray-700">Talleres</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
