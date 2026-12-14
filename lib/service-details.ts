/** Expanded page content for each condition page, keyed by service slug (see lib/services.ts). */
export type ServiceDetail = {
  keywords: string[];
  overview: { h: string; p: string[] }[];
  goals: string[];
  plan: { stage: string; title: string; d: string }[];
  homeTips: string[];
  whenToCall: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "stroke-paralysis-physiotherapy-at-home": {
    keywords: [
      "stroke rehabilitation at home",
      "physiotherapy for paralysis",
      "stroke physiotherapist in Rawalpindi",
      "home physiotherapy in Islamabad for stroke",
      "hemiplegia physiotherapy at home",
    ],
    overview: [
      {
        h: "What happens after a stroke",
        p: [
          "A stroke happens when blood supply to part of the brain is blocked or a blood vessel bursts. The area of brain affected decides which skills are lost. Most often one side of the body becomes weak or paralysed, and the patient may also have trouble with balance, speech, swallowing or sensation. Some patients develop a stiff, tight arm or leg over the following weeks, which is called spasticity.",
          "The brain can partly rewire itself after a stroke, and it does this best when the patient repeats useful movements again and again. That is the basis of stroke rehabilitation. Progress is often quickest in the first three to six months, but many patients keep improving well beyond that with steady practice. Every stroke is different, so the plan is always built around the individual patient and their doctor's advice.",
        ],
      },
      {
        h: "Why stroke rehabilitation at home works well",
        p: [
          "After a stroke, getting a patient into a car, through traffic and into a clinic can be exhausting for everyone. With physiotherapy at home, all of that energy goes into the session itself. Our physiotherapist comes to your house anywhere in Rawalpindi and Islamabad, brings the equipment needed, and works with the patient in their own bed, chair, bathroom and corridor.",
          "Practising in the real home means skills carry over straight into daily life. We can see exactly where the patient struggles, suggest small changes to the furniture or bathroom, and show family members how to help safely. A female physiotherapist is available on request, which many families prefer, and sessions can be arranged at times that suit the household.",
        ],
      },
    ],
    goals: [
      "Move safely in bed and sit up without help",
      "Stand up from a chair and transfer to the toilet or wheelchair",
      "Walk indoors, with or without a stick or walker",
      "Reduce stiffness and protect the weak shoulder from pain",
      "Use the affected hand for simple daily tasks such as eating or dressing",
    ],
    plan: [
      { stage: "Visit 1", title: "Full assessment", d: "We check strength, tone, sensation, balance and how the patient moves, then agree realistic goals with the family." },
      { stage: "Weeks 1-2", title: "Positioning and early movement", d: "Correct positioning, bed mobility, sitting balance and gentle movement of the weak side. Family members learn safe handling." },
      { stage: "Weeks 3-8", title: "Standing and walking", d: "Sit-to-stand practice, weight shifting, balance work and walking training, with arm and hand exercises built into each session." },
      { stage: "Ongoing", title: "Independence and daily life", d: "Harder balance tasks, stairs, outdoor walking and daily activities, with a home programme the patient continues between visits." },
    ],
    homeTips: [
      "Support the weak arm on a pillow when sitting or lying, and never pull the patient up by that arm.",
      "Approach and place everyday items on the weak side to encourage the patient to use and notice it.",
      "Keep floors clear of rugs, wires and clutter, and fit a night light on the route to the bathroom.",
      "Help with the home exercises at the same time each day so they become part of the routine.",
      "Turn a patient who spends long periods in bed every two to three hours to protect the skin.",
    ],
    whenToCall: [
      "New or sudden weakness, numbness, facial drooping or slurred speech: call an ambulance or go to emergency immediately.",
      "A sudden, severe headache, confusion or loss of consciousness.",
      "A swollen, hot, painful calf, or sudden breathlessness or chest pain.",
      "Coughing or choking with food or drink, or a fever with a chesty cough.",
    ],
    faqs: [
      { q: "Can the patient still improve if the stroke was more than a year ago?", a: "Often, yes. Recovery tends to be fastest in the early months, but many patients still gain strength, balance and confidence with regular practice later on. We set goals based on where the patient is now." },
      { q: "Will physiotherapy help a stiff, tight arm after stroke?", a: "Stretching, positioning and active exercises usually help manage spasticity and keep the arm more comfortable. If tightness is severe, we may suggest the family discusses medical options with the doctor." },
      { q: "Do you also treat the shoulder pain that comes after stroke?", a: "Yes. Shoulder pain is common on the weak side. We teach correct positioning and handling and use gentle treatment to keep the joint comfortable and moving." },
      { q: "Can we book a female physiotherapist for a stroke patient?", a: "Yes. A female physiotherapist can be arranged on request for visits across Rawalpindi and Islamabad. Just mention it when you book on WhatsApp." },
    ],
  },

  "bed-bound-patient-physiotherapy-at-home": {
    keywords: [
      "bed-bound patient physiotherapy at home",
      "physiotherapy home service for elderly",
      "home physiotherapy in Islamabad",
      "physiotherapist in Rawalpindi for bedridden patient",
      "bedsore prevention physiotherapy",
    ],
    overview: [
      {
        h: "What long periods in bed do to the body",
        p: [
          "When someone stays in bed for days or weeks, the body changes quickly. Muscles weaken and shrink, joints stiffen, and the skin over the hips, heels and back of the head comes under constant pressure. Breathing becomes shallow, which lets mucus settle in the lungs, and slow blood flow in the legs increases the risk of clots. Elderly patients can lose a great deal of strength in a short time.",
          "These problems can build on each other. Weakness makes moving harder, so the patient moves less, and the cycle continues. Regular, gentle physiotherapy interrupts that cycle. Even small amounts of daily movement, careful positioning and breathing exercises can protect the skin, chest and joints, and make care easier for the family.",
        ],
      },
      {
        h: "Why physiotherapy at home is the practical choice",
        p: [
          "For a patient who cannot leave bed, travelling to a clinic is often simply not possible. Our physiotherapy home service brings treatment to the bedside anywhere in Rawalpindi and Islamabad. The physiotherapist brings the equipment needed for the session and works with the patient's own bed, chair and room layout.",
          "Being at home also means we can train the people who care for the patient every day. Family members and carers learn how to turn, position and transfer the patient without strain on their own backs. Home visits are available 24/7, and a female physiotherapist can attend on request, which many families find more comfortable for close personal care.",
        ],
      },
    ],
    goals: [
      "Prevent bedsores through regular turning and good positioning",
      "Keep joints flexible and prevent painful contractures",
      "Keep the chest clear and reduce the risk of chest infection",
      "Build enough strength to sit up, and where possible stand and walk",
      "Teach carers to move the patient safely and confidently",
    ],
    plan: [
      { stage: "Visit 1", title: "Bedside assessment", d: "We check skin risk, joint range, strength, breathing and the home set-up, then agree a plan with the family." },
      { stage: "Weeks 1-2", title: "Protect and mobilise", d: "Range-of-motion exercises, a turning and positioning schedule, breathing exercises and carer training." },
      { stage: "Weeks 3-6", title: "Sitting and transfers", d: "Sitting on the edge of the bed, building sitting tolerance and, where safe, practising transfers to a chair." },
      { stage: "Ongoing", title: "Maintain and progress", d: "Standing and walking practice if appropriate, or a maintenance routine to keep the patient comfortable and the care manageable." },
    ],
    homeTips: [
      "Change the patient's position at least every two to three hours, day and night.",
      "Check the heels, hips, lower back and elbows daily for redness that does not fade.",
      "Keep sheets dry and free of creases, and use pillows to stop bony areas pressing together.",
      "Sit the patient up for meals and for a while after eating, if the doctor allows.",
      "Bend your knees and keep your back straight when helping the patient, and ask for help with heavy lifts.",
    ],
    whenToCall: [
      "A fever, new cough, fast breathing or worsening breathlessness.",
      "A swollen, red or painful calf.",
      "A broken or blackened area of skin, or a wound that smells or oozes.",
      "Sudden confusion, unusual drowsiness or the patient stopping eating and drinking.",
    ],
    faqs: [
      { q: "How long is each session for a bed-bound patient?", a: "Each session is 50 minutes and costs Rs 3,000. We pace the session to the patient's energy, with rests as needed." },
      { q: "Can you teach us how to turn and change the patient?", a: "Yes. Carer training is a core part of every plan. We show you safe ways to roll, reposition and transfer the patient and check your technique on later visits." },
      { q: "Will an air mattress stop bedsores on its own?", a: "An air mattress helps, but it does not replace regular turning, good positioning, clean dry skin and good nutrition. We advise on all of these together." },
      { q: "Can you come at night or on weekends?", a: "Yes. Home visits are available 24/7, so we can arrange a time that suits the family." },
    ],
  },

  "spinal-cord-injury-physiotherapy-at-home": {
    keywords: [
      "spinal cord injury physiotherapy at home",
      "physiotherapy for paralysis",
      "paraplegia rehabilitation Islamabad",
      "physiotherapist in Rawalpindi for spinal injury",
      "home physiotherapy in Islamabad",
    ],
    overview: [
      {
        h: "Understanding spinal cord injury",
        p: [
          "The spinal cord carries messages between the brain and the body. When it is damaged by a fall, road accident, gunshot, tumour or infection, movement and feeling below the level of injury can be lost or reduced. An injury in the neck may affect the arms, trunk and legs (quadriplegia), while an injury lower down usually affects the trunk and legs (paraplegia).",
          "Injuries are described as complete or incomplete. In an incomplete injury some signals still get through, and the patient may regain more movement over time. Alongside weakness, patients often face spasticity, pressure sores, poor sitting balance, bladder and bowel changes and low blood pressure on sitting up. Rehabilitation aims to make the most of every working muscle and to protect the body from these complications.",
        ],
      },
      {
        h: "Why home-based rehabilitation suits SCI",
        p: [
          "For someone using a wheelchair or confined to bed, getting to a clinic several times a week can be a major effort. Physiotherapy at home removes that barrier, so the patient can keep up the regular sessions that long-term rehabilitation needs. Our physiotherapists visit across Rawalpindi and Islamabad and bring the equipment required for each session.",
          "Training at home is also more useful. We practise transfers from the patient's own bed, wheelchair, car seat and toilet, and look at ramps, doorways and bathroom access. The family learns how to help with stretches, positioning and pressure care, which keeps progress going between visits.",
        ],
      },
    ],
    goals: [
      "Strengthen every muscle that still works, especially the arms and trunk",
      "Improve sitting balance for daily tasks and wheelchair use",
      "Transfer safely between bed, wheelchair, toilet and car",
      "Prevent contractures and pressure sores",
      "Stand or walk with aids, where the level of injury allows",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment and precautions", d: "We assess strength, sensation, tone, skin and current function, and review any spinal precautions from the surgeon or doctor." },
      { stage: "Weeks 1-4", title: "Foundations", d: "Stretching, strengthening, sitting balance and pressure-relief techniques, with family taught to help daily." },
      { stage: "Months 2-3", title: "Function and transfers", d: "Transfer training, wheelchair skills and, where appropriate, supported standing with frames or braces." },
      { stage: "Ongoing", title: "Long-term independence", d: "Progressing strength and fitness, refining daily routines and adjusting the programme as needs change." },
    ],
    homeTips: [
      "Relieve pressure in the wheelchair every 15 to 30 minutes by leaning forward or side to side, as taught.",
      "Check the skin daily, using a mirror for areas the patient cannot see.",
      "Do the prescribed stretches every day to keep the hips, knees and ankles from tightening.",
      "Sit up slowly in stages if the patient feels dizzy or light-headed.",
      "Keep the wheelchair cushion correctly inflated or positioned, and check it regularly.",
    ],
    whenToCall: [
      "A pounding headache, flushing, sweating above the injury or blurred vision in a neck or upper-back injury, which may be autonomic dysreflexia: seek urgent medical help.",
      "A swollen, hot or red leg, or sudden breathlessness.",
      "Fever, cloudy or smelly urine, or other signs of infection.",
      "New loss of movement or sensation, or a new or worsening pressure sore.",
    ],
    faqs: [
      { q: "Will the patient walk again?", a: "It depends on the level and completeness of the injury, which your doctor is best placed to explain. Our aim is to make the most of the function the patient has, whether that means walking with aids or being fully independent in a wheelchair." },
      { q: "Can you help with wheelchair choice and setup?", a: "Yes. We can advise on wheelchair size, cushion and posture and how they affect comfort and skin, so you can make an informed choice with your supplier." },
      { q: "How do we manage muscle spasms at home?", a: "Regular stretching, good positioning and staying active often help. Tell us and your doctor if spasms become stronger, as this can sometimes point to an infection or skin problem." },
      { q: "Is physiotherapy safe soon after spinal surgery?", a: "Yes, when it follows the surgeon's instructions. We check your precautions, such as brace wear and movement limits, before starting." },
    ],
  },

  "parkinsons-neurological-physiotherapy-at-home": {
    keywords: [
      "Parkinson's physiotherapy at home",
      "neurological physiotherapy Islamabad",
      "physiotherapist in Rawalpindi for Parkinson's",
      "multiple sclerosis physiotherapy at home",
      "fall prevention exercises Parkinson's",
    ],
    overview: [
      {
        h: "How Parkinson's and neurological conditions affect movement",
        p: [
          "Parkinson's disease affects the parts of the brain that control smooth movement. Common signs include slowness, stiffness, tremor, a stooped posture, small shuffling steps and episodes of freezing where the feet seem stuck to the floor. Balance often worsens over time, which raises the risk of falls. Other conditions such as multiple sclerosis, peripheral neuropathy and motor neurone disease affect strength, sensation and coordination in different ways.",
          "Many of these conditions change gradually, so the aim of physiotherapy is to keep the patient as active, steady and independent as possible for as long as possible. Exercise works best when it is regular, specific and adapted as the condition changes. Physiotherapy works alongside the medicines and advice from your neurologist.",
        ],
      },
      {
        h: "Why treatment at home makes a difference",
        p: [
          "Freezing and falls often happen in particular places: doorways, narrow corridors, turning near the bed or getting off the toilet. With physiotherapy at home, we can work on these exact situations in the patient's own house and find cues and strategies that work there.",
          "Home visits also save patients from tiring journeys, which matters when energy and medication timing vary through the day. We can schedule sessions for when the patient moves best. Our physiotherapists cover Rawalpindi and Islamabad, bring the necessary equipment, and can send a female physiotherapist on request.",
        ],
      },
    ],
    goals: [
      "Walk with longer, more confident steps",
      "Reduce freezing episodes with practical cueing strategies",
      "Improve balance and lower the risk of falls",
      "Keep the trunk and limbs flexible and posture upright",
      "Stay independent in daily activities such as dressing and turning in bed",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment at home", d: "We assess walking, balance, posture, strength and transfers, and look at the home for trip and freezing hotspots." },
      { stage: "Weeks 1-3", title: "Strategies and routine", d: "Cueing techniques, posture and flexibility work, and a simple daily exercise routine the patient can follow." },
      { stage: "Weeks 4-8", title: "Balance and strength", d: "Progressive balance, strength and walking practice, including turning, doorways and getting up from the floor." },
      { stage: "Ongoing", title: "Staying active", d: "Regular review visits to update exercises as needs change, plus advice for the family on safe support." },
    ],
    homeTips: [
      "Encourage daily exercise, ideally at the time the medicines work best.",
      "Use a rhythm such as counting aloud or stepping over lines on the floor if freezing happens.",
      "Clear walkways, remove loose rugs and add grab rails in the bathroom.",
      "Encourage wide, slow turns rather than pivoting on the spot.",
      "Choose firm, well-fitting shoes and avoid loose slippers.",
    ],
    whenToCall: [
      "A fall with a head injury, severe pain or inability to get up.",
      "Sudden worsening of movement, confusion or hallucinations, which may be linked to illness or medication.",
      "Choking, coughing on food or drink, or new problems swallowing.",
      "Fever with breathlessness or a chesty cough.",
    ],
    faqs: [
      { q: "Is it better to exercise before or after taking Parkinson's medicine?", a: "Most patients move best when their medicine is working well. We usually plan sessions and home exercises for those times, so they can get the most from them." },
      { q: "Can physiotherapy help with tremor?", a: "Physiotherapy does not stop tremor, but it can improve control during tasks, balance and confidence. Medication for tremor is a matter for your neurologist." },
      { q: "Do you treat multiple sclerosis at home as well?", a: "Yes. We tailor sessions for MS around fatigue and heat sensitivity, focusing on strength, balance, walking and energy management." },
      { q: "What should we do if the patient freezes in a doorway?", a: "Stay calm, avoid pulling them, and use a cue such as counting, a rhythm, or asking them to step over an imagined line. We will teach cues that work for your family member." },
    ],
  },

  "knee-hip-replacement-physiotherapy-at-home": {
    keywords: [
      "knee replacement physiotherapy at home",
      "hip replacement rehabilitation at home",
      "knee pain exercises physiotherapy",
      "physiotherapist in Islamabad after surgery",
      "physiotherapy home service Rawalpindi",
    ],
    overview: [
      {
        h: "What recovery after joint replacement involves",
        p: [
          "A total knee or hip replacement replaces a worn, painful joint with an artificial one. The operation removes the damaged surfaces, but the muscles around the joint are often weak from years of pain, and the new joint will be swollen and stiff at first. How well the knee bends and straightens, or how steadily the hip supports you, depends a great deal on the rehabilitation that follows.",
          "The first six weeks are especially important. Knee patients need to work steadily on bending and fully straightening the knee before scar tissue makes it harder. Hip patients need to follow any movement precautions their surgeon gives while rebuilding strength and walking pattern. Your physiotherapist follows your surgeon's protocol throughout.",
        ],
      },
      {
        h: "Why physiotherapy at home after surgery makes sense",
        p: [
          "In the early weeks, getting into a car, climbing in and out, and walking through a clinic on crutches is tiring and carries a real risk of falling. Physiotherapy at home avoids all of that. Our physiotherapist comes to you anywhere in Rawalpindi and Islamabad, bringing the equipment needed for exercises and walking practice.",
          "Home sessions also let us train the exact tasks you need: getting on and off your own bed, using your toilet and stairs, and moving around your rooms with a walker or stick. Knee pain exercises and walking practice can then be done correctly between visits, which is where much of the progress is made.",
        ],
      },
    ],
    goals: [
      "Fully straighten the knee and steadily improve how far it bends",
      "Reduce swelling and pain after surgery",
      "Strengthen the thigh, hip and calf muscles",
      "Progress from a walker to a stick to walking without support",
      "Manage stairs, the toilet, bed and car safely",
    ],
    plan: [
      { stage: "Visit 1", title: "Post-discharge assessment", d: "We check the wound area, swelling, range of motion and walking, review the surgeon's instructions and set out a home exercise plan." },
      { stage: "Weeks 1-2", title: "Movement and swelling control", d: "Bending and straightening exercises, ice and elevation advice, gentle strengthening and safe walking with a walker." },
      { stage: "Weeks 3-6", title: "Strength and walking", d: "Progressive strengthening, balance work, stair practice and moving towards a stick as strength allows." },
      { stage: "Weeks 6-12", title: "Back to normal life", d: "Walking further without support, harder strength and balance exercises, and advice on returning to daily activities." },
    ],
    homeTips: [
      "Do the exercises little and often through the day, as shown, rather than all at once.",
      "Avoid putting a pillow under the knee at rest, as it can stop the knee straightening fully.",
      "Use ice packs wrapped in a cloth and raise the leg to help with swelling.",
      "Follow any hip precautions from your surgeon, such as avoiding low chairs and crossing the legs.",
      "Keep the walker or crutches within reach and wear firm, closed shoes.",
    ],
    whenToCall: [
      "Increasing redness, heat, discharge or a bad smell from the wound, or fever.",
      "A swollen, tender calf or sudden breathlessness or chest pain.",
      "A sudden increase in pain, a clunk, or the leg suddenly looking shorter or turned out after a hip replacement.",
      "Being unable to put any weight on the leg when you could before.",
    ],
    faqs: [
      { q: "How far should my knee bend after a knee replacement?", a: "Most daily activities need a good amount of bend, and your surgeon may give you a target. We measure progress at each visit and adjust exercises to keep it improving." },
      { q: "Is it normal for the knee to stay swollen for weeks?", a: "Yes, some swelling often lasts several weeks or even months. Exercise, elevation and ice help. Sudden or painful swelling should be checked by your doctor." },
      { q: "When can I climb stairs at home?", a: "Usually within the first days or weeks, using the rule 'up with the good leg, down with the operated leg' and a handrail. We practise this with you on your own stairs." },
      { q: "Do you also help before surgery?", a: "Yes. Pre-operative exercises and home preparation can make the first weeks after surgery easier. Ask about this when you book." },
    ],
  },

  "fracture-rehabilitation-at-home": {
    keywords: [
      "fracture rehabilitation at home",
      "physiotherapy after plaster cast",
      "physiotherapist in Rawalpindi for fracture",
      "physiotherapy at home after fracture surgery",
      "home physiotherapy in Islamabad",
    ],
    overview: [
      {
        h: "Why joints stiffen after a fracture",
        p: [
          "When a bone breaks, it needs to be held still to heal, either in a plaster cast or splint, or with plates, screws or rods fixed during surgery. During that time the nearby joints are not moving and the muscles are not working. When the cast comes off, the joint is often stiff and swollen, the muscles are weak, and the limb may feel unfamiliar or fragile.",
          "This is normal, but it does not always resolve on its own. Without guided exercise, some patients are left with a stiff wrist, ankle or shoulder for a long time. Physiotherapy restores movement and strength step by step, while respecting how much load the healing bone can take at each stage.",
        ],
      },
      {
        h: "The advantages of home-based fracture rehab",
        p: [
          "After a leg, ankle or hip fracture, getting to appointments on crutches or in a wheelchair is difficult and risky. Physiotherapy at home means treatment comes to you, so you can start promptly and keep up regular sessions. Our physiotherapists visit across Rawalpindi and Islamabad and bring the equipment needed.",
          "At home we can also practise the movements that matter in your daily life, such as climbing your stairs, getting into bed and moving around the kitchen. We follow the weight-bearing and movement limits set by your orthopaedic surgeon and adjust the plan as your follow-up X-rays allow more activity.",
        ],
      },
    ],
    goals: [
      "Regain full or near-full movement in the stiff joint",
      "Reduce swelling and discomfort",
      "Rebuild muscle strength around the fracture",
      "Walk normally again without a limp or aids, for leg fractures",
      "Return confidently to work, housework and daily activities",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment", d: "We assess movement, strength, swelling and function, and review your surgeon's instructions on weight-bearing and restrictions." },
      { stage: "Weeks 1-2", title: "Movement first", d: "Gentle joint mobilisation, range-of-motion exercises and swelling control, with a simple daily home programme." },
      { stage: "Weeks 3-6", title: "Strength and load", d: "Progressive strengthening and, for leg fractures, increasing weight-bearing and walking practice as allowed." },
      { stage: "Ongoing", title: "Full function", d: "Balance, stairs, grip or reaching tasks and a gradual return to normal activities and work." },
    ],
    homeTips: [
      "Follow the weight-bearing instructions from your surgeon exactly until they are changed.",
      "Raise a swollen hand or foot above heart level when resting.",
      "Do the home exercises several times a day, little and often.",
      "Use crutches or a walker as instructed and keep floors dry and clear.",
      "Expect some discomfort with exercise, but stop and report sharp or increasing pain.",
    ],
    whenToCall: [
      "Numbness, pins and needles, coldness or colour change in the fingers or toes.",
      "A swollen, painful calf, or sudden breathlessness or chest pain.",
      "Fever, or redness, discharge or a bad smell from a surgical wound.",
      "A new deformity, a sudden increase in pain or a feeling that something has given way.",
    ],
    faqs: [
      { q: "How long does it take to get movement back after a cast?", a: "It varies with the bone, the joint and how long the cast was on. Many people see steady progress over several weeks with regular exercise. Your physiotherapist will give you a realistic picture after the assessment." },
      { q: "Can physiotherapy start while I am still in a cast?", a: "Often, yes. We can work on the joints above and below the cast and keep the rest of the body strong, as long as your doctor agrees." },
      { q: "Do the metal plates or screws limit my exercises?", a: "Not usually once the surgeon is happy with healing. We follow their guidance on load and movement, and progress exercises as the bone heals." },
      { q: "Why does my ankle swell more in the evening?", a: "Swelling often builds up through the day after a fracture. Raising the leg, regular ankle movements and gradual strengthening usually help it settle over time." },
    ],
  },

  "post-icu-hospitalization-recovery-at-home": {
    keywords: [
      "post-ICU rehabilitation at home",
      "physiotherapy after hospital discharge",
      "physiotherapy at home Islamabad",
      "physiotherapist in Rawalpindi after ICU",
      "chest physiotherapy after hospital stay",
    ],
    overview: [
      {
        h: "Why patients come home so weak after ICU",
        p: [
          "Time in intensive care or a long hospital admission takes a heavy toll on the body. Lying in bed while seriously ill leads to rapid muscle loss, especially in the legs. Many patients also come home breathless, easily tired, unsteady on their feet and slow to recover their appetite and sleep. Some have weak voices or swallowing problems after a breathing tube, and some feel low, anxious or confused for a while.",
          "This is sometimes called post-intensive care syndrome. It is common, and recovery is often gradual over weeks to months. A structured, carefully paced rehabilitation plan helps patients rebuild strength and stamina safely, without pushing so hard that they become exhausted or unwell.",
        ],
      },
      {
        h: "Why recovery at home is easier and safer",
        p: [
          "Soon after discharge, many patients are too weak to travel to a clinic, and families are anxious about moving them. Physiotherapy at home lets rehabilitation start straight away, in a familiar and less tiring setting. Our physiotherapists cover Rawalpindi and Islamabad, bring equipment such as a pulse oximeter, and monitor how the patient copes through each session.",
          "At home we also focus on the tasks that matter most: getting out of bed, walking to the bathroom, washing and climbing stairs. We guide the family on safe help, pacing and when to rest. Visits are available 24/7, and a female physiotherapist can be arranged on request.",
        ],
      },
    ],
    goals: [
      "Rebuild leg and arm strength lost during the hospital stay",
      "Improve breathing and keep the chest clear",
      "Get in and out of bed and stand up without help",
      "Walk around the home safely, then further",
      "Increase daily stamina with good pacing",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment and safety check", d: "We review the discharge notes, check breathing, oxygen levels, strength and mobility, and assess fall risk in the home." },
      { stage: "Weeks 1-2", title: "Breathing and basic mobility", d: "Breathing and chest clearance exercises, bed exercises, sitting balance and short supported walks." },
      { stage: "Weeks 3-6", title: "Building strength", d: "Progressive strengthening, sit-to-stand practice, longer walks and stairs, with careful monitoring." },
      { stage: "Ongoing", title: "Stamina and independence", d: "Building up daily activity, outdoor walking and a home exercise plan to continue recovery." },
    ],
    homeTips: [
      "Spread activity through the day and rest before getting too tired.",
      "Encourage the patient to sit out of bed for meals when able.",
      "Keep a chair near the bathroom and kitchen for rests.",
      "Follow the doctor's advice on diet and fluids, as good nutrition supports muscle recovery.",
      "Keep a simple diary of walks and exercises so progress is easy to see.",
    ],
    whenToCall: [
      "Breathlessness that is worse than usual or does not settle with rest, or oxygen levels dropping below the target set by the doctor.",
      "Chest pain, a racing heartbeat or fainting.",
      "Fever, a new cough or signs of a wound infection.",
      "New confusion, severe drowsiness or a swollen, painful leg.",
    ],
    faqs: [
      { q: "Can you treat a patient who is still on home oxygen?", a: "Yes. We work within the oxygen prescription and monitor oxygen levels throughout the session, adjusting the exercise as needed." },
      { q: "How long does recovery after ICU take?", a: "It varies a lot. Some patients improve within weeks, while others take several months. Recovery is often gradual, and steady rehabilitation helps. Your doctor can advise on the medical side." },
      { q: "The patient feels low and tired all the time. Is that normal?", a: "Fatigue and low mood are common after ICU. Pacing and gentle, regular activity usually help. Let the doctor know if mood problems are severe or not improving." },
      { q: "What equipment do you bring?", a: "We bring what is needed for the session, such as exercise equipment and a pulse oximeter, and will advise if a walker, commode or other aid would help." },
    ],
  },

  "back-pain-neck-pain-sciatica-treatment-at-home": {
    keywords: [
      "physiotherapy for back pain",
      "physiotherapy exercises for lower back pain",
      "sciatica treatment at home",
      "neck pain physiotherapist in Islamabad",
      "physiotherapist in Rawalpindi for back pain",
      "physiotherapy at home for back pain",
    ],
    overview: [
      {
        h: "Common causes of back pain, neck pain and sciatica",
        p: [
          "Most back and neck pain comes from the muscles, joints, ligaments and discs of the spine. Common triggers include lifting awkwardly, long hours sitting at a desk or driving, poor sleeping posture, stress and sudden twisting. A disc bulge can press on a nerve root, causing sciatica: pain, tingling or numbness that travels down the buttock and leg. Neck problems can similarly send pain into the shoulder and arm.",
          "Although an acute flare-up can be very painful, most episodes are not caused by serious damage, and many settle over days to weeks with the right care. Physiotherapy for back pain aims to calm the pain, restore movement and strength, and reduce the chance of the problem returning.",
        ],
      },
      {
        h: "Why home treatment helps during a flare-up",
        p: [
          "When back pain or sciatica is at its worst, sitting in a car or a waiting room can make it much worse. With physiotherapy at home, treatment comes to you, and you can be treated lying or standing in whatever position is most comfortable. Our physiotherapists visit across Rawalpindi and Islamabad and bring the equipment needed, including electrotherapy where appropriate.",
          "Seeing how you sit, work, sleep and lift at home also helps us give advice that fits your real day. We can check your chair, desk set-up and mattress, then teach physiotherapy exercises for lower back pain or neck pain that you can do in your own space between visits.",
        ],
      },
    ],
    goals: [
      "Reduce pain and muscle spasm quickly",
      "Ease leg or arm pain from an irritated nerve",
      "Restore normal bending, turning and walking",
      "Strengthen the core and postural muscles",
      "Learn habits and exercises that help prevent future flare-ups",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment and relief", d: "We assess the source of pain, screen for warning signs and start pain-relief treatment, with advice on positions that ease it." },
      { stage: "Week 1", title: "Calm the flare-up", d: "Manual therapy, heat or cold, electrotherapy where useful and gentle movement or nerve-gliding exercises." },
      { stage: "Weeks 2-4", title: "Restore movement", d: "Progressive mobility and strengthening exercises, plus posture and workstation advice." },
      { stage: "Ongoing", title: "Prevent the next episode", d: "Core strength, lifting technique and a short daily routine to keep the back or neck healthy." },
    ],
    homeTips: [
      "Keep gently active within comfort, as long bed rest often slows recovery.",
      "Change position every 30 to 45 minutes when sitting for long periods.",
      "Use a warm pack on tight muscles, or a cold pack wrapped in cloth in the first day or two if it helps more.",
      "Bend your knees and keep loads close to your body when lifting.",
      "Sleep on your side with a pillow between the knees, or on your back with a pillow under the knees.",
    ],
    whenToCall: [
      "Numbness around the groin, buttocks or genitals, or new problems controlling the bladder or bowel: seek emergency care.",
      "Weakness in the leg or foot that is getting worse, or a foot that drops when walking.",
      "Back pain with fever, unexplained weight loss, a history of cancer, or after a significant fall or accident.",
      "Severe pain that does not ease at all with rest or in any position, especially at night.",
    ],
    faqs: [
      { q: "Do I need an MRI before starting physiotherapy?", a: "Not usually. Most back and neck pain can be assessed clinically. We will advise you to see your doctor if we find signs that a scan or medical review is needed." },
      { q: "How many sessions does a back pain flare-up typically need?", a: "Many acute flare-ups improve over a few sessions combined with home exercises, but it depends on the cause and how long the problem has been there. We will give you an estimate after the first visit." },
      { q: "Can physiotherapy help a disc bulge without surgery?", a: "Many people with a disc bulge improve with physiotherapy and time. Your doctor or surgeon will advise if surgery needs to be considered." },
      { q: "Can I book a female physiotherapist for back or neck pain?", a: "Yes. A female physiotherapist can be arranged on request for home visits in Rawalpindi and Islamabad." },
    ],
  },

  "osteoarthritis-fall-prevention-physiotherapy-at-home": {
    keywords: [
      "knee pain exercises physiotherapy",
      "osteoarthritis physiotherapy at home",
      "fall prevention for elderly Islamabad",
      "physiotherapist in Rawalpindi for knee pain",
      "physiotherapy home service for elderly",
    ],
    overview: [
      {
        h: "Osteoarthritis, frailty and the risk of falls",
        p: [
          "Osteoarthritis is wear and change in the joint cartilage and bone, most often in the knees, hips, hands and spine. It causes pain, stiffness after rest, swelling and sometimes a grinding feeling. Many people start to move less because of pain, which weakens the muscles that protect the joint and can make the pain worse over time.",
          "In older people, weak legs, stiff joints, slower reactions, poor eyesight and some medicines all add up to a higher risk of falling. A fall can lead to fractures, loss of confidence and loss of independence. The good news is that strength and balance can improve at any age with the right exercise.",
        ],
      },
      {
        h: "Why home physiotherapy suits older adults",
        p: [
          "For elderly patients with painful knees, travelling to a clinic can be the hardest part of treatment. Our physiotherapy home service brings care to the house anywhere in Rawalpindi and Islamabad, with the equipment needed for each session.",
          "Seeing the home lets us spot real fall risks: loose rugs, poor lighting, a slippery bathroom, a bed that is too low or high. We can check the walking stick or walker, practise getting up from the patient's own chair and toilet, and teach knee pain exercises that fit easily into the day. Family members can join in and learn how to help.",
        ],
      },
    ],
    goals: [
      "Reduce joint pain and morning stiffness",
      "Strengthen the thigh and hip muscles that support the knees and hips",
      "Improve balance and lower the risk of falls",
      "Walk further and more confidently, with the right aid if needed",
      "Make the home safer and keep daily independence",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment and home check", d: "We assess pain, joint movement, strength, balance and walking, and check the home for fall hazards." },
      { stage: "Weeks 1-2", title: "Pain relief and simple exercises", d: "Manual therapy and electrotherapy where helpful, gentle strengthening and a short daily exercise routine." },
      { stage: "Weeks 3-8", title: "Strength and balance", d: "Progressive leg strengthening, balance training and walking practice, plus walking aid adjustments." },
      { stage: "Ongoing", title: "Staying strong", d: "Occasional review visits to progress exercises and keep the patient active and steady." },
    ],
    homeTips: [
      "Remove loose rugs and clutter, and keep walkways well lit, especially at night.",
      "Fit grab rails or a raised seat in the bathroom if getting up is difficult.",
      "Encourage short, regular walks rather than long periods of sitting.",
      "Check that the walking stick is the right height and the rubber tip is not worn.",
      "Choose firm, closed shoes with a good grip instead of loose slippers.",
    ],
    whenToCall: [
      "A fall with head injury, severe pain, or inability to stand or bear weight.",
      "A joint that suddenly becomes hot, red and very swollen, especially with fever.",
      "Sudden dizziness, fainting or new confusion.",
      "A swollen, painful calf or sudden breathlessness.",
    ],
    faqs: [
      { q: "Will exercise wear out my arthritic knee faster?", a: "No. The right exercises strengthen the muscles that protect the joint and often reduce pain. We choose exercises suited to your knees and progress them gradually." },
      { q: "Can physiotherapy help me avoid knee replacement surgery?", a: "For many people, exercise and physiotherapy improve pain and function enough to delay or avoid surgery. Whether surgery is needed is a decision for you and your orthopaedic surgeon." },
      { q: "My mother is afraid of falling again. Can you help with that?", a: "Yes. Fear of falling is common after a fall. Building strength, practising balance and learning how to get up from the floor safely all help rebuild confidence." },
      { q: "Do we need to buy any equipment?", a: "Usually not much. We bring what is needed for sessions and may suggest simple, low-cost items such as a resistance band, a stick of the right height or a bathroom rail." },
    ],
  },

  "frozen-shoulder-joint-stiffness-treatment-at-home": {
    keywords: [
      "frozen shoulder physiotherapy treatment",
      "frozen shoulder treatment at home",
      "physiotherapist in Islamabad for shoulder pain",
      "physiotherapist in Rawalpindi for frozen shoulder",
      "adhesive capsulitis exercises",
    ],
    overview: [
      {
        h: "Common causes and signs of frozen shoulder",
        p: [
          "In frozen shoulder, the capsule around the shoulder joint becomes inflamed, thickened and tight. It often starts with pain that is worse at night and on certain movements, followed by increasing stiffness. Reaching overhead, putting a hand behind the back, fastening clothes and combing hair become difficult. It is more common between the ages of 40 and 60, in women, and in people with diabetes or thyroid problems.",
          "Frozen shoulder often passes through stages: a painful freezing phase, a stiff frozen phase and a slow thawing phase. It can also follow an injury, surgery or a period of keeping the arm still. Other joints, such as the elbow, wrist or knee, can become severely stiff after injury or immobilisation, and respond to a similar approach.",
        ],
      },
      {
        h: "Why frozen shoulder physiotherapy treatment at home works well",
        p: [
          "Frozen shoulder needs regular, consistent treatment over weeks, and it is easy to drop out of clinic visits when the shoulder is painful and travelling is a hassle. Physiotherapy at home makes it simple to keep going. Our physiotherapists cover Rawalpindi and Islamabad and bring the electrotherapy and exercise equipment needed.",
          "At home, we can adapt stretches to what you have: a door frame, a towel, a stick or a table. We also look at sleeping positions and daily tasks that aggravate the pain. A female physiotherapist is available on request, which many women prefer for shoulder treatment.",
        ],
      },
    ],
    goals: [
      "Reduce shoulder pain, especially at night",
      "Restore overhead reaching and reaching behind the back",
      "Dress, wash and comb hair without difficulty",
      "Strengthen the shoulder as movement returns",
      "Sleep more comfortably",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment", d: "We measure shoulder movement and pain, identify the stage of the condition and start pain relief with a simple home stretch plan." },
      { stage: "Weeks 1-3", title: "Ease the pain", d: "Pain relief with heat and electrotherapy, gentle mobilisation and comfortable range-of-motion exercises." },
      { stage: "Weeks 4-10", title: "Restore movement", d: "Progressive joint mobilisation and stretching as pain allows, steadily increasing reach." },
      { stage: "Ongoing", title: "Strength and function", d: "Shoulder strengthening and practice of everyday tasks, with a maintenance routine to keep movement." },
    ],
    homeTips: [
      "Do your stretches little and often, several short sessions a day rather than one long one.",
      "Apply warmth before stretching to help the shoulder relax.",
      "Keep using the arm for light daily tasks within comfort rather than resting it completely.",
      "Sleep with a pillow supporting the painful arm, and avoid lying on that side if it hurts.",
      "If you have diabetes, keep your blood sugar well controlled as your doctor advises.",
    ],
    whenToCall: [
      "Shoulder or arm pain with chest pain, breathlessness or sweating: seek emergency help, as this can be heart-related.",
      "Sudden loss of the ability to lift the arm after an injury or fall.",
      "A hot, red, swollen joint or fever.",
      "Numbness, tingling or weakness spreading into the arm or hand.",
    ],
    faqs: [
      { q: "Is frozen shoulder related to diabetes?", a: "People with diabetes are more likely to develop frozen shoulder and it can take longer to settle. Good blood sugar control and regular physiotherapy both help." },
      { q: "Should I stop moving my shoulder if it hurts?", a: "No. Complete rest usually makes stiffness worse. Gentle, regular movement within comfort is better, and we will show you how far to go." },
      { q: "Can both shoulders get frozen?", a: "It is possible for the other shoulder to be affected later, though it does not happen to everyone. Staying active and starting treatment early if symptoms appear helps." },
      { q: "What if physiotherapy alone is not enough?", a: "Your doctor may discuss options such as an injection to ease pain. Physiotherapy usually continues alongside these to restore movement." },
    ],
  },

  "bells-palsy-physiotherapy-at-home": {
    keywords: [
      "bell's palsy physiotherapy treatment",
      "facial paralysis physiotherapy at home",
      "bell's palsy exercises",
      "physiotherapist in Islamabad for bell's palsy",
      "female physiotherapist for facial palsy",
    ],
    overview: [
      {
        h: "Common causes and signs of Bell's palsy",
        p: [
          "Bell's palsy is a sudden weakness of the muscles on one side of the face, caused by irritation and swelling of the facial nerve. It often appears over a day or two. The person may notice a drooping mouth, difficulty closing the eye, drooling, trouble with eating and drinking, changes in taste, or sensitivity to sound on that side. The exact cause is not always known, but viral infection is thought to play a role.",
          "Sudden facial weakness can also be caused by a stroke, so it is important that a doctor assesses it first. Once Bell's palsy is diagnosed, the doctor may prescribe medicine. Physiotherapy then helps the face recover movement and symmetry and reduces the risk of unwanted tightness or linked movements later.",
        ],
      },
      {
        h: "Why Bell's palsy physiotherapy treatment at home helps",
        p: [
          "Many patients feel self-conscious about how their face looks and would rather not sit in a clinic waiting room. Physiotherapy at home allows treatment in privacy and comfort. Our physiotherapists visit across Rawalpindi and Islamabad, and a female physiotherapist can attend on request.",
          "Facial exercises need to be done correctly and gently, usually in front of a mirror, several times a day. At home we can set up a simple routine that fits your day, check your technique and adjust exercises as the face recovers, so you avoid overworking the muscles.",
        ],
      },
    ],
    goals: [
      "Protect the eye until it can close fully",
      "Regain movement for smiling, raising the eyebrow and closing the eye",
      "Improve facial symmetry at rest and during expression",
      "Eat, drink and speak more easily",
      "Avoid unwanted tightness and linked movements during recovery",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment", d: "We grade facial movement on each side, check eye closure and eating, and give eye-care and home exercise advice." },
      { stage: "Weeks 1-3", title: "Gentle activation", d: "Facial massage, gentle assisted movements and electrical stimulation where appropriate, with mirror exercises at home." },
      { stage: "Weeks 4-8", title: "Control and symmetry", d: "Slow, controlled facial movements focusing on symmetry and avoiding overuse of the strong side." },
      { stage: "Ongoing", title: "Refining recovery", d: "Stretching and relaxation for any tightness, and practice of natural expressions until recovery settles." },
    ],
    homeTips: [
      "Protect the eye as your doctor advises, for example with eye drops and taping or a patch at night.",
      "Do the mirror exercises slowly and gently, a few times a day, rather than forcefully.",
      "Massage the affected side of the face gently in upward strokes as shown.",
      "Eat on the stronger side and check the mouth for trapped food after meals.",
      "Protect the face from cold wind with a scarf when going out.",
    ],
    whenToCall: [
      "Facial weakness along with weakness of an arm or leg, slurred speech or confusion: call an ambulance, as this may be a stroke.",
      "A red, painful or watering eye, or changes in vision.",
      "Weakness on both sides of the face, or weakness that keeps getting worse after the first few days.",
      "Severe ear pain, rash or blisters around the ear, or high fever.",
    ],
    faqs: [
      { q: "Should I chew gum or make big faces to speed recovery?", a: "No. Forceful exercises can encourage unwanted linked movements. Slow, gentle and controlled movements in front of a mirror are usually better." },
      { q: "Is electrical stimulation always used for Bell's palsy?", a: "Not always. It is used where appropriate, depending on the stage and the patient. Exercises and massage are the main part of treatment." },
      { q: "Why does my eye water or feel dry?", a: "When the eyelid does not close properly, the eye can dry out or water. Follow your doctor's eye-care advice closely, as protecting the eye is very important." },
      { q: "Can a female physiotherapist do facial therapy at home?", a: "Yes. A female physiotherapist can be arranged on request for visits in Rawalpindi and Islamabad." },
    ],
  },

  "chest-physiotherapy-copd-at-home": {
    keywords: [
      "chest physiotherapy",
      "chest physiotherapy at home",
      "COPD physiotherapy Islamabad",
      "physiotherapist in Rawalpindi for chest",
      "breathing exercises after pneumonia",
    ],
    overview: [
      {
        h: "How COPD and pneumonia affect breathing",
        p: [
          "COPD, which includes chronic bronchitis and emphysema, narrows the airways and damages the lungs over time. It is often linked to smoking or long exposure to smoke and dust. Patients may have a long-term cough, sticky mucus, wheezing and breathlessness that limits walking and daily tasks. Flare-ups, often triggered by infections, can make things much worse for a while.",
          "After pneumonia, many patients are left with mucus in the chest, weak breathing muscles and low stamina. Bed-bound and elderly patients are also at risk of chest infections because they breathe shallowly and cough weakly. Chest physiotherapy helps clear secretions, teaches better breathing control and gradually builds the fitness needed for daily life.",
        ],
      },
      {
        h: "Why chest physiotherapy at home is a good fit",
        p: [
          "Breathless patients find travelling exhausting, and during a flare-up or after pneumonia they may not be fit to go out at all. Chest physiotherapy at home brings treatment to the patient, who can be positioned comfortably in their own bed. Home visits run 24/7 across Rawalpindi and Islamabad, and our physiotherapists bring the equipment needed, including a pulse oximeter for monitoring.",
          "At home, we can also teach the family how to help with positioning, assisted coughing and pacing, and look at how the patient manages stairs, bathing and dressing. Small changes in daily routine can make a big difference to breathlessness.",
        ],
      },
    ],
    goals: [
      "Clear mucus from the chest more easily",
      "Control breathlessness with breathing techniques",
      "Improve stamina for walking and daily tasks",
      "Reduce the risk of chest infections in bed-bound patients",
      "Help the patient and family manage flare-ups with confidence",
    ],
    plan: [
      { stage: "Visit 1", title: "Respiratory assessment", d: "We assess breathing pattern, chest sounds, cough, oxygen levels and exercise tolerance, and review the doctor's treatment plan." },
      { stage: "Week 1", title: "Clear the chest", d: "Airway clearance techniques, positioning, assisted coughing and breathing control, often with frequent sessions." },
      { stage: "Weeks 2-6", title: "Build stamina", d: "Gradual walking and strengthening exercises with breathing control and oxygen monitoring." },
      { stage: "Ongoing", title: "Self-management", d: "A daily breathing and exercise routine, energy-saving tips and a plan for what to do during a flare-up." },
    ],
    homeTips: [
      "Practise the breathing and clearance techniques daily, not just when the chest feels bad.",
      "Use inhalers exactly as prescribed, and ask the doctor or pharmacist to check your technique.",
      "Keep the home free of smoke, including from cigarettes, incense and stoves.",
      "Sit upright or lean forward with arms supported when breathless.",
      "Drink enough fluids, unless the doctor has said otherwise, to keep mucus thinner.",
    ],
    whenToCall: [
      "Severe breathlessness, blue lips, or breathlessness at rest that is much worse than usual: seek emergency help.",
      "Oxygen saturation below the level your doctor has set for you.",
      "Fever, or a change in the colour or amount of mucus, or coughing up blood.",
      "New confusion, extreme drowsiness or chest pain.",
    ],
    faqs: [
      { q: "Can chest physiotherapy be done for a patient on oxygen?", a: "Yes. We follow the oxygen prescription and monitor oxygen levels throughout the session." },
      { q: "Is chest physiotherapy useful for babies or children?", a: "Chest physiotherapy techniques can be adapted for children when a doctor recommends it. Please tell us the child's age and condition when you book so we can plan the visit." },
      { q: "Will exercise make my breathlessness worse?", a: "Some breathlessness with exercise is expected and safe, but it should settle with rest. We start gently, monitor you closely and teach breathing control so exercise feels more manageable." },
      { q: "Can you come urgently when the chest gets worse?", a: "Home visits are available 24/7. If breathing is severely difficult, however, call emergency services or go to hospital first." },
    ],
  },

  "pediatric-physiotherapy-cerebral-palsy-at-home": {
    keywords: [
      "cerebral palsy physiotherapy at home",
      "pediatric physiotherapist in Islamabad",
      "delayed milestones physiotherapy",
      "child physiotherapist in Rawalpindi",
      "physiotherapy home service for children",
    ],
    overview: [
      {
        h: "Cerebral palsy and delayed milestones",
        p: [
          "Cerebral palsy is a group of conditions caused by injury to the developing brain before, during or soon after birth. It affects muscle tone, posture and movement. Some children are stiff (high tone), some are floppy (low tone), and some have involuntary movements. Many have difficulty with head control, sitting, crawling, standing and walking, and the severity varies widely from child to child.",
          "Other children have delayed milestones without a clear cause, or developmental delay linked to conditions such as Down syndrome or prematurity. Early, regular physiotherapy makes the most of the young brain's ability to learn. Therapy is planned around the child's abilities and works alongside the advice of their paediatrician.",
        ],
      },
      {
        h: "Why children do better with therapy at home",
        p: [
          "Children are more relaxed, playful and cooperative in a familiar place with their own toys and family around them. Home visits avoid tiring journeys and waiting rooms, so the child arrives at therapy fresh. Our physiotherapists visit across Rawalpindi and Islamabad and bring the equipment and toys needed for play-based sessions.",
          "Most of a child's progress comes from what happens every day between sessions. At home, we can show parents exactly how to carry, position and play with their child to encourage good movement, using the family's own floor space, chairs and routines.",
        ],
      },
    ],
    goals: [
      "Improve head and trunk control",
      "Develop sitting, crawling and standing skills",
      "Walk, with or without aids, where possible",
      "Keep tight muscles stretched and joints in good alignment",
      "Give parents the skills to continue therapy every day",
    ],
    plan: [
      { stage: "Visit 1", title: "Developmental assessment", d: "We assess tone, posture, milestones and how the child moves and plays, and discuss priorities with the parents." },
      { stage: "Weeks 1-4", title: "Foundations through play", d: "Play-based activities for head control, rolling and sitting, plus stretching and handling advice for parents." },
      { stage: "Months 2-6", title: "Next milestones", d: "Progressing to crawling, kneeling, standing and stepping, with advice on seating or standing aids if needed." },
      { stage: "Ongoing", title: "Long-term development", d: "Regular review as the child grows, updating goals, home programmes and equipment needs." },
    ],
    homeTips: [
      "Build exercises into daily play, feeding and bathing rather than treating them as separate tasks.",
      "Give the child supervised tummy time and floor play every day, as advised.",
      "Vary the child's positions through the day instead of long periods in one seat.",
      "Do the stretches gently and slowly, ideally when the child is calm and warm, such as after a bath.",
      "Praise effort and keep sessions short and fun to hold the child's attention.",
    ],
    whenToCall: [
      "Seizures, or a change in the pattern of known seizures.",
      "Choking, coughing during feeds or repeated chest infections.",
      "Sudden loss of skills the child already had.",
      "A hip or joint that becomes newly painful, swollen or held in an unusual position.",
    ],
    faqs: [
      { q: "How often should a child with cerebral palsy have physiotherapy?", a: "It depends on the child's age, needs and goals. Many children have sessions once to several times a week, with a daily home programme from the parents. We will suggest a schedule after the assessment." },
      { q: "Will my child need splints or special equipment?", a: "Some children benefit from splints, special seating or standing frames. We will tell you if we think your child could benefit and can advise on what to discuss with the doctor or orthotist." },
      { q: "My child cries during stretching. Is it harming them?", a: "Stretching should be firm but not painful. We will show you how to make it gentle and playful, and adjust the technique if your child is uncomfortable." },
      { q: "Can a female physiotherapist see my child at home?", a: "Yes. A female physiotherapist can be arranged on request, and parents are always welcome to stay and take part." },
    ],
  },

  "amputation-rehabilitation-prosthetic-training-at-home": {
    keywords: [
      "amputation rehabilitation at home",
      "prosthetic training physiotherapy",
      "physiotherapist in Islamabad for amputee",
      "physiotherapist in Rawalpindi for prosthesis",
      "below knee amputation exercises",
    ],
    overview: [
      {
        h: "What rehabilitation after amputation involves",
        p: [
          "Amputation of a leg may follow diabetes and poor circulation, injury, infection or other illness. After surgery, rehabilitation usually happens in two parts. Pre-prosthetic training prepares the body: caring for and shaping the stump, controlling swelling, keeping the hip and knee from tightening and building strength and balance. Prosthetic training starts once a limb is fitted and teaches the patient to walk and manage daily life with it.",
          "Many patients also experience phantom limb sensations or pain, where the missing part still seems to be there. This is common and often settles with time, desensitisation and support. Not every patient is suited to a prosthesis, and for some the goal is safe, independent wheelchair use instead.",
        ],
      },
      {
        h: "Why rehabilitation at home works well for amputees",
        p: [
          "After an amputation, getting to appointments is often hard, especially before a prosthesis is fitted. Physiotherapy at home allows rehabilitation to start early and continue regularly. Our physiotherapists visit across Rawalpindi and Islamabad and bring the equipment needed for each session.",
          "Training at home means practising on your own floors, stairs, bathroom and outdoor steps, which is exactly where you need to be confident. We can spot hazards, suggest simple adaptations and teach family members how to help with transfers, stump care and walking practice.",
        ],
      },
    ],
    goals: [
      "Heal and shape the stump ready for a prosthesis",
      "Prevent tightness in the hip and knee",
      "Build strength and balance for transfers and walking",
      "Walk safely with the prosthesis, indoors and outdoors",
      "Manage stairs, slopes and daily activities with confidence",
    ],
    plan: [
      { stage: "Visit 1", title: "Assessment", d: "We assess the stump, the other leg, strength, balance and transfers, and review the surgeon's instructions." },
      { stage: "Weeks 1-4", title: "Pre-prosthetic preparation", d: "Stump bandaging or shrinker use, desensitisation, stretching, strengthening and transfer training." },
      { stage: "After fitting", title: "Prosthetic training", d: "Putting the prosthesis on and off, standing balance and walking training, starting with support." },
      { stage: "Ongoing", title: "Real-world walking", d: "Stairs, slopes, uneven ground and longer distances, plus checking skin and fit as the stump changes." },
    ],
    homeTips: [
      "Lie flat on the stomach for short periods daily if allowed, to stretch the hip.",
      "Avoid placing a pillow under the stump or letting it hang over the bed edge for long periods.",
      "Check the stump and the other foot daily for redness, blisters or wounds.",
      "Wear the shrinker or bandage as instructed to control swelling.",
      "If diabetic, keep blood sugar controlled and protect the remaining foot carefully.",
    ],
    whenToCall: [
      "Redness, heat, discharge, bad smell or a wound breaking down on the stump.",
      "Fever or feeling generally unwell.",
      "A new sore, blister or colour change on the other foot.",
      "Severe pain in the stump that is new or rapidly worsening.",
    ],
    faqs: [
      { q: "What is a stump shrinker and why is it needed?", a: "A shrinker is a firm elastic sock that controls swelling and shapes the stump for a good prosthetic fit. We will show you how and when to wear it." },
      { q: "Is phantom limb pain normal?", a: "Yes, many people feel sensations or pain in the missing limb. Desensitisation, exercise and time often help. Tell your doctor if the pain is severe, as medicine can also help." },
      { q: "How long before I can walk with a prosthesis?", a: "It depends on wound healing, swelling and general health. The prosthetist decides when the limb can be fitted, and walking training then typically takes several weeks of regular practice." },
      { q: "What if my prosthesis rubs or feels loose?", a: "Stump size often changes in the first months. Tell us and your prosthetist, as socks or adjustments may be needed. Do not keep walking on a sore area." },
    ],
  },

  "palliative-cancer-care-physiotherapy-at-home": {
    keywords: [
      "palliative care physiotherapy at home",
      "cancer rehabilitation physiotherapy",
      "physiotherapy at home Islamabad",
      "physiotherapist in Rawalpindi for cancer patient",
      "female physiotherapist home visit",
    ],
    overview: [
      {
        h: "How cancer and serious illness affect movement",
        p: [
          "Cancer and its treatments, including surgery, chemotherapy and radiotherapy, often cause fatigue, weakness, pain, stiffness, swelling and breathlessness. Patients may spend more time resting, which leads to further loss of strength. Other serious illnesses, such as advanced heart, lung, kidney or neurological disease, cause similar problems with mobility and comfort.",
          "Physiotherapy in this setting is about quality of life. For some patients the aim is to recover strength after treatment. For others in palliative care, it is about comfort, easier breathing, safe movement and staying involved in the activities and family life that matter to them. Goals are set with the patient, the family and the treating doctors.",
        ],
      },
      {
        h: "Why gentle physiotherapy at home is the right setting",
        p: [
          "Patients with cancer or serious illness often have little energy to spare for travelling, and may be at higher risk of infection in busy waiting rooms. Physiotherapy at home brings gentle, flexible care to the patient's bedside or favourite chair. Visits are available 24/7 across Rawalpindi and Islamabad, and a female physiotherapist can attend on request.",
          "At home, we can shape each session around the patient's energy on that day, set up the room for comfort and safety, and teach family members how to position, move and support their loved one. This support often eases the strain on carers as much as on the patient.",
        ],
      },
    ],
    goals: [
      "Keep the patient as comfortable as possible",
      "Maintain strength and mobility for as long as possible",
      "Ease breathlessness and help with relaxation",
      "Protect the skin and joints through good positioning",
      "Support the family to provide safe, confident care",
    ],
    plan: [
      { stage: "Visit 1", title: "Gentle assessment", d: "We talk with the patient and family about what matters most, assess comfort, mobility and breathing, and review the doctor's advice." },
      { stage: "Weeks 1-2", title: "Comfort and safety", d: "Positioning, gentle movement, breathing and relaxation techniques, and carer training in safe handling." },
      { stage: "Weeks 3-6", title: "Maintain function", d: "Gentle strengthening, transfer and walking practice suited to the patient's energy and treatment schedule." },
      { stage: "Ongoing", title: "Adapting as needs change", d: "Regular review, adjusting goals and equipment as the patient's condition and wishes change." },
    ],
    homeTips: [
      "Plan the most important activities for the time of day the patient has the most energy.",
      "Change position regularly and use pillows for support and comfort.",
      "Keep often-used items within easy reach to save energy.",
      "Use slow, relaxed breathing together with the patient during breathless moments.",
      "Look after your own back and wellbeing as a carer, and ask for help with heavy tasks.",
    ],
    whenToCall: [
      "Sudden severe pain, especially new back pain, or new weakness or numbness in the legs.",
      "Fever or signs of infection, especially during chemotherapy.",
      "Sudden breathlessness, chest pain or a swollen, painful leg.",
      "New confusion, uncontrolled vomiting or inability to keep fluids down.",
    ],
    faqs: [
      { q: "Can physiotherapy help with cancer-related fatigue?", a: "Gentle, regular activity and good pacing often help manage fatigue better than complete rest. We plan the right amount of activity for each patient." },
      { q: "Can you help with arm swelling after breast cancer surgery?", a: "We can advise on exercises, skin care and positioning for swelling, and will guide you to your doctor for specialist lymphoedema care if needed." },
      { q: "Is physiotherapy suitable in the last stages of illness?", a: "Yes, when it focuses on comfort. Positioning, gentle movement, breathing techniques and carer support can still make a real difference to comfort and dignity." },
      { q: "Can sessions be shorter if the patient is very tired?", a: "Each visit is booked as a 50-minute session at Rs 3,000, but we pace it to the patient, with rests and more time spent on positioning and carer guidance on low-energy days." },
    ],
  },
};
