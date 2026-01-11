import { FaArrowDown } from "react-icons/fa";
const Head = () => {
  return (
    <header className="bg-linear-to-br from-purple-200 to-purple-600 text-purple-50">
      <div className="container mx-auto px-4 py-30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-light mb-4 text-shadow-sm">
            <span className="text-purple-600">aievey</span>&apos;s Projects
            Gallery!
          </h1>
          <p className="text-xl mb-8">
            A collection of all my projects I made throughout my learning
            journey.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              Full Stack
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              Web Development
            </span>
          </div>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            <FaArrowDown />
            View Projects
          </a>
        </div>
      </div>
    </header>
  );
};

export default Head;
