import type { ServiceIconName } from "@/app/components/Icons";

/** The 15 conditions Home Physiotherapy treats at home. Each gets its own page at `path`. */
export type Service = {
  slug: string;
  path: string;
  name: string;
  short: string;
  blurb: string;
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
  popular?: boolean;
  intro: string[];
  helps: string[];
  treat: string[];
  faqs: { q: string; a: string }[];
};

const s = (x: Omit<Service, "path">): Service => ({ ...x, path: `/${x.slug}/` });

export const SERVICES: Service[] = [
  s({
    slug: "stroke-paralysis-physiotherapy-at-home",
    name: "Stroke / Paralysis (Hemiplegia / Hemiparesis)",
    short: "Stroke & Paralysis",
    blurb: "Rebuild movement, balance and independence after a stroke, with one-sided weakness or paralysis treated at home.",
    icon: "brain",
    image: "https://images.pexels.com/photos/31234755/pexels-photo-31234755.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist helping a stroke patient stand and walk at home",
    popular: true,
    intro: [
      "A stroke can leave one side of the body weak (hemiparesis) or paralysed (hemiplegia). The first months are when the brain recovers fastest, so regular, well-planned physiotherapy makes a real difference.",
      "Our physiotherapist comes to your home, so the patient practises sitting, standing, walking and daily tasks in the same rooms they live in, without the strain of travelling.",
    ],
    helps: ["Weakness or paralysis on one side of the body", "Difficulty sitting, standing or walking", "Poor balance and fear of falling", "Stiff, tight arm or leg (spasticity)", "Trouble using the hand for daily tasks"],
    treat: ["Bed mobility, sitting and standing practice", "Gait and balance training, with or without a walking aid", "Stretching and positioning to reduce spasticity", "Arm and hand function exercises", "Training family members to assist safely between visits"],
    faqs: [
      { q: "How soon after a stroke should physiotherapy start?", a: "As soon as the doctor says the patient is medically stable, often within days. Early, regular sessions give the best chance of recovery." },
      { q: "How many sessions will be needed?", a: "It depends on the stroke and the patient. Most patients need several sessions a week for the first few months; your physiotherapist will set a plan after the first assessment." },
    ],
  }),
  s({
    slug: "bed-bound-patient-physiotherapy-at-home",
    name: "Bed-Bound & Severe Debility Cases",
    short: "Bed-Bound Patients",
    blurb: "Gentle, safe care for patients who cannot leave bed, to prevent bedsores and stiffness and to rebuild strength step by step.",
    icon: "bed",
    image: "https://images.pexels.com/photos/18459192/pexels-photo-18459192.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist guiding an elderly patient through gentle exercises at home",
    popular: true,
    intro: [
      "Patients who spend most of the day in bed lose muscle strength quickly and are at risk of stiff joints, bedsores, chest infections and blood clots.",
      "Home physiotherapy brings treatment to the bedside. We work at the patient's pace to keep the body moving and, where possible, help them sit, stand and walk again.",
    ],
    helps: ["Patients confined to bed after illness or surgery", "Severe weakness in elderly patients", "Stiff joints and muscle wasting", "Risk of bedsores and chest infection", "Families who need guidance on safe handling"],
    treat: ["Passive and active range-of-motion exercises", "Positioning and turning plans to protect the skin", "Breathing exercises to keep the chest clear", "Graded sitting, transfer and standing practice", "Teaching carers safe lifting and transfer techniques"],
    faqs: [
      { q: "Can a fully bed-bound patient really benefit?", a: "Yes. Even when walking is not the goal, regular movement prevents stiffness, sores and chest problems and makes daily care easier and more comfortable." },
      { q: "Do you bring equipment?", a: "Our physiotherapist brings what is needed for the session and will advise if any aids, such as a walker or air mattress, would help." },
    ],
  }),
  s({
    slug: "spinal-cord-injury-physiotherapy-at-home",
    name: "Spinal Cord Injury (SCI)",
    short: "Spinal Cord Injury",
    blurb: "Long-term rehabilitation at home to build strength, protect the body and achieve the greatest independence possible after SCI.",
    icon: "spine",
    image: "https://images.pexels.com/photos/20860610/pexels-photo-20860610.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist treating a patient's back",
    intro: [
      "A spinal cord injury affects movement and sensation below the level of the injury. Rehabilitation is a long journey, and consistent physiotherapy helps the patient make the most of the function they have.",
      "Treating at home lets us train the transfers, wheelchair skills and routines the patient actually needs in their own surroundings.",
    ],
    helps: ["Complete or incomplete spinal cord injury", "Paraplegia or quadriplegia", "Muscle weakness and spasticity", "Difficulty with transfers and sitting balance", "Risk of pressure sores and joint contractures"],
    treat: ["Strengthening of the muscles that still work", "Sitting balance and transfer training", "Wheelchair skills and posture advice", "Stretching to prevent contractures", "Standing and walking practice with aids where possible"],
    faqs: [
      { q: "Is it too late for physiotherapy if the injury was years ago?", a: "No. Patients with older injuries still gain strength, independence and comfort, and stretching helps prevent stiffness and pain." },
      { q: "Do you work with the patient's doctor?", a: "Yes. We follow the doctor's precautions and are happy to share progress with the treating team." },
    ],
  }),
  s({
    slug: "parkinsons-neurological-physiotherapy-at-home",
    name: "Parkinson’s Disease & Neurological Disorders",
    short: "Parkinson’s & Neuro",
    blurb: "Keep moving with Parkinson’s, MS and other neurological conditions: walking, balance and flexibility, treated at home.",
    icon: "walk",
    image: "https://images.pexels.com/photos/29372719/pexels-photo-29372719.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist stretching a patient's leg to improve mobility",
    intro: [
      "Parkinson’s disease and other neurological disorders such as multiple sclerosis and neuropathy gradually affect movement, balance and posture.",
      "Regular physiotherapy at home helps patients stay active, walk more safely and keep doing everyday tasks for longer.",
    ],
    helps: ["Parkinson’s disease", "Multiple sclerosis and motor neuron conditions", "Peripheral neuropathy", "Shuffling walk, freezing and falls", "Stiffness, stooped posture and slowness"],
    treat: ["Gait training with cueing strategies", "Balance and fall-prevention exercises", "Stretching and posture correction", "Strength and endurance work", "Home safety advice for the family"],
    faqs: [
      { q: "Can physiotherapy slow Parkinson’s down?", a: "Physiotherapy cannot cure Parkinson’s, but regular exercise helps patients stay mobile, steadier on their feet and more independent." },
      { q: "How often should sessions be?", a: "Most patients do well with two to three sessions a week plus a daily home exercise routine." },
    ],
  }),
  s({
    slug: "knee-hip-replacement-physiotherapy-at-home",
    name: "Post-Joint Replacement (Total Knee / Hip Replacement)",
    short: "Knee & Hip Replacement",
    blurb: "Recover safely after total knee or hip replacement: bend, straighten, strengthen and walk again, without travelling.",
    icon: "joint",
    image: "https://images.pexels.com/photos/20860607/pexels-photo-20860607.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Patient on crutches recovering at home with a physiotherapist",
    popular: true,
    intro: [
      "Physiotherapy after a knee or hip replacement is what turns a successful operation into a good result. The first six weeks matter most for regaining movement and strength.",
      "Travelling on crutches soon after surgery is hard and risky, so we bring the rehabilitation to you and follow your surgeon’s protocol.",
    ],
    helps: ["Total knee replacement (TKR)", "Total hip replacement (THR)", "Partial joint replacement", "Stiffness and swelling after surgery", "Walking with a walker or crutches"],
    treat: ["Range-of-motion exercises to bend and straighten the joint", "Strengthening of the thigh and hip muscles", "Walking training from walker to stick to independent", "Stair practice and safe transfers", "Swelling and pain management"],
    faqs: [
      { q: "When should physiotherapy start after knee replacement?", a: "Usually the day after surgery in hospital, then continuing at home as soon as you are discharged." },
      { q: "How long does recovery take?", a: "Most patients walk without support in about six weeks and keep improving for several months with exercise." },
    ],
  }),
  s({
    slug: "fracture-rehabilitation-at-home",
    name: "Fractures & Post-Cast Stiffness",
    short: "Fractures & Stiffness",
    blurb: "Get movement and strength back after a fracture, plaster cast or fixation surgery, with treatment at home.",
    icon: "bone",
    image: "https://images.pexels.com/photos/29372734/pexels-photo-29372734.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist working on leg mobility after a fracture",
    intro: [
      "After a fracture is immobilised in a cast or fixed with surgery, the joints around it are often stiff and the muscles weak when the cast comes off.",
      "Physiotherapy at home restores movement, strength and confidence so you can return to normal activity safely.",
    ],
    helps: ["Wrist, elbow and shoulder fractures", "Ankle, leg and hip fractures", "Stiffness after a plaster cast", "Weakness after fixation surgery (plates, rods, screws)", "Fear of putting weight on the limb"],
    treat: ["Joint mobilisation and stretching", "Progressive strengthening exercises", "Weight-bearing and walking training", "Swelling control", "A clear home exercise plan between visits"],
    faqs: [
      { q: "My cast just came off and the joint won’t move. Is that normal?", a: "Yes, stiffness after a cast is very common. With regular physiotherapy most of that movement comes back." },
      { q: "Is physiotherapy safe soon after fixation surgery?", a: "Yes, we follow the weight-bearing and movement limits set by your orthopaedic surgeon." },
    ],
  }),
  s({
    slug: "post-icu-hospitalization-recovery-at-home",
    name: "Post-ICU & Post-Hospitalization Recovery",
    short: "Post-ICU Recovery",
    blurb: "Regain strength, stamina and independence at home after a long hospital or ICU stay.",
    icon: "pulse",
    image: "https://images.pexels.com/photos/29372730/pexels-photo-29372730.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist helping a recovering patient exercise at home",
    intro: [
      "After a stay in ICU or a long hospital admission, many patients come home much weaker than before, tire easily and struggle with simple tasks.",
      "Home physiotherapy helps rebuild strength, breathing and stamina gradually and safely, so the patient can get back on their feet.",
    ],
    helps: ["Weakness after ICU or a long admission", "Breathlessness and low stamina", "Difficulty getting out of bed or walking", "Patients recovering from COVID-19, sepsis or major surgery", "High risk of falls after discharge"],
    treat: ["Breathing and chest clearance exercises", "Progressive strengthening", "Sit-to-stand, transfer and walking practice", "Endurance building with safe monitoring", "Advice on pacing and daily activity"],
    faqs: [
      { q: "When can physiotherapy start after discharge?", a: "Usually straight away. We assess the patient at home and start at a level that is safe for them." },
      { q: "Do you check vital signs during sessions?", a: "Yes, we monitor how the patient is coping and adjust the session as needed." },
    ],
  }),
  s({
    slug: "back-pain-neck-pain-sciatica-treatment-at-home",
    name: "Severe Back Pain, Neck Pain & Sciatica (Acute Flare-ups)",
    short: "Back, Neck & Sciatica",
    blurb: "Fast relief at home when back pain, neck pain or sciatica flares up and travelling is too painful.",
    icon: "spine",
    image: "https://images.pexels.com/photos/20860606/pexels-photo-20860606.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist assessing a patient's neck and shoulders",
    popular: true,
    intro: [
      "A flare-up of back pain, neck pain or sciatica can make sitting in a car or waiting in a clinic almost impossible.",
      "Our physiotherapist comes to you, finds the cause of the pain and starts treatment to calm it down, then helps you prevent the next flare-up.",
    ],
    helps: ["Acute low back pain and muscle spasm", "Neck pain and stiffness", "Sciatica and pain radiating down the leg", "Disc bulge or prolapse", "Pain from posture or prolonged sitting"],
    treat: ["Manual therapy and soft-tissue release", "Electrotherapy and heat or cold for pain relief", "Gentle mobility and nerve-gliding exercises", "Core and posture strengthening", "Advice on sleeping, sitting and lifting"],
    faqs: [
      { q: "Should I rest in bed with a bad back?", a: "Short rest can help in the first day or two, but gentle movement guided by a physiotherapist usually speeds recovery." },
      { q: "When should I see a doctor instead?", a: "If you have numbness in the groin, loss of bladder or bowel control, or weakness that is getting worse, seek medical help urgently." },
    ],
  }),
  s({
    slug: "osteoarthritis-fall-prevention-physiotherapy-at-home",
    name: "Osteoarthritis & Geriatric Frailty (Fall Prevention)",
    short: "Arthritis & Fall Prevention",
    blurb: "Ease arthritis pain and help elderly patients stay steady, strong and independent at home.",
    icon: "cane",
    image: "https://images.pexels.com/photos/33080777/pexels-photo-33080777.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Elderly patient doing strength exercises with a physiotherapist",
    intro: [
      "Osteoarthritis causes painful, stiff joints, most often the knees and hips. Combined with weakness and poor balance in older age, it greatly raises the risk of falls.",
      "Home physiotherapy reduces pain, builds strength and balance, and makes the home safer, helping elderly patients stay independent.",
    ],
    helps: ["Knee and hip osteoarthritis", "Elderly patients who have fallen or fear falling", "Weak legs and unsteady walking", "Joint pain and morning stiffness", "Reduced confidence in daily activities"],
    treat: ["Pain relief with manual therapy and electrotherapy", "Leg strengthening and balance training", "Walking aid assessment and training", "Home safety check and fall-proofing advice", "A simple daily exercise routine"],
    faqs: [
      { q: "Is exercise safe with arthritis?", a: "Yes. The right exercises reduce pain and stiffness and protect the joint. Your physiotherapist will choose exercises that suit you." },
      { q: "How do you reduce the risk of falls?", a: "By improving leg strength and balance, checking walking aids and footwear, and advising on simple changes around the home." },
    ],
  }),
  s({
    slug: "frozen-shoulder-joint-stiffness-treatment-at-home",
    name: "Frozen Shoulder & Severe Joint Stiffness",
    short: "Frozen Shoulder",
    blurb: "Loosen a frozen shoulder or stiff joint and get back full, comfortable movement with treatment at home.",
    icon: "joint",
    image: "https://images.pexels.com/photos/6076134/pexels-photo-6076134.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist assessing shoulder movement",
    intro: [
      "Frozen shoulder (adhesive capsulitis) makes the shoulder painful and very stiff, often for months. It is more common in people with diabetes.",
      "Regular physiotherapy reduces pain and steadily restores movement, so you can dress, reach and sleep comfortably again.",
    ],
    helps: ["Frozen shoulder (adhesive capsulitis)", "Stiffness after injury or surgery", "Pain on reaching overhead or behind the back", "Night pain in the shoulder", "Stiff elbow, wrist or knee"],
    treat: ["Joint mobilisation techniques", "Stretching and range-of-motion exercises", "Pain relief with heat and electrotherapy", "Shoulder strengthening as movement returns", "A home stretching plan"],
    faqs: [
      { q: "How long does frozen shoulder take to recover?", a: "Without treatment it can last a year or more. Physiotherapy usually shortens recovery and reduces pain along the way." },
      { q: "Is the treatment painful?", a: "Some stretching is uncomfortable, but your physiotherapist works within your tolerance and uses pain-relief techniques." },
    ],
  }),
  s({
    slug: "bells-palsy-physiotherapy-at-home",
    name: "Bell’s Palsy (Facial Paralysis)",
    short: "Bell’s Palsy",
    blurb: "Facial exercises and stimulation at home to help the face recover after Bell’s palsy.",
    icon: "face",
    image: "https://images.pexels.com/photos/20860599/pexels-photo-20860599.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist assessing a patient's face and neck",
    intro: [
      "Bell’s palsy causes sudden weakness of the muscles on one side of the face, affecting smiling, closing the eye and eating.",
      "Most people recover, and early physiotherapy helps the face regain movement and symmetry while avoiding unwanted muscle tightness.",
    ],
    helps: ["Sudden one-sided facial weakness", "Difficulty closing the eye or smiling", "Drooping mouth and drooling", "Facial tightness or twitching during recovery"],
    treat: ["Facial muscle re-education exercises", "Gentle facial massage", "Electrical stimulation where appropriate", "Mirror exercises for the home programme", "Eye-care and daily-care advice"],
    faqs: [
      { q: "How soon should Bell’s palsy physiotherapy start?", a: "As early as possible, alongside the treatment your doctor prescribes." },
      { q: "Will my face go back to normal?", a: "Most patients recover fully or nearly fully within a few weeks to months. Physiotherapy supports and speeds that recovery." },
    ],
  }),
  s({
    slug: "chest-physiotherapy-copd-at-home",
    name: "Chronic Respiratory Conditions (COPD, Post-Pneumonia Chest Physio)",
    short: "Chest Physiotherapy",
    blurb: "Chest physiotherapy at home to clear the lungs, ease breathlessness and build stamina with COPD or after pneumonia.",
    icon: "lungs",
    image: "https://images.pexels.com/photos/5793653/pexels-photo-5793653.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist performing chest physiotherapy on a patient's back",
    intro: [
      "COPD, chronic bronchitis and recovery from pneumonia often leave patients breathless, with mucus that is hard to clear.",
      "Chest physiotherapy at home helps clear the airways, improves breathing control and builds the stamina needed for daily life.",
    ],
    helps: ["COPD and chronic bronchitis", "Recovery after pneumonia", "Mucus that is hard to cough up", "Breathlessness on light activity", "Bed-bound patients at risk of chest infection"],
    treat: ["Airway clearance techniques and assisted coughing", "Breathing control and breathing exercises", "Positioning to drain the lungs", "Gradual exercise to build stamina", "Pacing and energy-saving advice"],
    faqs: [
      { q: "Is chest physiotherapy safe for elderly patients?", a: "Yes. Techniques are chosen to suit the patient’s age and condition, and we monitor them throughout the session." },
      { q: "How often is chest physio needed?", a: "During a flare-up or after pneumonia, daily or alternate-day sessions are common; less often once the chest is clear." },
    ],
  }),
  s({
    slug: "pediatric-physiotherapy-cerebral-palsy-at-home",
    name: "Pediatric Neuro-Developmental Conditions (Cerebral Palsy / Delayed Milestones)",
    short: "Cerebral Palsy & Milestones",
    blurb: "Play-based therapy at home for children with cerebral palsy or delayed sitting, crawling and walking.",
    icon: "child",
    image: "https://images.pexels.com/photos/4506163/pexels-photo-4506163.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist giving gentle leg therapy to a child",
    intro: [
      "Children with cerebral palsy or delayed milestones need regular, playful therapy to develop head control, sitting, crawling, standing and walking.",
      "Children are most relaxed at home, so sessions there are more effective, and parents learn how to continue therapy every day.",
    ],
    helps: ["Cerebral palsy", "Delayed sitting, crawling or walking", "Low muscle tone (floppy) or high tone (stiff)", "Developmental delay and Down syndrome", "Toe walking and poor balance"],
    treat: ["Neuro-developmental, play-based therapy", "Head, trunk and sitting control", "Standing and walking training", "Stretching to manage tight muscles", "Home programme and handling training for parents"],
    faqs: [
      { q: "At what age should therapy start?", a: "As early as possible. Early therapy makes the most of the young brain’s ability to learn." },
      { q: "Can parents be involved?", a: "Yes, we encourage it. We teach parents simple exercises and handling to use every day between sessions." },
    ],
  }),
  s({
    slug: "amputation-rehabilitation-prosthetic-training-at-home",
    name: "Post-Amputation Rehabilitation (Pre- & Post-Prosthetic Training)",
    short: "Amputation Rehab",
    blurb: "Prepare for a prosthesis and learn to walk with it confidently, with rehabilitation at home.",
    icon: "scalpel",
    image: "https://images.pexels.com/photos/6111586/pexels-photo-6111586.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Patient walking with support during rehabilitation at home",
    intro: [
      "After an amputation, rehabilitation prepares the stump and the body for a prosthesis, then teaches the patient to use it safely.",
      "We work at home on strength, balance and walking, in the real spaces the patient needs to move around.",
    ],
    helps: ["Above- or below-knee amputation", "Patients waiting for a prosthesis", "New prosthesis users", "Weakness and poor balance after amputation", "Stump swelling and joint tightness"],
    treat: ["Stump care, bandaging and desensitisation", "Strengthening and stretching to prevent contractures", "Balance and transfer training", "Gait training with the prosthesis", "Stairs, slopes and daily-activity practice"],
    faqs: [
      { q: "When can prosthetic training start?", a: "Pre-prosthetic work starts soon after the wound heals; walking training begins once the prosthesis is fitted." },
      { q: "Do you work with the prosthetist?", a: "Yes, we are happy to coordinate with your prosthetist on fit and alignment issues we notice during training." },
    ],
  }),
  s({
    slug: "palliative-cancer-care-physiotherapy-at-home",
    name: "Palliative & Cancer Care Mobility Support",
    short: "Palliative & Cancer Care",
    blurb: "Gentle physiotherapy at home to keep patients with cancer or serious illness comfortable and as mobile as possible.",
    icon: "heart",
    image: "https://images.pexels.com/photos/12085616/pexels-photo-12085616.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Physiotherapist supporting a patient gently at home",
    intro: [
      "For patients living with cancer or a serious illness, physiotherapy focuses on comfort, dignity and keeping as much independence as possible.",
      "We visit at home, work gently around treatment and energy levels, and support the family in caring for their loved one.",
    ],
    helps: ["Weakness and fatigue during or after cancer treatment", "Patients receiving palliative care", "Pain, stiffness and swelling", "Breathlessness", "Families who need help with safe handling"],
    treat: ["Gentle mobility and strengthening", "Positioning for comfort and pressure care", "Breathing and relaxation techniques", "Transfer and walking support", "Carer training and equipment advice"],
    faqs: [
      { q: "Is physiotherapy safe during chemotherapy?", a: "Yes, with appropriate precautions. We adjust each session to the patient’s energy and the oncologist’s advice." },
      { q: "What is the goal of palliative physiotherapy?", a: "Comfort, easier care and helping the patient do the things that matter to them for as long as possible." },
    ],
  }),
];
