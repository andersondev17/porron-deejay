import { useInView } from "../hooks/useInView";

interface CategoryData {
  name: string;
  imageUrl: string;
}

const CATEGORIES: CategoryData[] = [
  {
    name: "festivales",
    imageUrl: "/images/back-porron.png"
  },
  {
    name: "discotecas",
    imageUrl: "/images/porron-back.png"
  },
  {
    name: "reservas",
    imageUrl: "/images/hero.png"
  }
];

export default function StageCategories() {
  const { ref, isVisible } = useInView(0.1);

  const handleAction = (categoryName: string) => {
    // Elegant routing / scrolling to target sections
    if (categoryName === "reservas" || categoryName === "discotecas") {
      const element = document.getElementById("booking") || document.getElementById("contacto") || document.querySelector("footer");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (categoryName === "festivales") {
      const element = document.getElementById("live-music") || document.getElementById("sets") || document.querySelector("iframe");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section 
      className="relative w-full bg-white text-white min-h-screen flex flex-col justify-center"
      aria-label="Escenario y Experiencias"
      id="experiencias-escenario"
    >
      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-3 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        {CATEGORIES.map((category, index) => {
          const delayStyle = { transitionDelay: `${index * 150}ms` };
          
          return (
            <div
              key={category.name}
              style={delayStyle}
              className="relative flex flex-col justify-between items-start p-6 sm:p-8 md:p-12 min-h-[400px] sm:min-h-[500px] md:min-h-[750px] overflow-hidden group transition-all duration-700"
            >
              {/* Background Image */}
              <img
                src={category.imageUrl}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500 z-[1]" />

              {/* Category Name (vertical text bottom-to-top) */}
              <h2
                className="relative z-10 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium select-none lowercase transition-transform duration-500 group-hover:-translate-y-2 pointer-events-none"
                style={{
                  writingMode: "vertical-lr",
                  transform: "rotate(180deg)",
                }}
              >
                {category.name}
              </h2>

              {/* Shop Button */}
              <button
                onClick={() => handleAction(category.name)}
                className="btn-primary relative z-10 mt-auto px-8 py-3 bg-white text-black rounded-full text-sm font-semibold tracking-wide uppercase transition-all shadow-md active:scale-95 cursor-pointer"
              >
                shop {category.name}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
