
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Hussein Abdille",
  location: "Kenya",
  goals: [
    "Become a full-stack developer",
    "Learn TypeScript",
    "Build real-world software projects"
  ],
  githubUrl: "https://github.com/husssein491"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
