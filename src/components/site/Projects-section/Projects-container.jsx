import Project from "./Project-component";
import { GiTicTacToe } from "react-icons/gi";
import { IoFootsteps } from "react-icons/io5";
import { GiAirplaneDeparture } from "react-icons/gi";
const app = [
  {
    id: 100,
    title: "Tic-tac-toe",
    description: "This is the first official react tutorial I came across! 😆.",
    tags: ["React", "Tutorial"],
    link: "/pages/react-projects/tic-tac-toe",
    icon: GiTicTacToe,
  },
  {
    id: 101,
    title: "Steps",
    description:
      "📑 Followed Jonas' instructions to get my hands back on react!",
    tags: ["React", "Assignment", "Course", "Tutorial"],
    link: "/pages/react-projects/steps-app",
    icon: IoFootsteps,
  },
  {
    id: 102,
    title: "Far-Away",
    description:
      "📑 Followed Jonas' instructions to get my hands back on react!",
    tags: ["React", "Assignment", "Course", "Tutorial"],
    link: "/pages/react-projects/far-away",
    icon: GiAirplaneDeparture,
  },
];

const ProjectsContainer = () => {
  return (
    <section id="projects" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-light mb-4 section-title">React journey!</h2>
      <p className="text-purple-400 text-left mx-auto mb-12">
        I made these projects while learning front end web development
        especially working with react.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {app.map((e) => (
          <Project
            key={e.id}
            title={e.title}
            note={e.description}
            tags={e.tags}
            link={e.link}
            icon={e.icon}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsContainer;
