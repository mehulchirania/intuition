/**
 * Single source of truth for every fact on the site. All of it comes from the
 * inTuition catalog (assets/InTution_FINAL.pdf). Do not invent claims, numbers,
 * reviews, addresses, timings or fees: if something is not here, leave it out.
 */

export const site = {
  name: "inTuition",
  fullName: "inTuition by Shubham Shyam",
  tagline: "Where concepts click.",
  description:
    "Small-batch tuition in Mumbai for Classes 8 to 12: Maths, Science, Economics, Business Studies and English for CBSE, IGCSE, IBDP and AS/A Level, plus JEE, NEET and Foundation courses. Maximum 6 students per batch.",
  city: "Mumbai",
  phoneDisplay: "+91 87548 65172",
  phoneE164: "+918754865172",
  whatsappNumber: "918754865172",
  // Set once the domain is connected (env NEXT_PUBLIC_SITE_URL overrides).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://intuition-pied.vercel.app",
  maxBatchSize: 6,
  instagram: "https://www.instagram.com/intuition_mumbai/",
  instagramHandle: "@intuition_mumbai",
} as const;

/** Builds a wa.me link with a prefilled message. */
export function whatsappLink(message = "Hi Shubham sir, I'd like to know more about classes at inTuition.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phoneE164}`;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Faculty", href: "/faculty" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
] as const;

export const founder = {
  name: "Shubham Shyam",
  role: "Founder, inTuition",
  alsoKnownFor: "Poet and motivational speaker",
  linkedin: "https://www.linkedin.com/in/shubham-shyam-11b445118/",
  subject: "Maths",
  qualification: "B.Tech, Mechanical, VIT University",
  experienceYears: 9,
  photoCutout: "/images/brand/founder-cutout.png",
  photo: "/images/faculty/shubham-shyam.jpg",
  quote:
    "As a tutor and the one who runs inTuition, I am passionate about providing a space where children can explore the wonders of subjects with joy and enthusiasm. We understand that these subjects can sometimes feel intimidating, but we're here to show that learning them can be fun and inspiring. Our approach is rooted in creating a positive, interactive environment where curiosity is celebrated, and every student feels supported in their learning journey. Through engaging activities and personalized attention, we help students develop not only a strong understanding of subjects but also the confidence to embrace challenges with excitement. At inTuition, we don't just teach subjects; we nurture curious minds and foster a love for discovery that lasts a lifetime.",
  quoteShort:
    "We don't just teach subjects; we nurture curious minds and foster a love for discovery that lasts a lifetime.",
} as const;

export const classes = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"] as const;

export const subjects = [
  { name: "Mathematics", short: "Maths" },
  { name: "Physics", short: "Physics" },
  { name: "Chemistry", short: "Chemistry" },
  { name: "Biology", short: "Biology" },
  { name: "Economics", short: "Economics" },
  { name: "Business Studies", short: "BST" },
  { name: "English", short: "English" },
] as const;

/** Programs as listed on the catalog cover. Descriptions only restate catalog facts. */
export const programs = [
  {
    slug: "boards",
    title: "School Boards",
    kicker: "Class 8 to 12",
    boards: ["CBSE", "IGCSE", "IBDP", "AS / A Level"],
    summary:
      "Maths, Science, Economics, Business Studies and English, taught in batches of at most six so every doubt gets cleared.",
    subjects: ["Maths", "Physics", "Chemistry", "Biology", "Economics", "BST", "English"],
  },
  {
    slug: "jee",
    title: "JEE",
    kicker: "Fresh course",
    boards: ["JEE Mains"],
    summary:
      "Physics, Chemistry and Maths with an IIT Kharagpur physics faculty, an ex-Allen and ex-Akash chemistry faculty and a dedicated JEE Maths faculty.",
    subjects: ["Physics", "Chemistry", "Maths"],
  },
  {
    slug: "neet",
    title: "NEET",
    kicker: "Fresh course",
    boards: ["NEET"],
    summary:
      "Biology, Chemistry and Physics with regular MCQ practice to track progress and work on weak areas.",
    subjects: ["Biology", "Chemistry", "Physics"],
  },
  {
    slug: "foundation",
    title: "Foundation",
    kicker: "Build early",
    boards: ["Foundation"],
    summary:
      "Strong fundamentals before the competitive years, so concepts are understood rather than memorised.",
    subjects: ["Maths", "Science"],
  },
] as const;

/** "What sets us apart" — the five pillars from the catalog. */
export const pillars = [
  {
    title: "Limited class size",
    stat: "Max 6",
    body: "With a commitment to individualized instruction, we maintain a maximum of 6 students per batch. This ensures a focused and interactive learning environment, fostering optimal student engagement.",
    image: "/images/classroom/small-batch.jpg",
  },
  {
    title: "Bi-weekly assessments",
    stat: "Every 2 weeks",
    body: "We conduct bi-weekly tests to track progress and reinforce learning. These assessments offer a detailed evaluation of each student's understanding, improving academic performance and supporting continuous growth.",
    image: "/images/classroom/assessments.jpg",
  },
  {
    title: "Extended practice hours",
    stat: "Extra hours",
    body: "Going beyond the conventional classroom, we offer extra practice hours for students who seek additional reinforcement. This ensures mastery of concepts and promotes confidence in tackling academic challenges.",
    image: "/images/classroom/practice-hours.jpg",
  },
  {
    title: "Personalized attention",
    stat: "1 : 6",
    body: "Our dedicated team of educators provides personalized attention to every student. By recognizing unique learning styles and needs, we tailor our approach to maximize understanding and retention.",
    image: "/images/classroom/personal-attention.jpg",
  },
  {
    title: "Positive reinforcement",
    stat: "Growth mindset",
    body: "Our teaching philosophy is built on positive reinforcement. By recognizing achievements and nurturing a growth mindset, we instil confidence and resilience, and inspire a lifelong passion for learning.",
    image: "/images/classroom/positive.jpg",
  },
] as const;

export type Faculty = {
  slug: string;
  name: string;
  subject: string;
  qualification?: string;
  institution?: string;
  experience: string;
  highlights?: string[];
  photo: string;
  jeeNeet?: boolean;
};

export const faculty: Faculty[] = [
  {
    slug: "shubham-shyam",
    name: "Shubham Shyam",
    subject: "Maths",
    qualification: "B.Tech, Mechanical",
    institution: "VIT University",
    experience: "9 years",
    highlights: ["Founder of inTuition", "Poet and motivational speaker"],
    photo: "/images/faculty/shubham-shyam.jpg",
  },
  {
    slug: "rahul-yadav",
    name: "Rahul Yadav",
    subject: "Physics",
    qualification: "Bachelor of Engineering",
    institution: "Mumbai University",
    experience: "11 years",
    photo: "/images/faculty/rahul-yadav.jpg",
  },
  {
    slug: "vivek-aryan",
    name: "Vivek Aryan",
    subject: "Physics",
    qualification: "Integrated M.Sc",
    institution: "IIT Kharagpur",
    experience: "6 years",
    photo: "/images/faculty/vivek-aryan.jpg",
    jeeNeet: true,
  },
  {
    slug: "adnan-shaikh",
    name: "Adnan Shaikh",
    subject: "Chemistry",
    qualification: "B.E. in Electronics",
    institution: "Mumbai University",
    experience: "4 years",
    photo: "/images/faculty/adnan-shaikh.jpg",
  },
  {
    slug: "jimit-bal-nimbalkar",
    name: "Jimit Bal Nimbalkar",
    subject: "Biology",
    qualification: "M.Sc, Biotechnology",
    institution: "Mumbai University",
    experience: "8 years",
    highlights: ["SET and GATE qualified"],
    photo: "/images/faculty/jimit-bal-nimbalkar.jpg",
    jeeNeet: true,
  },
  {
    slug: "girja-shankar-manan",
    name: "Girja Shankar Manan",
    subject: "Chemistry",
    experience: "10 years",
    highlights: ["Ex-Allen", "Ex-Akash"],
    photo: "/images/faculty/girja-shankar-manan.jpg",
    jeeNeet: true,
  },
  {
    slug: "keshav-rampratap-sharma",
    name: "Keshav Rampratap Sharma",
    subject: "Maths",
    experience: "7 years",
    photo: "/images/faculty/keshav-rampratap-sharma.jpg",
  },
  {
    slug: "arvind-kumar",
    name: "Arvind Kumar",
    subject: "JEE Maths",
    qualification: "B.Tech",
    institution: "UPT University",
    experience: "8+ years",
    photo: "/images/faculty/arvind-kumar.jpg",
    jeeNeet: true,
  },
];

/** Combined teaching experience across the faculty listed above (9+11+6+4+8+10+7+8). */
export const combinedExperienceYears = 63;

export type Result = {
  name: string;
  score: string;
  exam: string;
  photo: string;
  quote: string;
  teacher?: string;
};

/** JEE / NEET student feedback (catalog note: students benefited from exclusive, private coaching from our teachers). */
export const competitiveResults: Result[] = [
  {
    name: "Arham Shah",
    score: "99.57",
    exam: "Percentile, JEE Mains",
    photo: "/images/students/arham-shah.jpg",
    teacher: "Vivek Aryan",
    quote:
      "Vivek sir made Physics easy to understand with clear concepts and strong guidance. His notes and doubt-solving approach helped me improve significantly.",
  },
  {
    name: "Atharv Bhagwat",
    score: "99.31",
    exam: "Percentile, JEE Mains",
    photo: "/images/students/atharv-bhagwat.jpg",
    teacher: "Vivek Aryan",
    quote:
      "Vivek sir helped me build strong conceptual clarity instead of rote learning. His simple explanations and honest guidance prepared me to stay confident and stress-free during exams.",
  },
  {
    name: "Aayush Dinesh Bendke",
    score: "98.70",
    exam: "Percentile, JEE Mains (Physics 99.2)",
    photo: "/images/students/aayush-bendke.jpg",
    teacher: "Vivek Aryan",
    quote:
      "Vivek sir is an excellent physics teacher with strong conceptual clarity. He gives personal attention and ensures every doubt is cleared.",
  },
  {
    name: "Nisarg Chavda",
    score: "98.7",
    exam: "Percentile, JEE Mains 2026",
    photo: "/images/students/nisarg-chavda.jpg",
    teacher: "Girja Shankar Manan",
    quote:
      "Manan sir helped me achieve strong results in Chemistry with clear and precise teaching. His notes and guidance made even advanced-level questions easy to understand.",
  },
  {
    name: "Om Shewale",
    score: "525",
    exam: "Marks, NEET 2024",
    photo: "/images/students/om-shewale.jpg",
    teacher: "Jimit Bal Nimbalkar",
    quote:
      "Jimit sir is a very good teacher. He doesn't just teach but becomes a very good friend and makes you understand a concept easily. He is open to any sort of doubt. I would love to learn more things from sir.",
  },
  {
    name: "Agastya Sathiyaraj",
    score: "NEET",
    exam: "NEET 2026 aspirant",
    photo: "/images/students/agastya-sathiyaraj.jpg",
    teacher: "Jimit Bal Nimbalkar",
    quote:
      "Jimit sir's teaching is structured and easy to follow with strong concept coverage. Regular MCQ practice helps me track progress and improve on weak areas.",
  },
];

/** "Our headliners for last session". */
export const headliners = [
  { name: "Stuti Sarkar", school: "NIS", result: "Grade A", detail: "Maths, AS Level", photo: "/images/toppers/stuti-sarkar.jpg" },
  { name: "Savya Sethi", school: "NIS", result: "Grade A", detail: "IGCSE 10", photo: "/images/toppers/savya-sethi.jpg" },
  { name: "Rishona Hegde", school: "NIS", result: "6 / 7", detail: "IBDP, AI", photo: "/images/toppers/rishona-hegde.jpg" },
  { name: "Shaurya Dey", school: "HFS", result: "49 / 50", detail: "Checkpoint", photo: "/images/toppers/shaurya-dey.jpg" },
] as const;

export type Testimonial = { name: string; relation: string; quote: string };

export const parentTestimonials: Testimonial[] = [
  {
    name: "Simran Mittal",
    relation: "Ayan Mittal's mom, IGCSE 08",
    quote:
      "inTuition has been a truly wonderful learning journey for my son. The tutors are warm, dedicated, and deeply invested in each child's growth, making learning both joyful and meaningful. Their personal attention and thoughtful guidance have helped my son grow from a good student into a confident achiever with consistent straight A's. As a parent, I feel complete peace of mind knowing his Maths and Science are in such capable hands.",
  },
  {
    name: "Leena Lotlikar",
    relation: "Aarav's mother",
    quote:
      "My 9th grader son has been tutoring with inTuition for the past 2 years, and I've found him rising in confidence over the period of time. The teachers are not just professional, but also equally concerned about the student's academic growth. Regular feedback and attention during the exams are worth mentioning.",
  },
  {
    name: "Neha Jain",
    relation: "Shreyansh's mom",
    quote:
      "We are very thankful to our Math tuition teacher for his hard work, patience, and dedication in teaching AA HL to our son. He explained concepts clearly and gave personal attention to his needs. His hand-holding approach and regular practice sessions helped our son understand difficult topics and gain confidence.",
  },
  {
    name: "Monica Shah",
    relation: "Dhairya Shah's mother",
    quote:
      "It's a pleasure being associated with Shubham. My son Dhairya has been learning Math from him for 4 years. He is very cooperative, friendly, adjusting and patient with him. He makes him revise thoroughly and helps him to be conceptually strong. Dhairya looks forward to classes with Shubham.",
  },
  {
    name: "Mariya Kapasi",
    relation: "Zehra Kapasi's mother, IGCSE",
    quote:
      "inTuition has helped my child gain confidence back in Math and she is very well versed with the subject now and doesn't feel like it's a burden. Shubham is a friendly teacher whom students can approach without hesitation. One good quality is he takes parents' concerns seriously and acts upon them.",
  },
  {
    name: "Priya Dey",
    relation: "Shaurya Dey's mother, IGCSE, HFS",
    quote:
      "It's been 2 years that Shaurya has been with inTuition, starting with maths classes and very recently adding Physics too. Shaurya has progressed rapidly under the able tutelage of Shubham sir and Vivek sir. Thank you for making his learning journey interesting!",
  },
];

export const studentTestimonials: Testimonial[] = [
  {
    name: "Sumesh Rao",
    relation: "IGCSE, Podar International School",
    quote:
      "Improved from a C to an A with consistent support and guidance. Simple explanations and patience made a huge difference in my progress. The focus on clearing every doubt helped build strong fundamentals.",
  },
  {
    name: "Jash Handa",
    relation: "IGCSE 08, NIS",
    quote:
      "inTuition made learning simple and stress-free with clear explanations and supportive teachers. I've gained confidence and seen a strong improvement in my grades. The classes are engaging and make studying feel enjoyable rather than overwhelming.",
  },
  {
    name: "Shreya Jain",
    relation: "CBSE, Podar International School",
    quote:
      "An excellent mentor who explains concepts in a way you never forget. Classes are highly interactive and enjoyable. Each session builds clarity and confidence in a very engaging manner.",
  },
  {
    name: "Shreyansh Jain",
    relation: "IBDP 12, JBCN Oshiwara",
    quote:
      "Fun, interactive classes with experienced and friendly teachers. Personalized attention helps me understand concepts faster and better. The learning environment is motivating and makes complex topics easier to grasp.",
  },
  {
    name: "Myra Rao",
    relation: "IGCSE 08, NIS",
    quote:
      "inTuition has boosted my confidence in studies. The teachers are supportive and provide helpful practice materials. Regular worksheets and guidance have helped me stay consistent and improve steadily.",
  },
  {
    name: "Yash Binoj",
    relation: "AS Level, NIS",
    quote:
      "Studying at inTuition has greatly improved my clarity in maths. Engaging classes and detailed doubt-solving have boosted my confidence. The teaching approach makes even difficult topics easy to understand.",
  },
  {
    name: "Krisha Saxena",
    relation: "IGCSE 08, NIS",
    quote:
      "A great place to learn with friendly teachers and an excellent teaching style. I've seen significant academic growth since joining. The supportive environment encourages continuous learning and improvement.",
  },
  {
    name: "Stuti",
    relation: "A Level, NIS",
    quote:
      "Learning maths here was stress-free and easy to grasp. Great mentorship and support during challenging academic years. The guidance helped me understand concepts deeply and apply them effectively.",
  },
];

/** Schools our students come from, as named in the catalog. */
export const schools = [
  "NIS",
  "HFS",
  "Podar International School",
  "JBCN Oshiwara",
] as const;

/** FAQ answers only restate catalog facts; anything unknown routes to WhatsApp. */
export const faqs = [
  {
    q: "How many students are in a batch?",
    a: "A maximum of 6. Small batches keep classes interactive and make sure every student gets personal attention.",
  },
  {
    q: "Which classes and boards do you teach?",
    a: "Classes 8 to 12 across CBSE, IGCSE, IBDP and AS/A Level, plus JEE, NEET and Foundation courses.",
  },
  {
    q: "Which subjects are covered?",
    a: "Maths, Physics, Chemistry, Biology, Economics, Business Studies and English.",
  },
  {
    q: "How do you track my child's progress?",
    a: "Through bi-weekly assessments that give a detailed picture of each student's understanding, along with regular feedback to parents.",
  },
  {
    q: "What if my child needs extra help?",
    a: "We offer extended practice hours beyond regular classes for students who want additional reinforcement.",
  },
  {
    q: "What are the fees and timings?",
    a: "These depend on the class, board and subjects. Message us on WhatsApp and we'll share the details for your child.",
  },
] as const;
