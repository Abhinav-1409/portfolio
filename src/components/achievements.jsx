import { Award, Code2, Trophy, Star } from "lucide-react"

const achievements = [
  {
    icon: Code2,
    title: "LeetCode Knight",
    value: "1850+",
    description: "Rating with 450+ problems solved",
    link: "https://leetcode.com/u/user9160fd/",
    color: "from-amber-500 to-orange-500",
    glowColor: "shadow-amber-500/20",
  },
  {
    icon: Trophy,
    title: "Codeforces Pupil",
    value: "1350+",
    description: "Max rating achieved",
    link: "https://codeforces.com/profile/coder_pro69",
    color: "from-cyan-500 to-blue-500",
    glowColor: "shadow-cyan-500/20",
  },
  {
    icon: Award,
    title: "CodeChef 3-Star",
    value: "1450+",
    description: "Rating on CodeChef",
    link: "https://www.codechef.com/users/coder_pro69",
    color: "from-purple-500 to-pink-500",
    glowColor: "shadow-purple-500/20",
  },
  {
    icon: Star,
    title: "Problem Solver",
    value: "600+",
    description: "Total problems solved across platforms",
    link: null,
    color: "from-green-500 to-emerald-500",
    glowColor: "shadow-green-500/20",
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl italic text-foreground">Achievements</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement) => {
            const Wrapper = achievement.link ? "a" : "div"
            const wrapperProps = achievement.link
              ? { href: achievement.link, target: "_blank", rel: "noopener noreferrer" }
              : {}

            return (
              <Wrapper
                key={achievement.title}
                {...wrapperProps}
                className={`glass rounded-2xl p-6 transition-all duration-300 hover:scale-105 group ${achievement.glowColor} hover:shadow-lg`}
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <achievement.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{achievement.title}</h3>
                <p
                  className={`text-3xl font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent mb-2`}
                >
                  {achievement.value}
                </p>
                <p className="text-muted-foreground text-sm">{achievement.description}</p>
              </Wrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
