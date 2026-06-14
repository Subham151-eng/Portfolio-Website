import { skills } from "../data/skills";

  
export default function Skills() {
  return (
    <section id="skills" className="py-24 px-10">
      <h2 className="text-5xl text-center text-red-500 mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-5 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-zinc-900 border border-red-500 p-6 rounded-xl hover:shadow-red-500 hover:shadow-lg transition"
          >
            {skill.name}
            <div className="w-full bg-zinc-700 h-2 mt-2 rounded-full">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}