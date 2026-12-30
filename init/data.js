const clinicInfo = {
  name: "Sakthi Dental Clinic",
  address: "B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India",
  shortAddress: "SBM Layout, Anthivadi, Hosur",
  email: "info@sakthidentalclinic.in",
  phones: ["+91 9862890897", "+91 9363298118"],
  hours: "Sun – Sat: 9 AM – 7 PM",
  dailyConsultHours: "Daily, 9 AM – 9 PM",
};

const whyChoosePillars = [
  {
    icon: "bi-hospital",
    tone: "",
    title: "All-in-One Care",
    description:
      "From general dentistry to specialized treatments, everything under one roof.",
  },
  {
    icon: "bi-award",
    tone: "blue",
    title: "Experienced Doctors",
    description:
      "Our dentists are professionally trained and committed to personalized patient care.",
  },
  {
    icon: "bi-heart-pulse",
    tone: "rose",
    title: "Patient-Centric Approach",
    description:
      "We prioritize comfort, safety, and transparency in every treatment we offer.",
  },
  {
    icon: "bi-shield-check",
    tone: "",
    title: "Technology-Driven Services",
    description: "Modern tools and equipment ensure precision and safety.",
  },
];

const homeCoreServices = [
  {
    id: "tooth-extraction",
    icon: "bi-bandaid",
    tone: "rose",
    image: "teeth-extraction.png",
    kicker: "Gentle Surgical Care",
    title: "Tooth Extraction",
    summary:
      "Safe and painless removal of impacted or decayed teeth using gentle clinical techniques and reassuring recovery guidance.",
  },
  {
    id: "artificial-complete-denture",
    icon: "bi-emoji-smile",
    tone: "blue",
    image: "artificial-complete-denture.png",
    kicker: "Restorative Dentistry",
    title: "Artificial Complete Denture",
    summary:
      "Custom-fitted full mouth replacements crafted from durable materials to restore chewing comfort and natural confidence.",
  },
  {
    id: "tooth-filling",
    icon: "bi-check2-square",
    tone: "",
    image: "tooth-filling.jpg",
    kicker: "General Dentistry",
    title: "Tooth Filling",
    summary:
      "Composite tooth-colored fillings to seal cavities, protect against decay, and preserve your natural tooth structure.",
  },
  {
    id: "teeth-cleaning-scaling",
    icon: "bi-droplet",
    tone: "blue",
    image: "teeth-cleaning.png",
    kicker: "Preventive & Gum Care",
    title: "Teeth Cleaning & Scaling",
    summary:
      "Non-surgical plaque and tartar removal supported by modern LASER gum care to protect enamel and strengthen gums.",
  },
  {
    id: "teeth-whitening",
    icon: "bi-stars",
    tone: "rose",
    image: "bleaching.png",
    kicker: "Cosmetic Dentistry",
    title: "Teeth Whitening",
    summary:
      "Safe, professional bleaching treatments that gently lift surface and deep stains for a naturally brighter smile.",
  },
  {
    id: "orthodontic-braces",
    icon: "bi-sliders",
    tone: "",
    image: "orthodonic-treatment.png",
    kicker: "Alignment & Bite Care",
    title: "Orthodontic Treatment",
    summary:
      "Customized metal, ceramic, lingual braces, and transparent clear aligners to gently guide teeth into healthy alignment.",
  },
];

const testimonials = [
  {
    quote:
      "“The doctors are extremely kind and attentive. My braces treatment is progressing really well. 5/5.”",
    author: "Manisha M.",
    role: "Orthodontic Patient",
  },
  {
    quote:
      "“I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble and professional. I’ve recommended Sakthi Dental Clinic to my entire family.”",
    author: "Mr. Arun Kumar",
    role: "Cleaning & Whitening Care",
  },
  {
    quote:
      "“Their attention to detail is outstanding. My daughter needed braces and the entire process from consultation to regular follow ups has been so smooth. Really grateful for their care.”",
    author: "Mrs. Revathi S.",
    role: "Parent · Pediatric Orthodontics",
  },
];

const facilities = [
  {
    icon: "bi-geo-alt",
    title: "Convenient Central Location",
    description: "Located in SBM Layout, Anthivadi, Hosur for easy neighborhood access.",
  },
  {
    icon: "bi-p-circle",
    title: "Hassle-Free Parking",
    description: "Dedicated patient parking space right outside the clinic entrance.",
  },
  {
    icon: "bi-clock",
    title: "Doctors Available Daily",
    description:
      "Daily specialist consultations from 9 AM – 9 PM across all seven days.",
  },
  {
    icon: "bi-car-front",
    title: "Pickup & Drop-off Support",
    description:
      "Assisted local transportation support for elderly or mobility-needs patients.",
  },
  {
    icon: "bi-person-wheelchair",
    title: "Wheelchair Access",
    description: "Step-free access and spacious treatment rooms for effortless mobility.",
  },
];

const doctors = [
  { number: "01", initials: "DA", name: "Dr. Anupriya", role: "Founder" },
  { number: "02", initials: "AI", name: "Dr. Ananya Iyer", role: "Prosthodontist" },
  { number: "03", initials: "MS", name: "Dr. Meera Subramanian", role: "Endodontist" },
  { number: "04", initials: "AK", name: "Dr. Arvind Kumar", role: "Dental Surgeon" },
  { number: "05", initials: "SN", name: "Dr. Sneha N", role: "Orthodontist" },
  {
    number: "06",
    initials: "SR",
    name: "Dr. Srinivas Rohit Ramanujam",
    role: "Implantologist",
  },
  { number: "07", initials: "DB", name: "Dr. Balu", role: "Laser Surgeon" },
  { number: "08", initials: "VR", name: "Dr. Vikram Raj Kishore", role: "Aligners Partner" },
  {
    number: "09",
    initials: "AJ",
    name: "Dr. Ajay Jumar",
    role: "Oral & Maxillofacial Surgeon",
  },
];

const treatments = [
  {
    number: "01",
    id: "teeth-cleaning-scaling",
    category: "General Dentistry",
    title: "Teeth Cleaning & Scaling",
    icon: "bi-droplet",
    tone: "blue",
    summary:
      "At Sakthi Dental Clinic, we offer advanced, non-surgical gum care using modern LASER technology for precise and effective treatment. Whether you’re dealing with early signs of gum disease or a more advanced condition, our skilled professionals ensure thorough cleaning to restore gum health.",
    extraDescription:
      "Scaling is advised for moderate cases to remove plaque and tartar buildup, while more severe periodontal issues may require deep cleaning procedures like root planing, supported by LASER treatment. This approach not only treats existing problems but also serves as a crucial preparatory step before any surgical intervention.",
  },
  {
    number: "02",
    id: "tooth-filling",
    category: "General Dentistry",
    title: "Tooth Filling",
    icon: "bi-check2-square",
    tone: "",
    summary:
      "At Sakthi Dental Clinic, we specialize in restoring smiles through expert tooth filling services. Whether tooth damage is caused by cavities, trauma, or wear from habits like teeth grinding or nail-biting, our team uses high-quality materials and the latest techniques to repair and protect your teeth.",
    extraDescription:
      "We focus on sealing gaps effectively to prevent future decay and ensure long-term oral health. Our goal is to preserve your natural tooth structure while enhancing both function and appearance, giving you a healthier, more confident smile.",
  },
  {
    number: "03",
    id: "tooth-extraction",
    category: "General Dentistry",
    title: "Tooth Extraction",
    icon: "bi-bandaid",
    tone: "rose",
    summary:
      "When a tooth is beyond repair, Sakthi Dental Clinic ensures that the extraction process is handled with the utmost care and comfort. Our experienced dental team evaluates every option before recommending removal, but when necessary, we perform extractions using gentle techniques to minimize discomfort.",
    extraDescription:
      "We prioritize creating a stress-free environment, explaining each step to our patients. Your health and comfort are always our focus, and we aim to make tooth extraction as smooth and painless as possible, supporting you through every stage of recovery.",
  },
  {
    number: "04",
    id: "artificial-complete-denture",
    category: "Restorative Dentistry",
    title: "Artificial Complete Denture",
    icon: "bi-emoji-smile",
    tone: "blue",
    summary:
      "At Sakthi Dental Clinic, we craft high-quality complete dentures to restore both function and aesthetics for patients with missing teeth. Our dentures are designed with precision using durable materials, providing a natural look and a comfortable fit.",
    extraDescription:
      "Whether you’re replacing several teeth or a full arch, our customized solutions help you regain confidence and improve daily functionality. We focus on delivering practical, long-lasting dentures that enhance your smile and overall oral health.",
  },
  {
    number: "05",
    id: "dental-implants",
    category: "Restorative Dentistry",
    title: "Dental Implants",
    icon: "bi-shield-plus",
    tone: "",
    summary:
      "Dental implants at Sakthi Dental Clinic offer a modern and reliable solution for replacing missing teeth. Using biocompatible materials like titanium, we securely place artificial roots into the jawbone, creating a stable foundation for prosthetic teeth.",
    extraDescription:
      "Our advanced implant procedures restore both the appearance and strength of your smile, ensuring a natural feel and long-lasting results. Trust our experienced team to help you regain optimal oral function and confidence with cutting-edge implant technology.",
  },
  {
    number: "06",
    id: "laser-dentistry",
    category: "Specialized Treatments",
    title: "Laser Dentistry",
    icon: "bi-lightning-charge",
    tone: "rose",
    summary:
      "At Sakthi Dental Clinic, we utilize advanced laser technology to perform precise, minimally invasive dental treatments. From soft tissue surgeries to gum care, laser procedures offer faster healing, reduced discomfort, and enhanced accuracy.",
    extraDescription:
      "Whether you’re undergoing gum reshaping or other corrective treatments, our state-of-the-art laser equipment ensures efficient, safe, and comfortable care tailored to your needs.",
  },
  {
    number: "07",
    id: "root-canal-therapy",
    category: "Restorative Dentistry",
    title: "Root Canal Therapy",
    icon: "bi-heart-pulse",
    tone: "blue",
    summary:
      "When tooth infections reach deep into the pulp, root canal treatment becomes essential. At Sakthi Dental Clinic, we carefully remove infected tissue, clean the area thoroughly, and seal the tooth to prevent future issues.",
    extraDescription:
      "Our focus is on relieving pain, eliminating infection, and preserving your natural tooth structure for long-term dental health.",
  },
  {
    number: "08",
    id: "wisdom-tooth-extraction",
    category: "Specialized Treatments",
    title: "Wisdom Tooth Extraction",
    icon: "bi-clipboard2-pulse",
    tone: "rose",
    summary:
      "If impacted or problematic, wisdom teeth can cause discomfort and oral health risks. At Sakthi Dental Clinic, we specialize in gentle and effective wisdom tooth removal, using modern techniques and anesthesia options to ensure a smooth, pain-free experience.",
    extraDescription:
      "We also provide comprehensive post-operative care to support quick recovery and lasting comfort.",
  },
  {
    number: "09",
    id: "fixed-partial-denture",
    category: "Restorative Dentistry",
    title: "Fixed Partial Denture (Bridge)",
    icon: "bi-layers",
    tone: "",
    summary:
      "Our expertly crafted fixed partial dentures offer a secure solution for replacing missing teeth by anchoring prosthetic teeth to adjacent natural teeth or implants.",
    extraDescription:
      "At Sakthi Dental Clinic, we focus on custom-made dental bridges that restore your smile’s appearance while improving chewing function and maintaining oral stability.",
  },
  {
    number: "10",
    id: "teeth-whitening",
    category: "Cosmetic Dentistry",
    title: "Teeth Whitening (Bleaching)",
    icon: "bi-stars",
    tone: "rose",
    summary:
      "Brighten your smile with professional teeth whitening services at Sakthi Dental Clinic. We treat both external and internal stains, using safe bleaching agents to lighten your teeth by several shades.",
    extraDescription:
      "Whether addressing discoloration from food, beverages, or age, our whitening treatments restore your smile’s natural radiance and boost your confidence.",
  },
  {
    number: "11",
    id: "veneers",
    category: "Cosmetic Dentistry",
    title: "Veneers",
    icon: "bi-gem",
    tone: "blue",
    summary:
      "Transform your smile with dental veneers, thin, custom-made shells designed to cover imperfections such as chips, gaps, or discoloration.",
    extraDescription:
      "At Sakthi Dental Clinic, we offer high-quality veneers that enhance your teeth’s appearance, giving you a flawless and natural-looking smile.",
  },
  {
    number: "12",
    id: "pediatric-dentistry",
    category: "Specialized Treatments",
    title: "Pediatric Dentistry",
    icon: "bi-emoji-laughing",
    tone: "rose",
    summary:
      "At Sakthi Dental Clinic, we provide gentle and comprehensive dental care for children. Our friendly team creates a welcoming environment, ensuring young patients feel safe and comfortable during their visits.",
    extraDescription:
      "From routine check-ups to preventive treatments, we focus on building healthy dental habits for a lifetime of bright smiles.",
  },
  {
    number: "13",
    id: "flap-surgery",
    category: "Specialized Treatments",
    title: "Flap Surgery",
    icon: "bi-activity",
    tone: "blue",
    summary:
      "For advanced gum disease, flap surgery may be necessary. Our skilled team at Sakthi Dental Clinic performs this procedure by lifting the gum tissue to remove deep-seated plaque and bacteria, then repositioning it for optimal healing.",
    extraDescription:
      "This treatment helps prevent further periodontal issues and supports gum health.",
  },
  {
    number: "14",
    id: "orthodontic-braces",
    category: "Orthodontics",
    title: "Orthodontic Braces",
    icon: "bi-sliders",
    tone: "",
    summary:
      "Correct misaligned teeth with customized orthodontic treatments at Sakthi Dental Clinic. We offer a variety of braces, metal, ceramic, or lingual, to suit your preferences.",
    extraDescription:
      "Our goal is to achieve improved alignment, better bite function, and a confident, harmonious smile.",
  },
  {
    number: "15",
    id: "clear-aligners",
    category: "Orthodontics",
    title: "Clear Aligners",
    icon: "bi-brightness-high",
    tone: "blue",
    summary:
      "For a discreet alternative to traditional braces, Sakthi Dental Clinic offers clear aligners. These transparent, removable trays gradually shift your teeth into perfect alignment, providing comfort and flexibility throughout your orthodontic journey.",
    extraDescription: "",
  },
];

const faqs = [
  {
    number: "01",
    question: "Can medication completely relieve tooth pain?",
    answer:
      "Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying and treating the root cause of the pain through professional dental care.",
  },
  {
    number: "02",
    question:
      "Does teeth scaling cause enamel damage, sensitivity, or gaps between teeth?",
    answer:
      "No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn’t damage enamel or create gaps. Some temporary sensitivity may occur, but it usually subsides as gums heal and reattach to the teeth.",
  },
  {
    number: "03",
    question: "Can fluorosis stains be removed through scaling?",
    answer:
      "Scaling can remove surface (extrinsic) stains but not fluorosis, which is an internal (intrinsic) stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement.",
  },
  {
    number: "04",
    question: "Can painful teeth be treated with fillings?",
    answer:
      "Not always. If the cavity has reached the pulp, the innermost layer of the tooth, simple filling won’t help. In such cases, root canal treatment or tooth extraction might be necessary. Fillings are effective only when the damage is limited to the outer layers (enamel and dentin).",
  },
  {
    number: "05",
    question:
      "Is placing a cap or crown necessary after root canal treatment (RCT)?",
    answer:
      "Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability, especially during chewing.",
  },
  {
    number: "06",
    question: "Can milk teeth need root canal treatment (RCT)?",
    answer:
      "Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss.",
  },
  {
    number: "07",
    question: "How can I maintain good oral hygiene?",
    answer:
      "Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups with your dentist to maintain healthy teeth and gums.",
  },
  {
    number: "08",
    question: "What is the best age to get braces?",
    answer:
      "Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, some cases may benefit from earlier intervention depending on the condition.",
  },
  {
    number: "09",
    question: "Do all wisdom teeth need to be removed?",
    answer:
      "No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth.",
  },
  {
    number: "10",
    question: "Is it important to replace missing teeth after extraction?",
    answer:
      "Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function.",
  },
  {
    number: "11",
    question: "What are the benefits of dental implants?",
    answer:
      "Dental implants restore both the appearance and functionality of missing teeth. They provide a stable, natural-looking solution that can improve confidence and overall quality of life.",
  },
  {
    number: "12",
    question: "Which type of toothbrush and toothpaste should I use?",
    answer:
      "Use a soft or medium-bristled toothbrush with a small head for better reach. Choose a non-abrasive fluoride toothpaste and replace your toothbrush every three months for optimal hygiene.",
  },
  {
    number: "13",
    question: "What causes tooth sensitivity?",
    answer:
      "Tooth sensitivity can result from enamel wear (due to attrition or abrasion), tooth decay, exposed tooth roots, or hairline cracks in the teeth.",
  },
  {
    number: "14",
    question: "How often should I see a dentist?",
    answer:
      "Visiting your dentist every six months is recommended for routine check-ups, professional cleaning, and preventive care to maintain good oral health.",
  },
];

module.exports = {
  clinicInfo,
  whyChoosePillars,
  homeCoreServices,
  testimonials,
  facilities,
  doctors,
  treatments,
  faqs,
};
