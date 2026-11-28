// ================= PIO 102 (HUMAN PHYSIOLOGY) QUESTIONS =================
let pio102Questions = [
  // ========== HOMEOSTASIS & CONTROL SYSTEMS ==========
  {
    q: "Which of the following best describes homeostasis?",
    options: [
      "The maintenance of a constant external environment",
      "The complete cessation of all metabolic activities",
      "The rapid adaptation to extreme environmental conditions",
      "The maintenance of a stable internal environment despite external changes"
    ],
    correct: 3,
    explanation: "Homeostasis is the maintenance of a stable internal environment (temperature, pH, glucose levels, etc.) despite changes in the external environment. This is essential for proper cell function."
  },
  {
    q: "The normal range for blood glucose in a healthy adult is approximately:",
    options: [
      "70-110 mg/dL",
      "200-250 mg/dL",
      "120-180 mg/dL",
      "40-70 mg/dL"
    ],
    correct: 0,
    explanation: "Normal fasting blood glucose ranges from 70-110 mg/dL (or 3.9-6.1 mmol/L). Levels below 70 indicate hypoglycemia, while levels above 110 may indicate hyperglycemia or diabetes."
  },
  {
    q: "Which component of a homeostatic control system detects changes in the environment?",
    options: [
      "Receptor/Sensor",
      "Effector",
      "Control center",
      "Response mechanism"
    ],
    correct: 0,
    explanation: "The receptor (or sensor) detects changes in the internal or external environment and sends information to the control center. For example, temperature receptors in the skin detect heat changes."
  },
  {
    q: "Negative feedback mechanisms are more common than positive feedback in the body because:",
    options: [
      "They only work in the nervous system",
      "They require less energy to operate",
      "They counteract changes and restore stability",
      "They amplify changes to speed up processes"
    ],
    correct: 2,
    explanation: "Negative feedback counteracts changes and restores the set point, maintaining stability. Most physiological processes (temperature, blood pressure, glucose) use negative feedback to maintain homeostasis."
  },
  {
    q: "Which of the following is an example of positive feedback?",
    options: [
      "Regulation of body temperature",
      "Childbirth contractions during labor",
      "Control of blood pressure",
      "Maintenance of blood glucose levels"
    ],
    correct: 1,
    explanation: "Childbirth is a positive feedback loop: uterine contractions stimulate oxytocin release, which causes stronger contractions, leading to more oxytocin until the baby is delivered."
  },
  {
    q: "The control center for body temperature regulation is located in the:",
    options: [
      "Cerebral cortex",
      "Medulla oblongata",
      "Spinal cord",
      "Hypothalamus"
    ],
    correct: 3,
    explanation: "The hypothalamus contains the body's thermostat and regulates temperature by controlling sweating, shivering, blood vessel dilation/constriction, and metabolic rate."
  },
  {
    q: "When body temperature rises above normal, which effector response occurs?",
    options: [
      "Increased metabolic rate",
      "Piloerection (goosebumps)",
      "Shivering and vasoconstriction",
      "Sweating and vasodilation"
    ],
    correct: 3,
    explanation: "When temperature rises, the body responds with sweating (evaporative cooling) and vasodilation (increased blood flow to skin for heat loss) to restore normal temperature."
  },
  {
    q: "The normal pH range of human blood is approximately:",
    options: [
      "6.35-6.45",
      "7.35-7.45",
      "7.00-7.25",
      "7.80-8.00"
    ],
    correct: 1,
    explanation: "Normal blood pH is tightly regulated between 7.35-7.45 (slightly alkaline). Even small deviations can impair enzyme function and protein structure."
  },

  // ========== CELLULAR LEVEL & TISSUES ==========
  {
    q: "Which of the following represents the correct hierarchical organization from simplest to most complex?",
    options: [
      "Organism → Organ System → Organ → Tissue → Cell",
      "Atom → Molecule → Cell → Tissue → Organ",
      "Organ → Tissue → Cell → Molecule → Atom",
      "Cell → Tissue → Organ → Organ System → Organism"
    ],
    correct: 3,
    explanation: "The correct hierarchy is: Chemical level → Cellular level → Tissue level → Organ level → System level → Organismal level. Cells form tissues, tissues form organs, organs form systems."
  },
  {
    q: "A tissue is best defined as:",
    options: [
      "A single cell performing all life functions",
      "A group of similar cells working together to perform a specific function",
      "The smallest unit of life",
      "An organ composed of different cell types"
    ],
    correct: 1,
    explanation: "A tissue is a group of similar cells and their extracellular matrix that work together to perform a specific function. Examples include muscle tissue, nervous tissue, and epithelial tissue."
  },
  {
    q: "Which tissue type covers body surfaces and lines hollow organs?",
    options: [
      "Epithelial tissue",
      "Nervous tissue",
      "Connective tissue",
      "Muscle tissue"
    ],
    correct: 0,
    explanation: "Epithelial tissue covers body surfaces (skin), lines hollow organs (digestive tract, blood vessels), and forms glands. It serves protective, secretory, absorptive, and sensory functions."
  },
  {
    q: "Which tissue type is characterized by cells separated by abundant extracellular matrix?",
    options: [
      "Connective tissue",
      "Epithelial tissue",
      "Nervous tissue",
      "Muscle tissue"
    ],
    correct: 0,
    explanation: "Connective tissue is characterized by cells scattered within an abundant extracellular matrix. Examples include bone, cartilage, blood, and adipose tissue."
  },
  {
    q: "Muscle tissue that is striated, multinucleated, and under voluntary control is:",
    options: [
      "Smooth muscle",
      "Visceral muscle",
      "Skeletal muscle",
      "Cardiac muscle"
    ],
    correct: 2,
    explanation: "Skeletal muscle is striated (striped appearance), has multiple nuclei per cell, and is under voluntary control. It attaches to bones and enables body movement."
  },
  {
    q: "Which tissue type transmits electrical impulses throughout the body?",
    options: [
      "Connective tissue",
      "Muscle tissue",
      "Epithelial tissue",
      "Nervous tissue"
    ],
    correct: 3,
    explanation: "Nervous tissue consists of neurons (which transmit electrical impulses) and supporting glial cells. It forms the brain, spinal cord, and peripheral nerves."
  },
  {
    q: "Which of the following is NOT a primary tissue type?",
    options: [
      "Epithelial",
      "Connective",
      "Muscle",
      "Vascular"
    ],
    correct: 3,
    explanation: "The four primary tissue types are: epithelial, connective, muscle, and nervous. Vascular is not a primary tissue type, though blood is a type of connective tissue."
  },

  // ========== SKELETAL SYSTEM ==========
  {
    q: "The adult human skeleton typically contains how many bones?",
    options: [
      "106",
      "156",
      "206",
      "256"
    ],
    correct: 2,
    explanation: "The adult human skeleton contains 206 bones. At birth, there are approximately 270 bones, but many fuse together during growth."
  },
  {
    q: "Which of the following is NOT a primary function of the skeletal system?",
    options: [
      "Production of blood cells",
      "Digestion of nutrients",
      "Protection of internal organs",
      "Support and framework"
    ],
    correct: 1,
    explanation: "The five primary functions of the skeletal system are: support, protection, movement (with muscles), blood cell production (in bone marrow), and mineral storage. Digestion is not a skeletal function."
  },
  {
    q: "The skull and vertebral column are part of the:",
    options: [
      "Appendicular skeleton",
      "Visceral skeleton",
      "Dermal skeleton",
      "Axial skeleton"
    ],
    correct: 3,
    explanation: "The axial skeleton includes the skull, vertebral column (spine), ribs, and sternum. It forms the central axis of the body. The appendicular skeleton includes limbs and girdles."
  },
  {
    q: "Which structure connects bone to bone and provides joint stability?",
    options: [
      "Tendon",
      "Fascia",
      "Ligament",
      "Cartilage"
    ],
    correct: 2,
    explanation: "Ligaments connect bone to bone and stabilize joints. Tendons connect muscle to bone. Cartilage covers bone ends to reduce friction."
  },
  {
    q: "Cartilage is found in all of the following locations EXCEPT:",
    options: [
      "Long bone shafts (diaphysis)",
      "Nose",
      "Rib cage (costal cartilage)",
      "External ear"
    ],
    correct: 0,
    explanation: "Cartilage is found in the nose, ears, rib cage (costal cartilage), and joint surfaces. However, the shafts (diaphysis) of long bones are composed of compact bone, not cartilage."
  },
  {
    q: "A ball-and-socket joint allows movement in how many planes?",
    options: [
      "One plane only",
      "Multiple planes (all directions)",
      "No movement",
      "Two planes"
    ],
    correct: 1,
    explanation: "Ball-and-socket joints (shoulder and hip) allow the greatest range of motion—movement in all planes including flexion, extension, abduction, adduction, rotation, and circumduction."
  },
  {
    q: "Which of the following is an example of a hinge joint?",
    options: [
      "Hip joint",
      "Shoulder joint",
      "Elbow joint",
      "Wrist joint"
    ],
    correct: 2,
    explanation: "The elbow is a hinge joint that allows movement in only one plane (flexion and extension), like a door hinge. Shoulder and hip are ball-and-socket joints; wrist is a condyloid joint."
  },

  {
    q: "Define human physiology and explain the hierarchical levels of organization in the human body from simplest to most complex, giving specific examples for each level.",
    options: [
      "Physiology is the study of anatomy; levels are: Tissue → Organ → System → Organism",
      "Physiology is the study of how the human body functions; levels are: Chemical → Cellular → Tissue → Organ → System → Organism",
      "Physiology is the study of body structures; levels are: Atom → Molecule → Cell → Tissue → Organ → System → Organism",
      "Physiology is the study of diseases; levels are: Cell → Organ → System → Organism only"
    ],
    correct: 1,
    explanation: "Human physiology is the study of how the human body functions to sustain life. The levels are: 1) Chemical level (atoms, molecules), 2) Cellular level (basic unit of life - e.g., muscle cell, blood cell), 3) Tissue level (groups of similar cells - epithelial, muscle, nervous, connective), 4) Organ level (structures made of different tissues working together - heart, brain, kidney), 5) System level (organs working together - cardiovascular, nervous), 6) Organismal level (complete human being)."
  },
  {
    q: "Compare and contrast the chemical level and cellular level of organization. Why is the cell considered the basic unit of life?",
    options: [
      "Chemical level includes atoms, molecules (O₂, glucose, proteins); cells carry out basic life processes like metabolism and reproduction independently",
      "Cellular level is simpler than chemical level; cells don't perform metabolism",
      "Chemical level involves atoms only; cells are not important for life functions",
      "Both levels are identical; cells are just collections of chemicals with no special functions"
    ],
    correct: 0,
    explanation: "The chemical level includes atoms (C, O, H, N) and molecules (oxygen, carbon dioxide, glucose, proteins). The cellular level is the basic unit of life because cells can carry out ALL basic life processes independently: metabolism (energy production), reproduction, growth, response to stimuli, and homeostasis. Examples include nerve cells, muscle cells, and blood cells."
  },
  {
    q: "Explain the four primary tissue types with their specific functions, locations in the body, and distinguishing characteristics.",
    options: [
      "Epithelial (covers surfaces, lines organs), Connective (abundant matrix, binds tissues), Muscle (contracts for movement), Nervous (transmits impulses) - each has unique cell structure and function",
      "Epithelial (covering), Connective (support/binding), Muscle (movement), Nervous (control) - all have same structure and function",
      "Tissues are just groups of cells with no specific functions or locations",
      "Only two tissue types exist: muscle and nervous tissues"
    ],
    correct: 0,
    explanation: "1) EPITHELIAL: Covers body surfaces (skin), lines hollow organs (digestive tract), forms glands. Densely packed cells with little matrix. 2) CONNECTIVE: Most abundant matrix (bone, blood, cartilage, fat). Binds, supports, protects. 3) MUSCLE: Contracts for movement. Three types: skeletal (striated, voluntary), cardiac (heart, involuntary), smooth (internal organs, involuntary). 4) NERVOUS: Neurons transmit electrical impulses; glial cells support. Forms brain, spinal cord, nerves."
  },

  // ========== HOMEOSTASIS & CONTROL SYSTEMS ==========
  {
    q: "Define homeostasis and explain its importance. List five normal physiological variables with their normal ranges, and explain what happens when these variables deviate from normal.",
    options: [
      "Homeostasis means complete cessation of metabolic activities; no variables are regulated",
      "Homeostasis is rapid adaptation to extreme conditions; variables include only body temperature",
      "Homeostasis is maintenance of stable internal environment despite external changes; variables: Body temp (~37°C), Blood glucose (70-110 mg/dL), Blood pH (7.35-7.45), Blood pressure (~120/80 mmHg), Oxygen level (stable); deviation causes cell dysfunction",
      "Homeostasis only regulates external environment; internal changes are ignored"
    ],
    correct: 2,
    explanation: "Homeostasis is the ability to maintain a stable internal environment despite changes in external environment. It's crucial because cells can only function properly within narrow limits. Key variables: Body temperature (~37°C), Blood glucose (70-110 mg/dL), Blood pH (7.35-7.45), Blood pressure (~120/80 mmHg), Oxygen level. Deviations cause: hypoglycemia/hyperglycemia (energy crisis), acidosis/alkalosis (enzyme failure), hypertension/hypotension (organ damage), hypothermia/hyperthermia (protein denaturation)."
  },
  {
    q: "Describe the three main components of a homeostatic control system with a detailed example of negative feedback mechanism in temperature regulation.",
    options: [
      "No components exist; homeostasis happens automatically without control",
      "Components are: Sensor, Muscle, Gland; example is blood clotting",
      "Only one component exists: the brain; example is childbirth",
      "Components: Receptor (detects change), Control Center (processes information and decides response), Effector (carries out response); Example: Temperature rise → skin receptors detect → hypothalamus (control center) → sweat glands and blood vessels (effectors) produce sweating and vasodilation to cool body"
    ],
    correct: 3,
    explanation: "Every homeostatic control system has three components: 1) RECEPTOR/SENSOR (detects changes - e.g., temperature receptors in skin), 2) CONTROL CENTER (receives information, compares to set point, decides response - e.g., hypothalamus/brain), 3) EFFECTOR (carries out response - e.g., sweat glands, muscles). NEGATIVE FEEDBACK EXAMPLE: When body temperature rises above 37°C: Receptors detect heat → Control center (hypothalamus) activates → Effectors respond: sweat glands produce sweat (evaporative cooling) AND blood vessels dilate (vasodilation, increasing blood flow to skin for heat loss) → Temperature returns to normal → System shuts off."
  },
  {
    q: "Differentiate between negative feedback and positive feedback mechanisms. Provide two detailed examples of each and explain why negative feedback is more common in the body.",
    options: [
      "Both are identical; no difference exists between them",
      "Negative feedback reverses changes to restore normal (temperature regulation, blood glucose); Positive feedback amplifies changes until completion (childbirth, blood clotting); Negative feedback is more common because it maintains stability, while positive feedback would cause dangerous escalation if not self-limiting",
      "Positive feedback is used for all body functions; negative feedback is rare",
      "Negative feedback speeds up processes; positive feedback slows them down; examples are not needed"
    ],
    correct: 1,
    explanation: "NEGATIVE FEEDBACK (counteracts change, restores stability, MOST COMMON): 1) Temperature regulation - heat detected → cooling mechanisms activated → temperature drops → mechanisms stop. 2) Blood glucose regulation - high glucose → insulin release → glucose uptake → glucose normalizes → insulin stops. POSITIVE FEEDBACK (amplifies change, drives process to completion, RARE): 1) Childbirth - uterine contractions → oxytocin release → stronger contractions → more oxytocin → baby delivered → process stops. 2) Blood clotting - platelet aggregation releases chemicals → more platelets attracted → clot forms → bleeding stops. Negative feedback is more common because it maintains the stable conditions necessary for life; positive feedback is self-limiting and only used when rapid completion of a process is needed."
  },
  {
    q: "Trace the complete homeostatic response when blood glucose levels drop below normal (hypoglycemia), identifying all receptors, control centers, effectors, and the final outcome.",
    options: [
      "No response occurs; the body ignores blood glucose changes",
      "Muscles immediately break down to produce glucose",
      "Only the liver responds without any control system",
      "Receptors: Pancreatic beta cells detect low glucose; Control Center: Pancreas (endocrine) and brain; Effectors: Pancreatic alpha cells release glucagon, adrenal medulla releases adrenaline; Outcome: Glycogen breakdown in liver, glucose release into blood, glucose returns to 70-110 mg/dL"
    ],
    correct: 3,
    explanation: "When blood glucose drops below 70 mg/dL: 1) RECEPTORS: Pancreatic alpha cells detect low glucose; brain detects energy deficit. 2) CONTROL CENTER: Hypothalamus signals pancreas and adrenal glands. 3) EFFECTOR RESPONSE: Pancreatic alpha cells secrete GLUCAGON → stimulates liver to convert glycogen to glucose; Adrenal medulla releases ADRENALINE → stimulates glycogenolysis and reduces glucose uptake by cells; Hunger sensation drives food intake. 4) OUTCOME: Blood glucose rises back to normal range (70-110 mg/dL), negative feedback shuts off hormone release."
  },

  // ========== SKELETAL SYSTEM ==========
  {
    q: "Describe the skeletal system in detail: composition, main parts, functions, and the differences between axial and appendicular skeleton with specific bone examples.",
    options: [
      "Skeleton functions only for support; no other purposes",
      "Skeleton is only bones; has no functions; no divisions exist",
      "Skeleton is only cartilage; has 300 bones; no divisions",
      "Composition: Bones, cartilage, ligaments, joints; Main parts: 206 bones in adult; Functions: Support, protection, movement (with muscles), blood cell production, mineral storage; Axial (80 bones): skull, vertebral column, ribs, sternum - forms central axis, protects brain/heart; Appendicular (126 bones): limbs and girdles - allows movement"
    ],
    correct: 3,
    explanation: "SKELETAL SYSTEM COMPOSITION: Bones (206 in adult, 270 at birth, fuse during growth), Cartilage (smooth, flexible tissue - nose, ears, rib cage), Ligaments (bone-to-bone connections), Joints (where bones meet). FUNCTIONS: 1) Support - framework for body, 2) Protection - skull protects brain, rib cage protects heart/lungs, 3) Movement - with muscles, 4) Blood cell production - red bone marrow, 5) Mineral storage - calcium and phosphorus. AXIAL SKELETON (80 bones): Forms central axis - skull (cranium and facial bones), vertebral column (spine), rib cage (ribs and sternum), hyoid bone. Protects vital organs. APPENDICULAR SKELETON (126 bones): Upper limbs (arms, shoulder girdle), lower limbs (legs, pelvic girdle). Enables locomotion and manipulation."
  },
  {
    q: "Compare and contrast the structure and function of cartilage, ligaments, and joints. Explain how these structures work together to enable movement while maintaining stability.",
    options: [
      "All three are identical in structure and function; no differences exist",
      "Cartilage and ligaments are the same; joints don't allow movement",
      "Only bones are important; these tissues are unnecessary",
      "Cartilage (smooth, flexible, reduces friction at bone ends - found in nose, ears, rib cage, joints); Ligaments (tough, connect bone-to-bone, provide joint stability); Joints (where bones meet, allow movement); Together: Cartilage cushions bone ends, ligaments hold bones together, joint structure determines movement range"
    ],
    correct: 3,
    explanation: "CARTILAGE: Smooth, flexible connective tissue; avascular (no blood vessels). Functions: reduces friction between bones, absorbs shock, supports soft structures. Locations: Nose tip, external ear, rib cage (costal cartilage), joint surfaces, intervertebral discs. LIGAMENTS: Tough, fibrous connective tissue; connect BONE TO BONE; provide joint stability and limit excessive movement. JOINTS (articulations): Where two bones meet. Types: 1) Fixed/immovable (skull sutures), 2) Slightly movable (vertebrae), 3) Freely movable/synovial (knee, shoulder, hip). SYNERGY: Cartilage covers bone ends for smooth movement; ligaments bind bones preventing dislocation; joint capsule and synovial fluid enable friction-free movement. Example: Knee joint - articular cartilage on femur/tibia, cruciate ligaments stabilize, synovial membrane produces lubricating fluid."
  },
  {
    q: "Classify joints by their structure and mobility. Provide detailed examples of ball-and-socket, hinge, and pivot joints, explaining their specific movements and locations.",
    options: [
      "Joints are classified only by size, not structure or movement",
      "All joints are identical and allow the same movement in all directions",
      "Fibrous (fixed, skull), Cartilaginous (slightly movable, vertebrae), Synovial (freely movable); Ball-and-socket (shoulder/hip - multiaxial movement), Hinge (elbow/knee - flexion/extension only), Pivot (neck - rotation); Each joint structure matches its functional requirements",
      "Only one joint type exists in the human body"
    ],
    correct: 2,
    explanation: "JOINT CLASSIFICATION: 1) FIBROUS: Immovable, bones connected by fibrous tissue. Example: Skull sutures (protect brain). 2) CARTILAGINOUS: Slightly movable, bones connected by cartilage. Example: Intervertebral discs (spine flexibility). 3) SYNOVIAL: Freely movable, have joint cavity with synovial fluid. SUBTYPES: BALL-AND-SOCKET (multiaxial): Shoulder (glenohumeral) - greatest range, flexion, extension, abduction, adduction, rotation, circumduction; Hip - stable, weight-bearing, same movements but more limited. HINGE (uniaxial): Elbow (humeroulnar) - flexion/extension only like door hinge; Knee - flexion/extension. PIVOT (uniaxial, rotation): Atlantoaxial joint (C1-C2 vertebrae) - allows head rotation 'no'; Radioulnar joint - forearm rotation. CONDYLOID (biaxial): Wrist - flexion, extension, abduction, adduction. SADDLE (biaxial): Thumb - allows opposition."
  },

  // ========== MUSCULAR SYSTEM ==========
  {
    q: "Describe the three types of muscle tissue, comparing their cellular structure, control (voluntary vs. involuntary), location, and function in detail.",
    options: [
      "Only one muscle type exists; all muscles are identical",
      "Muscles have no types; they are all controlled voluntarily",
      "Skeletal (striated, multinucleated, voluntary, attached to bones, enables body movement); Cardiac (striated, single nucleus, involuntary, intercalated discs, heart only, pumps blood); Smooth (non-striated, single nucleus, involuntary, internal organs, slow sustained contractions for digestion/blood flow)",
      "Cardiac and skeletal muscles are identical in structure and function"
    ],
    correct: 2,
    explanation: "SKELETAL MUSCLE: Striated (alternating light/dark bands), MULTINUCLEATED (multiple nuclei per fiber), VOLUNTARY control, attaches to bones via tendons, enables conscious movement (walking, lifting), rapid contraction but fatigues quickly. CARDIAC MUSCLE: Striated, SINGLE NUCLEUS per cell, INVOLUNTARY, INTERCALATED DISCS (special junctions for rapid signal transmission), found ONLY in heart wall, pumps blood continuously, autorhythmic (self-stimulating), never fatigues. SMOOTH MUSCLE: NON-STRIATED (smooth appearance), single nucleus, INVOLUNTARY, found in walls of hollow organs (stomach, intestines, blood vessels, bladder), slow sustained contractions, maintains blood pressure (vasoconstriction), moves food through digestive tract (peristalsis)."
  },
  {
    q: "Explain the sliding filament theory of muscle contraction. Describe how muscles work in antagonistic pairs using the biceps and triceps as a detailed example.",
    options: [
      "Muscles can only pull, never push; when biceps contracts (agonist), triceps relaxes (antagonist) to bend elbow; when triceps contracts, biceps relaxes to straighten arm; cross-bridges form between actin and myosin, filaments slide past each other shortening the sarcomere",
      "Muscles work by expanding and pushing; no filament theory exists",
      "Muscles push bones to create movement; biceps and triceps work together simultaneously",
      "Both biceps and triceps contract at the same time for all movements"
    ],
    correct: 0,
    explanation: "SLIDING FILAMENT THEORY: 1) Nerve impulse triggers calcium release. 2) Calcium exposes binding sites on actin filaments. 3) Myosin heads bind to actin (cross-bridge formation). 4) Myosin pulls actin toward center (power stroke). 5) ATP releases myosin, cycle repeats. 6) Filaments slide past each other, sarcomere shortens, muscle contracts. ANTAGONISTIC PAIRS: Muscles work in opposing pairs because they can only PULL, never push. BICEPS (front of upper arm): Flexes elbow, supinates forearm. TRICEPS (back of upper arm): Extends elbow. When bending elbow: Biceps CONTRACTS (shortens), triceps RELAXES (lengthens). When straightening elbow: Triceps CONTRACTS, biceps RELAXES. This reciprocal innervation prevents opposing muscles from fighting each other."
  },
  {
    q: "Compare the functions of the skeletal system and muscular system. How do these systems work together to produce movement, maintain posture, and generate heat?",
    options: [
      "Bones produce movement; muscles only store minerals",
      "These systems work independently; no interaction occurs",
      "Skeletal provides framework and leverage; muscles provide force; Together: Muscles attach to bones via tendons, contraction pulls bones at joints creating movement; Muscle tone maintains posture against gravity; Muscle contraction generates 85% of body heat (thermogenesis)",
      "Only muscles are needed for movement; bones are unnecessary"
    ],
    correct: 2,
    explanation: "SKELETAL SYSTEM FUNCTIONS: Support (framework), Protection (skull, rib cage), Movement (leverage points), Blood cell production (bone marrow), Mineral storage (calcium, phosphorus). MUSCULAR SYSTEM FUNCTIONS: Movement (locomotion, manipulation), Posture maintenance (muscle tone prevents collapse), Heat generation (thermogenesis), Protection (abdominal muscles protect organs), Blood flow (cardiac muscle pumps blood, smooth muscle controls vessel diameter). SYNERGY FOR MOVEMENT: 1) Muscle attachment - tendons connect muscle to bone, 2) Leverage - bones act as levers, joints as fulcrums, 3) Force application - muscle contraction pulls insertion toward origin, 4) Movement generation - results in precise, controlled motion. POSTURE: Skeletal muscles maintain partial contraction (muscle tone) constantly to counteract gravity. THERMOGENESIS: Muscle contraction is only 20-25% efficient; 75-80% of energy released as heat, essential for maintaining body temperature."
  },

  // ========== CARDIOVASCULAR SYSTEM ==========
{
  q: "Describe the cardiovascular system comprehensively: components, blood flow pathway through pulmonary and systemic circuits, and the structure and function of blood vessels.",
  options: [
      "Components: Heart (muscular pump, 60-100 beats/min, 4 chambers), Blood vessels (arteries, veins, capillaries), Blood; Pulmonary circuit: Right heart → lungs (picks up O₂, drops off CO₂) → left heart; Systemic circuit: Left heart → body (delivers O₂/nutrients, picks up CO₂/waste) → right heart; Arteries (thick, carry blood away), Veins (thin, carry blood to heart), Capillaries (exchange vessels)",
      "Blood flows randomly without specific pathways",
      "Only arteries exist; no veins or capillaries",
      "Cardiovascular system is only the heart; blood doesn't circulate"
    ],
  correct: 0,
  explanation: "COMPONENTS: 1) HEART: Strong muscular pump, beats ~60-100 times/minute, pumps ~5 liters blood/minute. Four chambers: right atrium, right ventricle (pump to lungs), left atrium, left ventricle (pump to body - thickest wall). 2) BLOOD VESSELS: Arteries (thick, muscular, elastic, carry oxygenated blood AWAY from heart except pulmonary artery), Veins (thinner, valves prevent backflow, carry deoxygenated blood TO heart except pulmonary vein), Capillaries (single cell thick, site of exchange). 3) BLOOD: Red blood cells (carry O₂), white blood cells (fight infection), platelets (clotting), plasma (liquid, nutrients, hormones). CIRCULATION: PULMONARY (right heart → pulmonary artery → lungs → pulmonary vein → left heart), SYSTEMIC (left heart → aorta → body → vena cava → right heart). DOUBLE CIRCULATION ensures high-pressure oxygenated blood reaches all tissues efficiently."
},
{
  q: "Trace a single red blood cell's complete journey through the body, starting from the left ventricle, naming all major structures passed through, and describing the gas exchange process in the lungs and tissues.",
  options: [
      "Gas exchange doesn't occur; blood carries no gases",
      "Blood cells stay in the heart; they never leave",
      "Left ventricle → Aorta → Arteries → Arterioles → Capillaries (release O₂, pick up CO₂ in tissues) → Venules → Veins → Vena cava → Right atrium → Right ventricle → Pulmonary artery → Lung capillaries (release CO₂, pick up O₂) → Pulmonary vein → Left atrium → Left ventricle; Gas exchange by diffusion based on partial pressure gradients",
      "Blood flows from heart directly to lungs then back without going to body"
    ],
  correct: 2,
  explanation: "COMPLETE CIRCUIT: 1) LEFT VENTRICLE contracts → 2) AORTA (largest artery) → 3) SYSTEMIC ARTERIES (carotid, subclavian, mesenteric, renal, iliac, femoral) → 4) ARTERIOLES (small arteries) → 5) CAPILLARY BEDS (in tissues: O₂ diffuses OUT to cells, CO₂ diffuses IN from cells; in lungs: CO₂ diffuses OUT to alveoli, O₂ diffuses IN from alveoli) → 6) VENULES → 7) VEINS (superior/inferior vena cava) → 8) RIGHT ATRIUM → 9) RIGHT VENTRICLE → 10) PULMONARY ARTERY (only artery with deoxygenated blood) → 11) LUNG CAPILLARIES (gas exchange with alveoli: CO₂ out, O₂ in) → 12) PULMONARY VEINS (only veins with oxygenated blood) → 13) LEFT ATRIUM → back to LEFT VENTRICLE. GAS EXCHANGE MECHANISM: Simple diffusion down partial pressure gradients; alveoli have high O₂, low CO₂; tissues have low O₂, high CO₂."
},
{
  q: "Compare the structure and function of arteries, veins, and capillaries. Explain how their structural differences relate to their specific functions in blood circulation.",
  options: [
      "Only arteries exist; veins and capillaries are unnecessary",
      "All vessels are identical tubes with no structural differences",
      "Arteries (thick muscular/elastic walls, withstand high pressure, carry blood away, pulse); Veins (thin walls, larger lumen, valves prevent backflow, low pressure, carry blood toward heart); Capillaries (single endothelial cell thick, permeable, slow flow, exchange site); Structure perfectly matches function",
      "Veins have thicker walls than arteries; capillaries are impermeable"
    ],
  correct: 2,
  explanation: "ARTERIES: Structure - Thick tunica media (smooth muscle), elastic fibers, small lumen. Function - Withstand high pressure (120 mmHg systolic), maintain blood flow during heart relaxation (elastic recoil), distribute blood to organs. VEINS: Structure - Thin walls, less muscle, larger lumen, VALVES (especially in limbs). Function - Low pressure (5 mmHg), return blood against gravity, valves prevent backflow, skeletal muscle pump assists return. CAPILLARIES: Structure - Single endothelial cell layer (0.5 μm thick), 7-10 μm diameter (RBCs pass single file), total surface area 6000 m². Function - Exchange of gases, nutrients, wastes, hormones between blood and tissues. PRECAPILLARY SPHINCTERS control blood flow into capillary beds. STRUCTURE-FUNCTION RELATIONSHIP: Arteries need strength for pressure; veins need capacity and one-way flow; capillaries need thinness for exchange."
},

// ========== RESPIRATORY SYSTEM ==========
{
  q: "Describe the respiratory system: main parts, the complete pathway of air from environment to alveoli, and the mechanics of breathing (inhalation and exhalation).",
  options: [
      "Only the mouth is involved; no other structures",
      "Breathing happens by lung expansion alone without muscle action",
      "Respiratory system is only the lungs; air enters directly",
      "Parts: Nose/nasal cavity (filters, warms, humidifies), Pharynx (throat), Larynx (voice box), Trachea (windpipe), Bronchi, Bronchioles, Alveoli (gas exchange); Air pathway: Nose → Pharynx → Larynx → Trachea → Bronchi → Bronchioles → Alveoli; Breathing: Inhalation (diaphragm contracts, chest expands, pressure drops, air enters); Exhalation (diaphragm relaxes, chest compresses, pressure rises, air exits)"
    ],
  correct: 3,
  explanation: "RESPIRATORY STRUCTURES: 1) NOSE/NASAL CAVITY: Filters (hairs), warms, humidifies air; detects smells. 2) PHARYNX: Throat, shared with digestive system. 3) LARYNX: Voice box, contains vocal cords, prevents food entry (epiglottis). 4) TRACHEA: Windpipe, C-shaped cartilage rings, lined with cilia. 5) BRONCHI: Two main branches to lungs. 6) BRONCHIOLES: Smaller branches, no cartilage. 7) ALVEOLI: 300 million air sacs, surrounded by capillaries, site of gas exchange. MECHANICS OF BREATHING: INHALATION (active): Diaphragm contracts (flattens), external intercostals contract (ribs up/out) → thoracic volume increases → intrapulmonary pressure drops below atmospheric → air rushes in. EXHALATION (usually passive): Diaphragm and intercostals relax → thoracic volume decreases → pressure increases above atmospheric → air flows out. Forced exhalation: internal intercostals and abdominal muscles contract."
},
{
  q: "Explain the process of external respiration (gas exchange in lungs) and internal respiration (gas exchange in tissues). Include the role of partial pressures and hemoglobin.",
  options: [
      "Gas exchange occurs by active transport requiring ATP",
      "Only oxygen is transported; carbon dioxide is not important",
      "Gas exchange doesn't occur; oxygen and carbon dioxide stay in blood",
      "External: In alveoli (high PO₂ 104 mmHg, low PCO₂ 40 mmHg), O₂ diffuses into blood (binds hemoglobin), CO₂ diffuses out; Internal: In tissues (low PO₂ 40 mmHg, high PCO₂ 45 mmHg), O₂ diffuses to cells, CO₂ diffuses into blood; Hemoglobin carries 98.5% of O₂, binds O₂ in lungs, releases in tissues based on PO₂, pH, temperature"
    ],
  correct: 3,
  explanation: "EXTERNAL RESPIRATION (LUNGS): Alveolar air: PO₂ = 104 mmHg, PCO₂ = 40 mmHg. Deoxygenated blood: PO₂ = 40 mmHg, PCO₂ = 45 mmHg. O₂ diffuses DOWN gradient (alveoli → blood), CO₂ diffuses (blood → alveoli). Hemoglobin in RBCs binds O₂ (oxyhemoglobin, bright red). INTERNAL RESPIRATION (TISSUES): Tissue cells: PO₂ = 40 mmHg, PCO₂ = 45 mmHg. Oxygenated blood: PO₂ = 100 mmHg, PCO₂ = 40 mmHg. O₂ diffuses (blood → tissues), CO₂ diffuses (tissues → blood). Hemoglobin releases O₂ (deoxyhemoglobin, dark red). HEMOGLOBIN ROLE: Four heme groups each bind one O₂ molecule. Oxygen-hemoglobin dissociation curve: S-shaped, cooperative binding. Factors favoring O₂ release in tissues: low pH (Bohr effect), high CO₂, high temperature, high 2,3-BPG. CO₂ transport: 7% dissolved, 23% bound to hemoglobin (carbaminohemoglobin), 70% as bicarbonate (HCO₃⁻)."
},

// ========== NERVOUS SYSTEM ==========
{
  q: "Compare the central nervous system (CNS) and peripheral nervous system (PNS) in terms of anatomy, function, and subdivisions. Explain the functional divisions of the PNS.",
  options: [
      "PNS includes the brain; CNS includes peripheral nerves",
      "CNS: Brain and spinal cord, integration and command center, protected by bone (skull/vertebrae), meninges, CSF; PNS: All nerves outside CNS, carries signals to/from CNS; PNS subdivisions: Sensory (afferent, to CNS) and Motor (efferent, from CNS); Motor further divided into Somatic (voluntary, skeletal muscle) and Autonomic (involuntary, glands/smooth/cardiac muscle)",
      "No functional divisions exist in the PNS",
      "Only one nervous system exists; no divisions"
    ],
  correct: 1,
  explanation: "CENTRAL NERVOUS SYSTEM: BRAIN (cerebrum - higher functions, cerebellum - coordination, brainstem - vital functions) and SPINAL CORD (reflex center, pathway). Protected by: bone (skull, vertebrae), meninges (dura, arachnoid, pia mater), cerebrospinal fluid (shock absorption). Function: Integration, processing, decision-making. PERIPHERAL NERVOUS SYSTEM: CRANIAL NERVES (12 pairs, head/neck), SPINAL NERVES (31 pairs, rest of body). FUNCTIONAL DIVISIONS: 1) SENSORY (AFFERENT): Carries impulses TO CNS from receptors (skin, organs). 2) MOTOR (EFFERENT): Carries impulses FROM CNS to effectors. SOMATIC NERVOUS SYSTEM: Voluntary control of skeletal muscles, conscious actions. AUTONOMIC NERVOUS SYSTEM: Involuntary control of smooth muscle, cardiac muscle, glands. Autonomic subdivisions: SYMPATHETIC (fight/flight, energy expenditure) and PARASYMPATHETIC (rest/digest, energy conservation)."
},
{
  q: "Describe the structure of a typical neuron and explain how it transmits electrical impulses (action potentials) from dendrites to axon terminals.",
  options: [
      "Structure: Dendrites (receive signals), Cell body/soma (integration, metabolic center), Axon (transmits signal, may be myelinated), Axon terminals (release neurotransmitters); Action potential: Resting potential (-70mV) → stimulus reaches threshold → depolarization (Na⁺ influx, +30mV) → repolarization (K⁺ efflux) → hyperpolarization → return to resting; Myelination speeds transmission via saltatory conduction",
      "Neurons have no specific structure; impulses travel randomly",
      "Neurons only have cell bodies; no extensions",
      "Impulses travel chemically without electrical components"
    ],
  correct: 0,
  explanation: "NEURON STRUCTURE: DENDRITES (branched, receive signals from other neurons, graded potentials), SOMA/cell body (nucleus, organelles, integration site), AXON HILLOCK (trigger zone, where AP starts), AXON (long fiber, transmits action potential), MYELIN SHEATH (Schwann cells in PNS, oligodendrocytes in CNS - insulates, speeds conduction), NODES OF RANVIER (gaps in myelin, allow saltatory conduction), AXON TERMINALS (synaptic knobs, contain neurotransmitter vesicles). ACTION POTENTIAL MECHANISM: RESTING STATE: -70mV, Na⁺/K⁺ pump maintains gradient, gated channels closed. DEPOLARIZATION: Threshold (-55mV) reached → voltage-gated Na⁺ channels open → Na⁺ rushes in → membrane potential rises to +30mV. REPOLARIZATION: Na⁺ channels close, K⁺ channels open → K⁺ exits → potential drops. HYPERPOLARIZATION: K⁺ channels slow to close → brief undershoot. RESTORATION: Na⁺/K⁺ pump restores ion gradients. PROPAGATION: Local current flow depolarizes adjacent membrane. SALTATORY CONDUCTION in myelinated axons: AP jumps between Nodes of Ranvier, 150× faster than unmyelinated."
},

// ========== ENDOCRINE SYSTEM ==========
{
  q: "Compare the nervous and endocrine control systems. How do they differ in speed, duration, specificity, and mechanism of action? Provide examples of their integration.",
  options: [
      "Nervous: Fast (milliseconds), short duration, specific target, electrical/chemical (neurotransmitters across synapses), controls rapid responses; Endocrine: Slow (seconds to days), long-lasting, widespread effects, chemical (hormones in blood), controls gradual processes; Integration: Hypothalamus links both - produces hormones (ADH, oxytocin) and controls pituitary; Stress response involves both systems",
      "Endocrine is faster than nervous system",
      "Both systems are identical; no differences exist",
      "Only the nervous system exists; endocrine is not real"
    ],
  correct: 0,
  explanation: "COMPARISON: NERVOUS SYSTEM: Speed - milliseconds (fastest). Duration - milliseconds to minutes (brief). Specificity - highly specific (one synapse → one target cell). Pathway - nerve fibers (hard-wired). Mechanism - electrical signals (APs) and chemical (neurotransmitters at synapses). Control - rapid, precise responses (reflexes, movement). ENDOCRINE SYSTEM: Speed - seconds to hours to days (slow). Duration - minutes to days to years (prolonged). Specificity - general (hormones circulate to all cells, only target cells with receptors respond). Pathway - bloodstream (diffuse). Mechanism - chemical only (hormones). Control - gradual processes (growth, metabolism, reproduction). INTEGRATION: HYPOTHALAMUS is master link - receives neural input, produces hormones, controls pituitary. EXAMPLE - STRESS RESPONSE: Nervous (sympathetic) releases adrenaline (fast, immediate); Endocrine (adrenal cortex) releases cortisol (sustained, long-term). Both maintain homeostasis through different time scales."
},
{
  q: "Describe the major endocrine glands, their hormones, and specific functions. Focus on the hypothalamus-pituitary axis and the thyroid/parathyroid regulation of metabolism and calcium.",
  options: [
      "Only one endocrine gland exists; it produces all hormones",
      "Hypothalamus (master regulator, links nervous/endocrine, produces ADH/oxytocin, controls pituitary); Pituitary (anterior: GH, TSH, ACTH, FSH, LH, prolactin; posterior: stores ADH/oxytocin); Thyroid (T3/T4 - metabolism, calcitonin - calcium); Parathyroid (PTH - calcium); Adrenal (cortex: cortisol/aldosterone; medulla: adrenaline); Pancreas (insulin/glucagon - glucose); Gonads (sex hormones)",
      "Endocrine glands have no functions; hormones are inactive",
      "Only the thyroid produces hormones"
    ],
  correct: 1,
  explanation: "HYPOTHALAMUS-PITUITARY AXIS: HYPOTHALAMUS (master control): Produces releasing/inhibiting hormones, ADH (water retention), oxytocin (uterine contraction, milk ejection), controls autonomic functions, links to pituitary via portal system and neural stalk. PITUITARY: ANTERIOR (adenohypophysis) - GH (growth), TSH (thyroid stimulation), ACTH (adrenal stimulation), FSH/LH (gonadal stimulation), prolactin (milk production). POSTERIOR (neurohypophysis) - stores/releases ADH and oxytocin made in hypothalamus. THYROID: Follicular cells produce T3/T4 (increase metabolic rate, essential for growth/development). Parafollicular cells produce CALCITONIN (lowers blood calcium). PARATHYROID (4 glands): PTH (parathyroid hormone) - raises blood calcium (bone resorption, kidney reabsorption, vitamin D activation). ADRENAL: CORTEX (steroids) - cortisol (stress response, anti-inflammatory), aldosterone (sodium/potassium balance, blood pressure). MEDULLA - adrenaline/noradrenaline (fight/flight). PANCREAS (islets): Beta cells - INSULIN (lowers glucose); Alpha cells - GLUCAGON (raises glucose)."
},

// ========== URINARY/RENAL SYSTEM ==========
{
  q: "Describe the urinary system: components, functions, and the process of urine formation including filtration, reabsorption, and secretion.",
  options: [
      "Only kidneys exist; no other structures involved",
      "Components: Kidneys (filters, 1 million nephrons each), ureters (tubes to bladder), bladder (storage), urethra (excretion); Functions: Excretion of wastes, water/salt balance, blood pressure regulation, pH balance, erythropoietin production; Urine formation: Glomerular filtration (blood plasma filtered), Tubular reabsorption (needed substances returned), Tubular secretion (wastes added)",
      "Urine formation requires no filtration",
      "Urinary system is only the bladder; urine forms by simple storage"
    ],
  correct: 1,
  explanation: "COMPONENTS: KIDNEYS (bean-shaped, retroperitoneal, 1 million nephrons each - functional units), URETERS (muscular tubes, peristalsis, 25-30 cm), URINARY BLADDER (muscular sac, stores 400-600 mL, micturition reflex), URETHRA (exits body, longer in males). FUNCTIONS: 1) Excretion (urea, creatinine, drugs, toxins), 2) Water balance (prevents dehydration/edema), 3) Electrolyte balance (Na⁺, K⁺, Ca²⁺, Cl⁻), 4) Blood pressure (renin-angiotensin-aldosterone system), 5) pH balance (acid-base), 6) Erythropoietin (RBC production), 7) Vitamin D activation. URINE FORMATION (3 steps): 1) GLOMERULAR FILTRATION: Blood pressure forces plasma through glomerular capillaries into Bowman's capsule (180 L/day formed). 2) TUBULAR REABSORPTION: 99% of filtrate reabsorbed (glucose, amino acids, water, ions) via active and passive transport. 3) TUBULAR SECRETION: Additional wastes (H⁺, K⁺, drugs) actively transported from blood into tubule. Final urine: 1-2 L/day, concentrated."
},
{
  q: "Explain the renin-angiotensin-aldosterone system (RAAS) and its role in blood pressure regulation. How does the kidney detect and respond to low blood pressure?",
  options: [
      "Kidneys only filter blood; no hormonal role",
      "Juxtaglomerular cells detect low BP/low Na⁺ → release renin → angiotensinogen → angiotensin I → ACE (lungs) → angiotensin II (potent vasoconstrictor, stimulates aldosterone from adrenal cortex) → aldosterone increases Na⁺/water reabsorption → blood volume increases → BP rises; Also ADH release, thirst stimulation",
      "Kidneys don't affect blood pressure; RAAS doesn't exist",
      "Blood pressure is controlled only by the heart"
    ],
  correct: 1,
  explanation: "RAAS MECHANISM: TRIGGER: Low blood pressure, low sodium delivery to distal tubule, sympathetic stimulation. STEPS: 1) JUXTAGLOMERULAR CELLS (modified smooth muscle in afferent arteriole) detect stretch/Na⁺ and release RENIN (enzyme). 2) RENIN converts angiotensinogen (liver) to ANGIOTENSIN I (inactive). 3) ACE (angiotensin-converting enzyme, mainly in lung capillaries) converts AI to ANGIOTENSIN II (active). 4) ANGIOTENSIN II EFFECTS: Potent vasoconstriction (increases peripheral resistance), stimulates ALDOSTERONE release from adrenal cortex, stimulates ADH release, stimulates thirst. 5) ALDOSTERONE (mineralocorticoid) acts on distal convoluted tubule and collecting duct: increases Na⁺ reabsorption, increases K⁺ secretion, water follows by osmosis. 6) RESULT: Blood volume increases, cardiac output increases, peripheral resistance increases → BLOOD PRESSURE RESTORED. This is a negative feedback loop essential for long-term BP control."
},

// ========== INTEGUMENTARY SYSTEM ==========
{
    q: "Describe the integumentary system comprehensively: layers of skin, accessory structures, and all major functions including protection, thermoregulation, and vitamin D synthesis.",
    options: [
      "Only one skin layer exists; no accessory structures",
      "Skin functions only for appearance",
      "Largest organ, 16% body weight; Layers: Epidermis (stratified squamous, avascular, keratinized), Dermis (connective tissue, vascular, nerves, glands), Hypodermis (subcutaneous, fat, insulation); Accessory: Hair, nails, sweat glands, sebaceous glands; Functions: Protection (physical, chemical, biological), Thermoregulation (vasodilation/vasoconstriction, sweating), Vitamin D synthesis, Sensation, Excretion",
      "Skin is just a covering with no functions or layers"
    ],
    correct: 2,
    explanation: "The integumentary system (skin) is the largest organ, comprising ~16% of body weight. It consists of three layers: (1) Epidermis - outer layer of stratified squamous epithelium, avascular, keratinized for protection; (2) Dermis - connective tissue layer containing blood vessels, nerves, hair follicles, and glands; (3) Hypodermis (subcutaneous) - adipose tissue for insulation and energy storage. Accessory structures include hair, nails, sweat (sudoriferous) glands, and sebaceous (oil) glands. Major functions: Protection against physical trauma, chemicals, and pathogens; Thermoregulation via vasodilation/vasoconstriction and sweating; Vitamin D synthesis when exposed to UV light; Sensation through nerve receptors; Excretion of wastes via sweat; and Prevention of water loss."
  }
  
  
  ];