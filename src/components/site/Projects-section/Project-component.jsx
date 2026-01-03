import Link from "next/link";

const Emblem = ({ icon }) => {
  const IconName = icon;
  return (
    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center text-gray-50">
      <IconName size="34" />
    </div>
  );
};
const Tag = (name) => {
  return <span className="tech-tag">{name.val}</span>;
};

const Project = (props) => {
  return (
    <div className="project-card bg-white rounded-xl p-6 shadow-md shadow-purple-100">
      <div className="flex items-center justify-between mb-4">
        <Emblem icon={props.icon} />
        <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
          Live
        </span>
      </div>
      <h3 className="text-2xl font-light mb-2">{props.title}</h3>
      <p className="text-purple-400 mb-4">{props.note}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {props.tags.map((e) => (
          <Tag key={e} val={e} />
        ))}
      </div>
      <div className="flex gap-3">
        <Link
          href={props.link}
          className="flex-1 bg-purple-600 text-purple-50 text-center py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Live Demo
        </Link>
        <Link
          href=""
          className="flex-1 border border-purple-300 text-purple-600 text-center py-2 rounded-lg hover:bg-purple-50 transition"
        >
          Code
        </Link>
      </div>
    </div>
  );
};
export default Project;
