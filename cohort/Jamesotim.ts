
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "James Otima",
  location: "Kenya",
 goals: [
  "Learn TypeScript",
  "Become a Full-Stack Software Engineer",
  "Build useful software applications",
  "Contribute to the PLP cohort"
],
  githubUrl: "https://github.com/Jamesotim"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
