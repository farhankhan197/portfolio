type CaseStudy = {
  demo: boolean;
  problem: string;
  role: string;
  decisions: string;
  outcome: string;
};

export const projectStudies: Partial<Record<string, CaseStudy>> = {
  Ghost: {
    demo: false,
    problem: "An AI agent can write a line that a developer later edits or deletes. How can maintainers check the code that actually reaches a pull request?",
    role: "I consolidated the attribution checks in Ghost’s command-line tool and wrote tests for the CI workflow.",
    decisions: "Agent hooks record edits as they happen. Git notes attach that record to commits. In CI, ghost verify-pr checks the final diff against the base branch’s policy.",
    outcome: "Contributors can preview attribution before committing. Maintainers can enforce the policy on surviving changes without counting discarded edits.",
  },
  Alexandria: {
    demo: true,
    problem: "A student revising one topic needs to find related questions across years of engineering exams, even when each paper uses different wording.",
    role: "I worked on the question bank that powers Alexandria’s search and mock exams.",
    decisions: "Semantic search retrieves questions by meaning. Alexandria pairs Python, LlamaIndex and Postgres with a Next.js interface for exploring topics.",
    outcome: "Students can search more than 19,000 questions across 150+ papers and generate mock exams for practice.",
  },
  "Retail Radar": {
    demo: true,
    problem: "When stores keep separate stock records, an owner has to check multiple locations to find out which shop needs a restock.",
    role: "I worked on a retail dashboard that connects shop owners to live inventory data.",
    decisions: "A Next.js dashboard calls a Node.js and Express REST API. JSON Web Tokens authenticate requests so owners can manage multiple shops from one account.",
    outcome: "Owners can check inventory by shop, see low-stock alerts and track stock transfers from the same dashboard.",
  },
  "Vizack Enterprises": {
    demo: false,
    problem: "The client needed a site that customers could find in search and staff could keep up to date.",
    role: "As the full-stack developer, I built the site and refined it with feedback from Vizack’s stakeholders.",
    decisions: "I used Next.js and React for responsive pages, paired them with a custom CMS for content updates and implemented technical SEO.",
    outcome: "Vizack launched a production site with an editing workflow for staff and improved search indexing.",
  },
};
