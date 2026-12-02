
import type { Offer, ApplicantTab } from "./types";

// ==========================================
// DONNÉES DE LA PREMIÈRE MAQUETTE : OFFRES
// ==========================================

export const offers: Offer[] = [
  {
    id: 1,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 2,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 3,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 4,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 5,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
];

// ==========================================
// DONNÉES DE LA DEUXIÈME MAQUETTE
// ==========================================

// Description des postulants
const applicantDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.";

// Liste des postulants
const applicants = [
  {
    id: 1,
    name: "DASILVA Elene",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 2,
    name: "DOMINGO Fulgence",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 45,
    description: applicantDescription,
  },
  {
    id: 3,
    name: "AZIFAN Rose",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 15,
    description: applicantDescription,
  },
  {
    id: 4,
    name: "TAKO Bernice",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 5,
    name: "HESSANON Jim",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 6,
    name: "DASILVA Elene",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
];

// Description des tâches
const taskDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...";

// Onglets des spécialités et leurs données
export const applicantTabs: ApplicantTab[] = [
  {
    id: "backend",
    label: "Back-End Developer",
    task: {
      title: "Back-end Developer",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
  {
    id: "devops",
    label: "Maintenance DevOps",
    task: {
      title: "Maintenance DevOps",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
  {
    id: "frontend",
    label: "Front-End Developer",
    task: {
      title: "Front-End Developer",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
];
