interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const joseph: CohortMember = {
  name: "Joseph Munyao Kiio",
  location: "Garissa, Kenya",
  goals: [
    "Build full-stack web applications",
    "Master TypeScript and databases",
    "Ship practical software tools",
  ],
  githubUrl: "https://github.com/josephmunyao-cell",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(joseph));