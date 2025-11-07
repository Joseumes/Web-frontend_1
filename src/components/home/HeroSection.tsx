export const HeroSection = () => {
  return (
    <div className="hero bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-2xl mb-10 text-white shadow-2xl">
      <div className="hero-content text-center py-12 px-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            ¡Bienvenido a <span className="text-yellow-300">ARCADESTORE</span>!
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            Descubre los mejores juegos y diviértete con nuestra colección exclusiva
          </p>
        </div>
      </div>
    </div>
  );
};