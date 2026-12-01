/* ==========================================================================
   Unit 1.0 Bilingual Curriculum — Part 1 (Modules 1 to 16 — Full A4 Density)
   ========================================================================== */

window.LCS_MODULES_PART1 = [
  {
    id: "m1", page: 1, accent: "maroon", topicGroup: "topic1",
    cat: { en: "Unit 1 Roadmap", hi: "Unit 1 Roadmap" },
    title: { en: "1. Introduction: What Will We Learn in Unit 1.0?", hi: "1. Shuruwat: Unit 1.0 Mein Kya-Kya Padhna Hai?" },
    diagram: {
      key: "roadmap",
      label: "Unit 1.0 Complete 4-Pillar Map",
      sub: "Basics of Control Systems",
      captionEn: "Every topic in Unit 1 connects step-by-step from basic definitions to feedback math.",
      captionHi: "Unit 1 ka har topic ek doosre se juda hai — basic definition se lekar feedback numericals tak!"
    },
    bodyEn: `
      <div class="callout analogy">
        <div class="callout-title">🧒 First Principle Idea (Zero Prior Knowledge Needed)</div>
        <p><strong>Control Systems</strong> is about teaching any physical machine how to obey a command accurately and automatically — like an Air Conditioner keeping a room at 24°C even when outside heat climbs to 45°C, or car cruise control holding 60 km/h uphill and downhill.</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Topics 1–16 (Foundations)</h4><p>• Meaning of System vs Control System<br>• 6 Building Blocks &amp; 6 Signal Types<br>• Linear, LTI, Digital, SISO vs MIMO<br>• Open-Loop vs Closed-Loop + Proof<br>• 12-Point University Exam Comparison</p></div>
        <div class="mini-box emerald"><h4>Topics 17–32 (Applications &amp; Math)</h4><p>• Real-Life Block Diagrams (Toaster to Human)<br>• All 6 Effects of Negative Feedback<br>• 12 Step-by-Step Solved Numericals<br>• 16 Exam MCQs &amp; 10 Viva Questions<br>• Master Formula Revision Sheet</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Why Every Engineer Studies This Subject</div>
        <p>Whether you design robots, electric cars, drones, power grids, medical ventilators, or home appliances — <strong>everything relies on automatic control</strong>. Mastering Unit 1 makes Block Reduction, Time Response, Routh Stability, and Bode Plots effortless later.</p>
      </div>
      <div class="callout">
        <div class="callout-title">📝 Quick Exam Weightage Guide (Unit 1.0)</div>
        <p><strong>Most Asked Questions:</strong> (1) Open-Loop vs Closed-Loop differences (6–8 Marks), (2) Derive $T(s) = \\frac{G}{1+GH}$ (4 Marks), (3) Explain Effects of Feedback with sensitivity numerical (8–10 Marks), (4) Draw block diagrams of 2 real systems (4 Marks).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📖 How to Revise This 32-Page Book in 30 Minutes</div>
        <p>First scan the colorful block diagrams at the top of each page, then memorize the purple formula boxes, and finally practice the 12 solved numericals (Pages 27–30) without looking at the steps!</p>
      </div>`,
    bodyHi: `
      <div class="callout analogy">
        <div class="callout-title">🧒 Bilkul Zero Se Asli Matlab Samjho</div>
        <p><strong>Control System</strong> ka seedha matlab hai kisi machine ko aisa samajhdar banana ki wo aapke order ko bina galti maane — jaise AC bahar 45°C garmi hone par bhi kamre ko theek 24°C par rakhe, ya car chadhayi par bhi fixed speed par chale!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Topics 1–16 (Basic Concepts)</h4><p>• System aur Control System mein farq<br>• 6 Building Blocks aur 6 Signals<br>• Linear, LTI, Digital, SISO/MIMO<br>• Open-Loop vs Closed-Loop + Proof<br>• 12-Point Exam Comparison Table</p></div>
        <div class="mini-box emerald"><h4>Topics 17–32 (Examples &amp; Numericals)</h4><p>• Real-Life Examples Diagrams ke saath<br>• Feedback ke 6 Bade Asar (Effects)<br>• 12 Stepwise Solved Numericals<br>• 16 Exam MCQs aur 10 Viva Sawal<br>• Poori Unit 1 ki Master Formula Sheet</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Yeh Subject Kyu Zaroori Hai?</div>
        <p>Chahe drone banana ho, electric car, robot, ya ghar ka automatic fridge — <strong>har jagah Control System kaam karta hai</strong>. Unit 1 pakki hote hi aage ke saare units (Block Reduction, Routh, Bode Plot) ekdum aasaan lagenge!</p>
      </div>
      <div class="callout">
        <div class="callout-title">📝 Exam Mein Kya Sabse Zyada Aata Hai?</div>
        <p><strong>Pakke Sawal:</strong> (1) Open-Loop vs Closed-Loop ka antar (6–8 Marks), (2) Formula $T(s) = \\frac{G}{1+GH}$ ka proof (4 Marks), (3) Effects of Feedback + Sensitivity numerical (8–10 Marks), (4) Real examples ka block diagram (4 Marks).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📖 30 Minute Mein Poori Unit Revise Karne Ka Tarika</div>
        <p>Pehle har page ke upar bane diagrams dekho, phir formula boxes yaad karo, aur aakhir mein Page 27–30 ke 12 numericals bina dekhe solve karke check karo!</p>
      </div>`
  },

  {
    id: "m2", page: 2, accent: "indigo", topicGroup: "topic1",
    cat: { en: "1. Concepts", hi: "1. Concepts" },
    title: { en: "2. What is a 'System'? (Input → Process → Output)", hi: "2. 'System' Kya Hota Hai? (Input → Kaam → Output)" },
    diagram: {
      key: "basicSystem",
      label: "Basic System Cause-and-Effect Block",
      sub: "Foundation of Everything",
      captionEn: "A system takes a Cause (Input), processes it inside, and produces an Effect (Output).",
      captionHi: "Har system bahar se ek Cause (Input) leta hai, andar kaam karta hai, aur ek Effect (Output) bahar deta hai."
    },
    bodyEn: `
      <p>Whenever multiple parts join hands to turn a <strong>Cause (Input)</strong> into an <strong>Effect (Output)</strong>, that team is called a <strong>System</strong>. A single screw sitting on a table is not a system — when connected with gears and motor to spin a fan, it becomes a system.</p>
      <div class="callout analogy">
        <div class="callout-title">🥤 Everyday Examples of a "System"</div>
        <ul>
          <li><strong>Juicer Mixer:</strong> Input = Oranges 🍊 &rarr; Process = Rotating blades &rarr; Output = Fresh Juice 🧃.</li>
          <li><strong>Ceiling Fan:</strong> Input = 230V Electricity ⚡ &rarr; Process = Motor spinning blades &rarr; Output = Airflow 💨.</li>
          <li><strong>Bicycle:</strong> Input = Pedal force 🦶 &rarr; Process = Chain &amp; rear wheel &rarr; Output = Forward speed 🚲.</li>
          <li><strong>Electrical Resistor:</strong> Input = Voltage $V$ &rarr; Process = Ohm's law $I = \\frac{V}{R}$ &rarr; Output = Current $I$.</li>
        </ul>
      </div>
      <div class="callout">
        <div class="callout-title">📌 Standard Exam Definition &amp; Key Terms</div>
        <p>A <strong>System</strong> is an interconnection of physical components connected together to form an entire unit that produces an output response for a given input excitation. Mathematically, we write $\\text{Transfer Function} = \\frac{\\text{Output}}{\\text{Input}}$ (with zero initial conditions).</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚡ Quick 2-Mark Exam Practice</div>
        <p><strong>Q:</strong> Identify Input, Process, and Output for (a) Electric Kettle and (b) Microphone.<br><strong>A:</strong> (a) Kettle: Input = Electrical power, Process = Heating coil warming water, Output = Boiling water. (b) Mic: Input = Sound pressure waves, Process = Diaphragm + coil vibration, Output = Electrical audio voltage.</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🌐 System Boundary &amp; Transfer Function Idea</div>
        <p>A dashed boundary separates the <strong>System</strong> from its surroundings. Anything crossing INTO the boundary is Input (Excitation); anything coming OUT is Output (Response); unwanted outside pushes are <strong>Disturbances</strong>.</p>
      </div>`,
    bodyHi: `
      <p>Jab bhi kuch parts milkar ek team banayein jo kisi <strong>Cause (Input)</strong> ko <strong>Effect (Output)</strong> mein badle, use <strong>System</strong> kehte hain. Akela screw rakha ho toh wo system nahi, par jab motor aur blades ke saath judkar hawa de toh wo ek system hai.</p>
      <div class="callout analogy">
        <div class="callout-title">🥤 Rozmarra Ke 4 Simple "System"</div>
        <ul>
          <li><strong>Mixer Grinder:</strong> Input = Santre 🍊 &rarr; Process = Blades ka ghoomna &rarr; Output = Taaza Juice 🧃.</li>
          <li><strong>Ceiling Fan:</strong> Input = Bijli ⚡ &rarr; Process = Motor + Pankhudi ghoomna &rarr; Output = Thandi Hawa 💨.</li>
          <li><strong>Cycle:</strong> Input = Pair se Pedal marna 🦶 &rarr; Process = Chain aur Pahiya &rarr; Output = Cycle ki Speed 🚲.</li>
          <li><strong>Resistor Circuit:</strong> Input = Voltage $V$ &rarr; Process = Ohm's Law $I = \\frac{V}{R}$ &rarr; Output = Current $I$.</li>
        </ul>
      </div>
      <div class="callout">
        <div class="callout-title">📌 Pakki Exam Definition</div>
        <p><strong>System</strong> alag-alag physical components ka ek aisa combination hai jo milkar ek unit ki tarah kaam kare — jab use koi Input (Excitation) dein toh wo Output (Response) bana kar de. Ratio roop mein $\\text{Transfer Function} = \\frac{\\text{Output}}{\\text{Input}}$ hota hai.</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚡ 2-Mark Exam Sawal Practice</div>
        <p><strong>Sawal:</strong> Electric Kettle aur Microphone mein Input, Process aur Output batao.<br><strong>Jawab:</strong> Kettle: Input = Bijli, Process = Paani garam hona, Output = Ubalta paani. Mic: Input = Aawaz ki lehar, Process = Parda hilna, Output = Electrical voltage.</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🌐 System Boundary (Hadd) Ka Concept</div>
        <p>System ko duniya se alag karne wali boundary ke andar jo jaye wo Input, jo bahar aaye wo Output, aur jo bina bulaye andar ghus kar kaam bigade wo <strong>Disturbance</strong> kehlata hai.</p>
      </div>`
  },

  {
    id: "m3", page: 3, accent: "teal", topicGroup: "topic1",
    cat: { en: "1. Concepts", hi: "1. Concepts" },
    title: { en: "3. What is a 'Control System'? (Adding Command Power!)", hi: "3. 'Control System' Kya Hai? (Apni Marzi Chalana!)" },
    diagram: {
      key: "fanControl",
      label: "Plain System vs Controlled System",
      sub: "Adding Regulator Power",
      captionEn: "A plain fan only runs full speed. Adding a regulator turns it into a Control System!",
      captionHi: "Bina regulator ka pankha sirf full speed par bhaagta hai. Regulator lagate hi wo Control System ban jata hai!"
    },
    bodyEn: `
      <p>The word <strong>Control</strong> means <em>"to command, direct, or regulate"</em>. Therefore, a <strong>Control System</strong> is a system where YOU decide the exact desired output — not too high, not too low!</p>
      <div class="grid-2">
        <div class="mini-box amber"><h4>Why Plain Systems Fail</h4><p>Imagine a water tap with only FULL-BLAST or OFF — water splashes everywhere! Or a gas burner stuck at 100% flame — milk boils over immediately. We need smooth regulation.</p></div>
        <div class="mini-box emerald"><h4>What a Control System Adds</h4><p>It inserts a <strong>Controller</strong> (knob, valve, thermostat, or microprocessor) that regulates energy flow so Output matches your exact target (24°C room, 60 km/h speed).</p></div>
      </div>
      <div class="callout">
        <div class="callout-title">📝 Exam Definition (Write Word-for-Word)</div>
        <p><em>"A control system is an interconnection of physical components forming a system configuration that provides a desired system response by regulating input energy."</em></p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🎯 4 Golden Qualities of a Good Control System</div>
        <p><strong>1. Accuracy:</strong> Output stays very close to target (minimal steady-state error). &nbsp;<strong>2. Speed:</strong> Reaches target quickly without sluggishness. &nbsp;<strong>3. Stability:</strong> Settles smoothly without endless oscillations. &nbsp;<strong>4. Robustness:</strong> Ignores external disturbances &amp; aging!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🚀 3 Everyday Control Systems Around You</div>
        <p><strong>• Gas Stove Knob:</strong> Controls flame intensity to simmer milk without boiling over. &nbsp;<strong>• Bike Brake Lever:</strong> Controls stopping force smoothly. &nbsp;<strong>• Ceiling Fan Regulator:</strong> Steps voltage to set exact comfort breeze!</p>
      </div>`,
    bodyHi: `
      <p><strong>Control</strong> ka seedha matlab hota hai <em>"Kaabu mein rakhna, order dena ya adjust karna"</em>. Toh <strong>Control System</strong> wo system hai jiska output aapki marzi ke mutabiq chale — na zaroorat se zyada, na kam!</p>
      <div class="grid-2">
        <div class="mini-box amber"><h4>Bina Control Ke Kya Dikkat?</h4><p>Socho ek nal (tap) jo sirf FULL khulta ho ya band hota ho — saara paani chhalak jayega! Ya gas stove sirf full flame par jale — doodh ubal kar gir jayega! Humein kam-zyada karne wala handle chahiye.</p></div>
        <div class="mini-box emerald"><h4>Control System Kya Jodta Hai?</h4><p>Yeh beech mein ek <strong>Controller</strong> (regulator knob, thermostat ya chip) lagata hai jo energy ko adjust karke output ko aapke target ke barabar laata hai!</p></div>
      </div>
      <div class="callout">
        <div class="callout-title">📝 Exam Definition</div>
        <p><em>"Control system components ka aisa network hai jo input ke hisaab se system ke output ko control karke manpasand response deta hai."</em></p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🎯 Achhe Control System Ki 4 Khoobiyan</div>
        <p><strong>1. Accuracy:</strong> Target ke bilkul paas pahunche. &nbsp;<strong>2. Speed:</strong> Jaldi kaam kare. &nbsp;<strong>3. Stability:</strong> Bina hile-dule shanti se ruk jaye. &nbsp;<strong>4. Robustness:</strong> Bahari disturbance ko jhel le!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🚀 Hamare Aas-Paas Ke 3 Simple Control Systems</div>
        <p><strong>• Gas Stove Knob:</strong> Aanch kam-zyada karke doodh ubalne se bachata hai. &nbsp;<strong>• Bike Brake:</strong> Speed ko hisaab se rokta hai. &nbsp;<strong>• Fan Regulator:</strong> Hawa ko aapki marzi se dheema ya tez karta hai!</p>
      </div>`
  },

  {
    id: "m4", page: 4, accent: "amber", topicGroup: "topic1",
    cat: { en: "1. Concepts", hi: "1. Concepts" },
    title: { en: "4. Anatomy of a Control System (6 Core Building Blocks)", hi: "4. Control System Ke 6 Main Parts (Body Parts Samjho!)" },
    diagram: {
      key: "sixBlock",
      label: "6-Block Complete Control Architecture",
      sub: "Brain + Muscle + Eyes",
      captionEn: "Every advanced machine (rocket, AC, robot) is built from these exact 6 blocks!",
      captionHi: "Duniya ki har badi machine (rocket, AC, robot) inhi 6 blocks se milkar bani hoti hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box indigo"><h4>1. Input Transducer</h4><p>Converts your human command (turning a knob or pressing 24°C) into an electrical voltage signal.</p></div>
        <div class="mini-box"><h4>2. Error Detector (Comparator)</h4><p>Subtracts Feedback from Desired Input: $E = R - B$ (Target − Measured Output).</p></div>
        <div class="mini-box amber"><h4>3. Controller (The Brain)</h4><p>Reads the Error and computes how hard and which direction to push so Error drops to zero.</p></div>
        <div class="mini-box violet"><h4>4. Actuator (The Muscle)</h4><p>Turns weak brain signal into heavy physical power (electric motor, hydraulic piston, heater relay).</p></div>
        <div class="mini-box emerald"><h4>5. Plant / Process</h4><p>The actual physical machine, room, or vehicle whose variable (heat, speed, height) is controlled.</p></div>
        <div class="mini-box teal"><h4>6. Sensor / Feedback Element</h4><p>The "Eyes" measuring real output continuously and sending it back for comparison.</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧠 Easy Human-Body &amp; AC Mapping</div>
        <p>• <strong>Human Riding Cycle:</strong> Eyes = Sensor | Brain = Comparator + Controller | Arms = Actuator | Bicycle = Plant.<br>• <strong>Room AC:</strong> Remote = Input Transducer | PCB Chip = Controller | Compressor = Actuator | Room Air = Plant | Thermistor = Sensor!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔍 Viva Difference: Controller vs Actuator</div>
        <p><strong>Controller</strong> works at low power (milliwatts/microchip logic) to decide <em>what</em> to do; <strong>Actuator</strong> handles heavy power (motors, valves, relays) to actually <em>push</em> the Plant!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box indigo"><h4>1. Input Transducer</h4><p>Aapke button dabane ya knob ghumane ko electrical voltage signal mein badalta hai.</p></div>
        <div class="mini-box"><h4>2. Error Detector (Comparator)</h4><p>Target aur Asli output ka farq nikalta hai: $E = R - B$ (Jo Chahiye − Jo Mila).</p></div>
        <div class="mini-box amber"><h4>3. Controller (System Ka Dimag)</h4><p>Error dekhkar faisla karta hai ki machine ko kitna tez ya dheema chalana hai.</p></div>
        <div class="mini-box violet"><h4>4. Actuator (System Ki Taqaat / Haath)</h4><p>Dimag ke kamzor signal ko asli taqaat mein badalta hai (motor, valve, relay switch).</p></div>
        <div class="mini-box emerald"><h4>5. Plant / Process</h4><p>Wo asli machine ya kamra jise hum control kar rahe hain.</p></div>
        <div class="mini-box teal"><h4>6. Sensor / Feedback (Aankhein)</h4><p>Asli output ko lagatar naap kar wapas peeche batata hai ki kaam kitna poora hua.</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧠 Sharir aur AC Se Yaad Karne Ki Trick</div>
        <p>• <strong>Cycle Chalana:</strong> Aankh = Sensor | Dimag = Comparator + Controller | Haath = Actuator | Cycle = Plant.<br>• <strong>Room AC:</strong> Remote = Input Transducer | PCB = Controller | Compressor = Actuator | Kamra = Plant | Thermistor = Sensor!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔍 Viva Sawal: Controller aur Actuator Mein Farq</div>
        <p><strong>Controller</strong> kamzor bijli par dimag ki tarah faisla leta hai, jabki <strong>Actuator</strong> bhaari taqaat (motor, valve, relay) lagakar machine ko asliyat mein chalata hai!</p>
      </div>`
  },

  {
    id: "m5", page: 5, accent: "violet", topicGroup: "topic1",
    cat: { en: "1. Concepts", hi: "1. Concepts" },
    title: { en: "5. The 6 Signals Flowing Inside Every Control System", hi: "5. System Ke Andar Behne Wale 6 Signals (R, E, U, C, B, D)" },
    diagram: {
      key: "signalsMap",
      label: "Complete Signal Dictionary Map",
      sub: "Arrows = Signals in Laplace Form",
      captionEn: "Small letters r(t) mean time-domain; Capital letters R(s) mean Laplace (s-domain)!",
      captionHi: "Chhota letter r(t) matlab time ke hisaab se; Bada letter R(s) matlab Laplace (s-domain) mein!"
    },
    bodyEn: `
      <ul>
        <li><strong>Reference Input $R(s)$:</strong> The desired target value you command (e.g., setting 24°C on AC remote).</li>
        <li><strong>Feedback Signal $B(s)$:</strong> The measured output returned by sensor: $B(s) = H(s)C(s)$.</li>
        <li><strong>Error / Actuating Signal $E(s)$:</strong> Gap between Target and Feedback: $E(s) = R(s) - B(s)$.</li>
        <li><strong>Control Signal $U(s)$:</strong> Power/effort sent from controller to drive the plant.</li>
        <li><strong>Controlled Output $C(s)$:</strong> The actual physical result produced at the output.</li>
        <li><strong>Disturbance $D(s)$:</strong> Unwanted external trouble (wind gust, open door, sudden heavy load).</li>
      </ul>
      <div class="callout analogy">
        <div class="callout-title">🧮 Worked Mini-Example of Signals</div>
        <p>Suppose desired room temp $R = 24^\\circ\\text{C}$. Sensor ($H = 1$) measures $C = 29^\\circ\\text{C} \\Rightarrow B = 29$. Then Error $E = R - B = 24 - 29 = -5^\\circ\\text{C}$. The negative error tells AC controller: <em>"Room is 5°C warmer than desired — run compressor cooling!"</em></p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📌 Lowercase vs Capital Letter Rule</div>
        <p>In textbooks, <strong>lowercase</strong> ($r(t), e(t), c(t)$) denotes signals changing with time $t$, while <strong>UPPERCASE</strong> ($R(s), E(s), C(s)$) denotes their Laplace Transform so multiplication replaces calculus!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Actuating Signal $E_a(s)$</h4><p>Equal to $R(s) - B(s)$. Drives the controller whenever sensor reading differs from target.</p></div>
        <div class="mini-box emerald"><h4>True System Error $e(t)$</h4><p>Actual difference $r(t) - c(t)$. For Unity Feedback ($H=1$), Actuating Signal = True Error!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚡ Why Signals Flow Only Along Arrow Directions</div>
        <p>Block diagrams are <strong>unilateral</strong>: arrows show cause-to-effect direction! Feedback flows backward through $H(s)$ ONLY along the bottom arrow — never backward through $G(s)$.</p>
      </div>`,
    bodyHi: `
      <ul>
        <li><strong>Reference Input $R(s)$:</strong> Aapka target jo aapne set kiya (jaise AC mein 24°C).</li>
        <li><strong>Feedback Signal $B(s)$:</strong> Sensor dwara naap kar wapas bheja gaya output: $B(s) = H(s)C(s)$.</li>
        <li><strong>Error Signal $E(s)$:</strong> Target aur asli haalat ka farq: $E(s) = R(s) - B(s)$.</li>
        <li><strong>Control Signal $U(s)$:</strong> Controller ka order jo motor ya heater ko chalata hai.</li>
        <li><strong>Controlled Output $C(s)$:</strong> Jo final result aapko bahar mila (asli temperature ya speed).</li>
        <li><strong>Disturbance $D(s)$:</strong> Bin-bulayi musibat (hawa ka jhonka, khula darwaza, extra bojh).</li>
      </ul>
      <div class="callout analogy">
        <div class="callout-title">🧮 Chhota Example Signals Samajhne Ke Liye</div>
        <p>Aapko kamra $R = 24^\\circ\\text{C}$ chahiye. Sensor ne naapa $C = 29^\\circ\\text{C}$ ($B = 29$). Toh Error $E = 24 - 29 = -5^\\circ\\text{C}$ aaya! Minus dekhkar AC samajh jata hai ki kamra 5°C zyada garam hai — thandak chalu karo!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📌 Small vs Capital Letter Ka Matlab</div>
        <p>Kitabon mein <strong>chhote letters</strong> ($r(t), e(t), c(t)$) time ke saath badalne wale signals hote hain, aur <strong>Bade letters</strong> ($R(s), E(s), C(s)$) unka Laplace roop hota hai taaki math aasaan ho jaye!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Actuating Signal $E_a(s)$</h4><p>$R(s) - B(s)$ ke barabar hota hai — yahi controller ko aage kaam karne ka order deta hai.</p></div>
        <div class="mini-box emerald"><h4>Asli System Error $e(t)$</h4><p>Asli farq $r(t) - c(t)$ hota hai. Unity Feedback ($H=1$) mein dono bilkul ek hote hain!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚡ Teer (Arrows) Sirf Ek Taraf Kyu Chalte Hain?</div>
        <p>Control diagram mein har teer sirf apni disha mein signal le jata hai! Feedback signal $H(s)$ ke raste wapas aata hai — kabhi $G(s)$ ke andar ulta nahi behta.</p>
      </div>`
  },

  {
    id: "m6", page: 6, accent: "emerald", topicGroup: "topic1",
    cat: { en: "1. Classification", hi: "1. Prakaar" },
    title: { en: "6. Classification A: Natural vs Man-Made & Manual vs Automatic", hi: "6. Prakaar A: Natural vs Man-Made aur Manual vs Automatic" },
    diagram: {
      key: "quadrant",
      label: "4-Quadrant Control Classification",
      sub: "Everyday Real Examples",
      captionEn: "Nature invented feedback millions of years before engineers built thermostats!",
      captionHi: "Insaan ne thermostat baad mein banaya — prakriti (Nature) ne hamare sharir mein pehle se feedback laga rakha hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Natural Control Systems</h4><p>Built by nature inside living bodies.<br><strong>Examples:</strong> Human temperature (37°C sweating/shivering), eye pupil shrinking in bright sun, blood sugar regulation via insulin.</p></div>
        <div class="mini-box indigo"><h4>Man-Made Control Systems</h4><p>Designed &amp; built by human engineers.<br><strong>Examples:</strong> Refrigerator, washing machine, elevator, airplane autopilot, missile guidance.</p></div>
        <div class="mini-box amber"><h4>Manual Control</h4><p>A human continuously acts as sensor + controller.<br><strong>Example:</strong> Driving a manual car, adjusting shower hot/cold taps by hand, stirring boiling milk.</p></div>
        <div class="mini-box"><h4>Automatic Control</h4><p>Machine senses and corrects itself with ZERO human effort after set-point.<br><strong>Example:</strong> Room AC, electric iron, car cruise control.</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🏆 Why Automatic Beats Manual Control</div>
        <p>Humans get tired, distracted, or react slowly (0.3s reaction delay). Automatic controllers work <strong>24/7 with millisecond speed</strong>, zero boredom, and high precision — plus they operate safely in toxic or boiling-hot factories!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🤝 Hybrid / Semi-Automatic Control Systems</div>
        <p>Many real machines mix both! Example: <strong>Airplane Autopilot</strong> (Automatic cruise altitude, Manual landing/takeoff) or <strong>Semi-Automatic Washer</strong> (Timer washes automatically, human moves clothes to spinner).</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Natural Control Systems</h4><p>Jo prakriti ne jeevon ke sharir mein banaye.<br><strong>Examples:</strong> Sharir ka temperature 37°C rehna (paseena/kampkampi), tez dhoop mein aankh ki putli chhoti hona, khoon mein sugar control.</p></div>
        <div class="mini-box indigo"><h4>Man-Made Control Systems</h4><p>Jo engineers ne machines se banaye.<br><strong>Examples:</strong> Fridge, AC, Washing machine, Lift, Airplane autopilot.</p></div>
        <div class="mini-box amber"><h4>Manual Control</h4><p>Jahan insaan ko khud lagatar haath se adjust karna pade.<br><strong>Example:</strong> Gas stove ki aanch kam-zyada karna, nahaate waqt thanda-garam paani milana.</p></div>
        <div class="mini-box"><h4>Automatic Control</h4><p>Ek baar set karke chhod do — machine khud sambhal legi!<br><strong>Example:</strong> Automatic press (iron), AC thermostat, Cruise control.</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🏆 Automatic System Insaan Se Behtar Kyu Hai?</div>
        <p>Insaan thak sakta hai ya dhyan bhatak sakta hai. Automatic machine <strong>din-raat 24 ghante bina thake millisecond mein</strong> kaam karti hai aur khatarnak bhattiyon mein bhi surakshit chalti hai!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🤝 Hybrid (Semi-Automatic) Systems</div>
        <p>Kai machines mein dono milte hain! Jaise <strong>Airplane</strong> (Hawa mein Autopilot khud chalata hai, landing pilot haath se karta hai) ya <strong>Semi-Automatic Washing Machine</strong>.</p>
      </div>`
  },

  {
    id: "m7", page: 7, accent: "maroon", topicGroup: "topic1",
    cat: { en: "1. Classification", hi: "1. Prakaar" },
    title: { en: "7. Linear vs Non-Linear Systems (Why Our Subject is 'LINEAR'!)", hi: "7. Linear vs Non-Linear Systems (Subject Ka Naam 'Linear' Kyu Hai?)" },
    diagram: {
      key: "linearVsNonlinear",
      label: "Linear Straight-Line vs Non-Linear Saturation",
      sub: "Principle of Superposition",
      captionEn: "Linear = Double input gives exact double output. Non-linear = Bends, saturates, or sticks!",
      captionHi: "Linear matlab: Input double toh Output bhi pakka double! Non-linear mein machine ruk jati hai ya tedha chalti hai."
    },
    bodyEn: `
      <p>A system is <strong>Linear</strong> if and only if it obeys the <strong>Principle of Superposition</strong> (two mandatory laws):</p>
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Rule 1: Homogeneity (Scaling)</h4><p>If Input $x$ gives Output $y$, then $k\\cdot x$ MUST give $k\\cdot y$! (1 candy = ₹2 &rArr; 5 candies = ₹10).</p></div>
        <div class="mini-box indigo"><h4>Rule 2: Additivity</h4><p>If $x_1 \\to y_1$ and $x_2 \\to y_2$, then $(x_1 + x_2) \\to (y_1 + y_2)$! Two inputs together simply add outputs cleanly.</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🧪 Quick Math Test: Spot Linear vs Non-Linear Equations</div>
        <ul>
          <li><strong>$y = 3x$:</strong> Double $x$ ($2 \\to 4$), $y$ doubles ($6 \\to 12$). <strong>LINEAR!</strong></li>
          <li><strong>$y = x^2$:</strong> $x=2 \\to y=4$, but $x=4 \\to y=16$ (not $8$!). <strong>NON-LINEAR!</strong></li>
          <li><strong>$y = 2x + 5$:</strong> Notice $+5$ offset! At $x=0, y=5 \\neq 0$, so doubling $x$ doesn't double $y$ &rArr; <strong>Non-Linear!</strong></li>
        </ul>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Common Real-World Non-Linearities</div>
        <p><strong>Saturation</strong> (speaker hits max volume), <strong>Dead-Zone</strong> (small push won't move heavy box due to friction), and <strong>Backlash</strong> (loose gap between gear teeth).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 Linearization Trick (Small-Signal Model)</div>
        <p>Almost all real systems are slightly non-linear! Engineers zoom in around a tiny operating point (like $24^\\circ\\text{C}$) where any smooth curve looks like a straight tangent line — letting linear math work accurately!</p>
      </div>`,
    bodyHi: `
      <p>Koi system <strong>Linear</strong> tabhi kehlata hai jab wo <strong>Principle of Superposition</strong> ke 2 aasaan rules maane:</p>
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Rule 1: Homogeneity (Scaling)</h4><p>Agar Input ko $k$ guna badhao toh Output bhi theek $k$ guna badhe! (1 toffee = ₹2 toh 5 toffee = ₹10).</p></div>
        <div class="mini-box indigo"><h4>Rule 2: Additivity</h4><p>Agar Input A se Output 1 aur Input B se Output 2 milta hai, toh $(A+B)$ saath dene par $(Output_1 + Output_2)$ milega!</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🧪 Aasaan Test: Kaun Linear Hai aur Kaun Nahi?</div>
        <ul>
          <li><strong>$y = 3x$:</strong> Input double kiya ($2 \\to 4$), toh Output bhi double ($6 \\to 12$) hua. <strong>LINEAR!</strong></li>
          <li><strong>$y = x^2$:</strong> $x=2 \\to 4$, par $x=4 \\to 16$ ho gaya (8 nahi!). <strong>NON-LINEAR!</strong></li>
          <li><strong>$y = 2x + 5$:</strong> Isme $+5$ alag se juda hai ($x=0$ par $y=5$)! Double karne par hisaab bigadta hai &rarr; <strong>NON-LINEAR!</strong></li>
        </ul>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Asli Machines Ki 3 Non-Linearities</div>
        <p><strong>Saturation</strong> (full volume ke baad aawaz na badhna), <strong>Dead-Zone</strong> (halka dhakka lagane par bhaari dabba na hilna), aur <strong>Backlash</strong> (gears ke beech dhilapan).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 Linearization Trick (Chhoti Range Mein Seedhi Line)</div>
        <p>Asli duniya ki har machine thodi non-linear hoti hai! Engineers ek chhoti operating range (jaise $24^\\circ\\text{C}$ ke aas-paas) par curve ko seedhi line maan kar linear math laga dete hain!</p>
      </div>`
  },

  {
    id: "m8", page: 8, accent: "indigo", topicGroup: "topic1",
    cat: { en: "1. Classification", hi: "1. Prakaar" },
    title: { en: "8. Time-Invariant (LTI) vs Time-Varying Systems", hi: "8. Time-Invariant (LTI) vs Time-Varying Systems" },
    diagram: {
      key: "ltiVsLtv",
      label: "Constant Parameters vs Changing Parameters",
      sub: "LTI = Linear Time-Invariant",
      captionEn: "In an LTI system, shifting the input by 2 hours only shifts the output by 2 hours — shape stays identical!",
      captionHi: "LTI system aaj subah bhi waisa kaam karega aur shaam ko bhi — bas waqt aage khiskega, response ka shape bilkul same rahega!"
    },
    bodyEn: `
      <ul>
        <li><strong>Time-Invariant System:</strong> Physical parameters (Resistance $R$, Inductance $L$, Capacitance $C$, Mass $m$) stay constant forever. Differential equation coefficients are plain fixed numbers (e.g., $2\\frac{dy}{dt} + 5y = x$).</li>
        <li><strong>Time-Varying System:</strong> Parameters change as time $t$ passes (e.g., $t \\cdot \\frac{dy}{dt} + 5y = x$). Classic example: <strong>Space Rocket</strong> — fuel burns every second so mass $m(t)$ drops rapidly!</li>
      </ul>
      <div class="callout formula">
        <div class="math-big">LTI System = Linear + Time-Invariant</div>
        <p style="margin:0; font-size:0.86rem;">Entire Unit 1 to Unit 5 of Linear Control Systems studies <strong>LTI Systems</strong> because their Transfer Function $G(s)$ stays constant!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Exam Shortcut to Spot Time-Varying Equations</div>
        <p>If $t$ appears directly multiplying $y(t)$ or $x(t)$ (like $y(t) = t\\cdot x(t)$), it is <strong>Time-Varying</strong>. If only constants multiply derivatives (like $3\\frac{d^2y}{dt^2} + 4y = x$), it is <strong>Time-Invariant</strong>! Another example: human aging vocal cords or a battery losing charge over hours.</p>
      </div>
      <div class="grid-2">
        <div class="mini-box teal"><h4>Shift-Invariance Test</h4><p>Apply $x(t) \\to y(t)$. Now delay input $x(t - t_0)$. If output is exactly $y(t - t_0)$, system is <strong>LTI</strong>!</p></div>
        <div class="mini-box amber"><h4>Why LTI Matters</h4><p>LTI systems convert differential equations into easy algebra via <strong>Laplace Transform</strong> ($s$-domain)!</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🏏 Cricket / Tea Analogy for LTI</div>
        <p>Boiling 1 cup of tea takes 3 minutes today at 9 AM AND 3 minutes tomorrow at 5 PM — the kettle is <strong>Time-Invariant</strong>. A car whose brakes wear out over months is <strong>Time-Varying</strong>!</p>
      </div>`,
    bodyHi: `
      <ul>
        <li><strong>Time-Invariant System:</strong> Machine ke parts ($R, L, C, Mass$) samay ke saath nahi badalte. Equation mein sirf fixed numbers hote hain (jaise $2\\frac{dy}{dt} + 5y = x$).</li>
        <li><strong>Time-Varying System:</strong> Jisme samay ke saath machine ke parts badal jayein (jaise $t \\cdot y(t)$). Sabse mast example: <strong>Space Rocket</strong> — har second fuel jalne se rocket ka wazan $m(t)$ halka hota jata hai!</li>
      </ul>
      <div class="callout formula">
        <div class="math-big">LTI System = Linear + Time-Invariant</div>
        <p style="margin:0; font-size:0.86rem;">Is poore subject mein hum <strong>LTI Systems</strong> padhte hain kyunki inka Transfer Function $G(s)$ hamesha fixed rehta hai!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Exam Shortcut Trick</div>
        <p>Agar equation mein $t$ seedha $x(t)$ ya $y(t)$ se multiply ho raha ho (jaise $y(t) = t\\cdot x(t)$), toh wo <strong>Time-Varying</strong> hai; warna agar sirf constant numbers hain toh <strong>Time-Invariant</strong>!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box teal"><h4>Shift-Invariance Test</h4><p>Agar input $t_0$ der se dene par output bhi exact $t_0$ der se aaye (shape same rahe), toh wo <strong>LTI</strong> hai!</p></div>
        <div class="mini-box amber"><h4>LTI Ka Sabse Bada Fayda</h4><p>LTI systems mein mushkil calculus ki jagah seedha aasaan <strong>Laplace Transform</strong> ($s$-domain) lag jata hai!</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">☕ Chai Banane Wala LTI Example</div>
        <p>1 cup chai banane mein aaj subah bhi 3 minute lagte hain aur kal shaam ko bhi 3 minute — yeh <strong>Time-Invariant</strong> hai! Par purani gadi ke ghisne wale brake <strong>Time-Varying</strong> hain!</p>
      </div>`
  },

  {
    id: "m9", page: 9, accent: "teal", topicGroup: "topic1",
    cat: { en: "1. Classification", hi: "1. Prakaar" },
    title: { en: "9. Continuous vs Discrete & SISO vs MIMO Systems", hi: "9. Continuous vs Digital (Discrete) aur SISO vs MIMO" },
    diagram: {
      key: "contVsDisc",
      label: "Analog vs Digital & Single vs Multi-Channel",
      sub: "Modern Computer Control",
      captionEn: "Analog signals flow smoothly; Digital signals take snapshots every T seconds. SISO has 1 input/1 output; MIMO has many!",
      captionHi: "Continuous signal bina ruke behta hai; Discrete signal har T second mein sample leta hai. SISO mein 1 rasta, MIMO mein kai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Continuous-Time (Analog)</h4><p>Signals exist at every tiny instant $t$. Analyzed using <strong>Laplace Transform</strong>. Example: Mercury thermometer, op-amp circuit.</p></div>
        <div class="mini-box"><h4>Discrete-Time (Digital)</h4><p>Signals sampled at regular ticks $0, T, 2T...$ Analyzed using <strong>Z-Transform</strong>. Example: Arduino / microcontroller drone.</p></div>
        <div class="mini-box violet"><h4>SISO (Single-Input Single-Output)</h4><p>1 command in, 1 output out. Example: Room heater (1 temp knob &rarr; 1 room temp).</p></div>
        <div class="mini-box amber"><h4>MIMO (Multi-Input Multi-Output)</h4><p>Many commands, many outputs interacting! Example: Airplane autopilot (altitude, pitch, roll, speed together).</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔄 Causal vs Non-Causal &amp; Static vs Dynamic</div>
        <p>• <strong>Causal System:</strong> Output depends only on present &amp; past inputs (ALL real physical machines!). <strong>Non-Causal:</strong> Needs future inputs.<br>• <strong>Static (Memoryless):</strong> Output depends only on current input (pure resistor $V=IR$). <strong>Dynamic (Memory):</strong> Depends on past history too (capacitor, inductor, tank water level).</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔌 Bridging Analog &amp; Digital (ADC &amp; DAC)</div>
        <p>Real plants are analog, while modern controllers are digital chips! An <strong>ADC (Sampler)</strong> converts sensor analog voltage into numbers; a <strong>DAC (Zero-Order Hold)</strong> converts digital commands back into smooth voltage!</p>
      </div>
      <div class="callout">
        <div class="callout-title">📝 2-Mark Quick Classification Check</div>
        <p><strong>• Human Body:</strong> Continuous + MIMO + Non-linear. &nbsp;<strong>• Arduino Smart Car:</strong> Discrete + MIMO. &nbsp;<strong>• Simple Room Heater:</strong> Continuous + SISO!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Continuous-Time (Analog)</h4><p>Har ek pal signal maujood hota hai. Iske liye <strong>Laplace Transform</strong> lagta hai. Example: Analog fan dimmer.</p></div>
        <div class="mini-box"><h4>Discrete-Time (Digital)</h4><p>Computer ya Arduino har thode second mein reading leta hai. Iske liye <strong>Z-Transform</strong> lagta hai.</p></div>
        <div class="mini-box violet"><h4>SISO (1 Input, 1 Output)</h4><p>Ek command do, ek output lo. Example: Electric press (1 knob &rarr; 1 garmi).</p></div>
        <div class="mini-box amber"><h4>MIMO (Multi-Input Multi-Output)</h4><p>Ek saath kai inputs aur kai outputs! Example: Airplane autopilot (speed, height, direction sab ek saath).</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔄 Causal aur Static vs Dynamic (Extra Exam Points)</div>
        <p>• <strong>Causal:</strong> Jo sirf abhi ya purane input par chale (saari asli machines!).<br>• <strong>Static (Bina Memory):</strong> Sirf abhi ke input par chale (Resistor $V=IR$). <strong>Dynamic (Memory Wala):</strong> Jo purana hisaab yaad rakhe (Capacitor, Paani ki tanki).</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔌 Analog aur Digital Ka Jod (ADC &amp; DAC)</div>
        <p>Asli machine analog hoti hai aur computer digital! <strong>ADC (Sampler)</strong> sensor ke analog signal ko number mein badalta hai, aur <strong>DAC</strong> chip ke order ko wapas motor ke liye smooth voltage banata hai!</p>
      </div>
      <div class="callout">
        <div class="callout-title">📝 2-Mark Quick Exam Check</div>
        <p><strong>• Sharir:</strong> Continuous + MIMO + Non-linear. &nbsp;<strong>• Arduino Robot:</strong> Discrete + MIMO. &nbsp;<strong>• Simple Heater:</strong> Continuous + SISO!</p>
      </div>`
  },

  {
    id: "m10", page: 10, accent: "amber", topicGroup: "topic2",
    cat: { en: "2. Open vs Closed", hi: "2. Open vs Closed" },
    title: { en: "10. Open-Loop Control System — Deep Dive ('Blindfolded System')", hi: "10. Open-Loop Control System — Gehrai Se ('Aankh Band System')" },
    diagram: {
      key: "openLoop",
      label: "Open-Loop Control System Block Diagram",
      sub: "One-Way Signal Flow",
      captionEn: "Control action depends ONLY on input R(s) and is completely blind to actual output C(s)!",
      captionHi: "Controller ko bilkul pata nahi hota ki bahar output sahi bana ya nahi — rasta sirf ek-tarfa hai!"
    },
    bodyEn: `
      <p>An <strong>Open-Loop System</strong> (non-feedback system) is one in which the control action is completely <strong>independent of the output</strong>. The machine just executes pre-calibrated commands blindly without ever looking back.</p>
      <div class="callout analogy">
        <div class="callout-title">🙈 Blindfolded Archery Analogy</div>
        <p>Imagine an archer wearing a blindfold. Someone tells him "Aim 30° up and shoot!" If a sudden wind blows the arrow off target, he never sees where it landed, so he shoots the next arrow wrong again!</p>
      </div>
      <div class="callout formula">
        <div class="math-big">Open-Loop Output: $C(s) = G(s) \\cdot R(s) + \\text{Disturbance}$</div>
        <p style="margin:0; font-size:0.85rem;">Notice there is NO sensor and NO minus/correction term to cancel disturbances!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔍 2-Second Test &amp; Key Requirement</div>
        <p>Ask: <em>"Does this machine measure its own output to adjust itself?"</em> If <strong>NO</strong>, it is Open-Loop! Open-loop systems rely 100% on accurate <strong>initial calibration</strong> — if voltage drops or parts wear out, output drifts immediately.</p>
      </div>
      <div class="grid-2">
        <div class="mini-box amber"><h4>What Calibration Means</h4><p>Factory engineers pre-map dial marks (1, 2, 3...) to expected output assuming fixed supply voltage and room load.</p></div>
        <div class="mini-box"><h4>Core Building Blocks</h4><p>Only 2 forward blocks: <strong>Controller</strong> (timer/switch) &rarr; <strong>Plant</strong> (heater/motor). Zero sensors!</p></div>
      </div>`,
    bodyHi: `
      <p><strong>Open-Loop System</strong> mein output ka wapas controller par <strong>koi asar nahi padta</strong>. Machine bas aankh band karke diye gaye timer ya setting par chalti rehti hai aur kabhi mudkar check nahi karti.</p>
      <div class="callout analogy">
        <div class="callout-title">🙈 Aankh Par Patti Baandhkar Teer Chalana</div>
        <p>Socho ek teerandaaz ki aankh par patti bandhi hai. Agar hawa teer ko uda kar kahin aur le jaye, toh use pata hi nahi chalega ki teer nishane par laga ya nahi — wo agla teer bhi galat chalayega!</p>
      </div>
      <div class="callout formula">
        <div class="math-big">Open-Loop Output: $C(s) = G(s) \\cdot R(s) + \\text{Disturbance}$</div>
        <p style="margin:0; font-size:0.85rem;">Yahaan disturbance ko ghatane wala koi bhi feedback nahi hai!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔍 Pehchanne Ka 2-Second Test</div>
        <p>Bas ek sawal pucho: <em>"Kya yeh machine apna output khud naap kar galti sudharti hai?"</em> Agar jawab <strong>NAHI</strong> hai (bas timer ya dial par chalti hai), toh wo pakka <strong>Open-Loop</strong> hai! Iska bharosa sirf sahi calibration par hota hai.</p>
      </div>
      <div class="grid-2">
        <div class="mini-box amber"><h4>Calibration Kya Hai?</h4><p>Company pehle se dial par number (1, 2, 3) set kar deti hai — yeh maankar ki bijli aur load hamesha same rahenge.</p></div>
        <div class="mini-box"><h4>Isme Sirf 2 Blocks</h4><p>Bas <strong>Controller</strong> (timer/knob) &rarr; <strong>Plant</strong> (heater/motor). Beech mein koi sensor ya feedback wire nahi!</p></div>
      </div>`
  },

  {
    id: "m11", page: 11, accent: "maroon", topicGroup: "topic2",
    cat: { en: "2. Open vs Closed", hi: "2. Open vs Closed" },
    title: { en: "11. Open-Loop Systems: Advantages, Limitations & Best Uses", hi: "11. Open-Loop Ke Fayde, Nuksan aur Kab Use Karein?" },
    diagram: {
      key: "openTradeoff",
      label: "Open-Loop Pros & Cons Scorecard",
      sub: "Cheap & Simple vs Inaccurate",
      captionEn: "Engineers STILL use open-loop when sensors are too costly or disturbances are negligible!",
      captionHi: "Sasta aur stable hone ki wajah se aaj bhi kai sasti machines mein Open-Loop hi lagaya jata hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>5 Big Advantages</h4><ul><li>Simple construction &amp; compact size</li><li>Very low cost (no expensive sensor needed)</li><li>Always stable (zero oscillation risk)</li><li>Easy maintenance &amp; troubleshooting</li><li>Fast when input-output relation is fixed</li></ul></div>
        <div class="mini-box"><h4>5 Major Disadvantages</h4><ul><li>Inaccurate if external disturbance enters</li><li>Needs frequent manual recalibration</li><li>Output drifts when parts age or heat up</li><li>Cannot correct mistakes automatically</li><li>Narrow bandwidth (sluggish response)</li></ul></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Exam Question: "When is Open-Loop preferred over Closed-Loop?"</div>
        <p>Use Open-Loop when: <strong>(1)</strong> Input-to-output behavior is predictable, <strong>(2)</strong> External disturbances are tiny, and <strong>(3)</strong> Measuring the output is impossible or way too expensive (e.g., putting a camera sensor inside a ₹1,000 bread toaster makes no sense!).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📌 Common Misconception Warning</div>
        <p>Many students think <em>"Open-Loop means BAD"</em> — WRONG! Stepper motors in 3D printers, microwave timers, and coffee makers use open-loop on purpose because it is reliable, cheap, and never oscillates!</p>
      </div>
      <div class="callout">
        <div class="callout-title">⚡ Rapid Exam Spotter (Open-Loop or Not?)</div>
        <p><strong>• Electric Fan Regulator:</strong> Open-loop (no air-speed sensor) | <strong>• Microwave Timer:</strong> Open-loop | <strong>• Water Geyser (with Thermostat):</strong> Closed-loop | <strong>• Immersion Heating Rod:</strong> Open-loop!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>5 Bade Fayde</h4><ul><li>Design bilkul simple hota hai</li><li>Bahut sasta (mehenga sensor nahi chahiye)</li><li>Hamesha stable rehta hai</li><li>Repair aur maintenance aasaan hai</li><li>Chhote fixed kaam ke liye badhiya</li></ul></div>
        <div class="mini-box"><h4>5 Bade Nuksan</h4><ul><li>Disturbance aate hi output galat</li><li>Baar-baar manual calibration chahiye</li><li>Parts purane/garam hone par galti badhti hai</li><li>Apni galti khud nahi sudhar sakta</li><li>Bandwidth kam hoti hai</li></ul></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 Exam Sawal: "Open-Loop Kab Best Hota Hai?"</div>
        <p>Jab <strong>(1)</strong> Kaam simple aur predictable ho, <strong>(2)</strong> Bahari disturbance kam ho, aur <strong>(3)</strong> Sensor lagana mehenga ya mushkil ho (jaise ₹1,000 ke toaster mein camera sensor lagana bekaar hai!).</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📌 Galatfahmi Door Karein</div>
        <p>Aisa bilkul nahi hai ki Open-Loop bekaar hota hai! Microwave timer, 3D printer ke stepper motor, aur saste coffee maker mein jaan-boojhkar Open-Loop use hota hai kyunki yeh sasta aur 100% stable hota hai.</p>
      </div>
      <div class="callout">
        <div class="callout-title">⚡ Exam Mein Turant Pehchano (Open-Loop Hai Ya Nahi?)</div>
        <p><strong>• Fan Regulator:</strong> Open-loop | <strong>• Microwave Timer:</strong> Open-loop | <strong>• Thermostat Wala Geyser:</strong> Closed-loop | <strong>• Paani Garam Karne Ki Seedhi Rod:</strong> Open-loop!</p>
      </div>`
  },

  {
    id: "m12", page: 12, accent: "teal", topicGroup: "topic2",
    cat: { en: "2. Open vs Closed", hi: "2. Open vs Closed" },
    title: { en: "12. Closed-Loop Control System — Deep Dive ('Smart Self-Checker')", hi: "12. Closed-Loop Control System — Gehrai Se ('Samajhdar System')" },
    diagram: {
      key: "closedLoop",
      label: "Canonical Closed-Loop (Negative Feedback) Diagram",
      sub: "Draw This Neatly in Every Exam!",
      captionEn: "Closed-loop forms a complete circle (loop): Output C(s) feeds back through H(s) to correct Error E(s)!",
      captionHi: "Output C(s) wapas H(s) se hokar aage aata hai aur ek poora chakkar (Loop) banata hai — isliye iska naam Closed-Loop hai!"
    },
    bodyEn: `
      <p>A <strong>Closed-Loop Control System</strong> (Feedback System) continuously measures the actual output, compares it against the desired reference input, and uses the error signal to drive the output until the error shrinks toward zero.</p>
      <div class="callout analogy">
        <div class="callout-title">🚿 Kid-Friendly Story: Taking a Warm Shower</div>
        <p>You want comfortable warm water (<strong>Reference</strong>). You feel the water with your hand (<strong>Sensor</strong>). If it feels too cold (<strong>Error</strong>), your brain (<strong>Controller</strong>) tells your hand (<strong>Actuator</strong>) to open the hot tap slightly more. You keep adjusting until it feels just right!</p>
      </div>
      <ul>
        <li><strong>Forward Path $G(s)$:</strong> Path going left-to-right from Error $E(s)$ to Output $C(s)$.</li>
        <li><strong>Feedback Path $H(s)$:</strong> Path going right-to-left from Output $C(s)$ back to Summing Point.</li>
        <li><strong>Open-Loop Transfer Function (OLTF):</strong> Loop product $G(s)\\cdot H(s)$!</li>
        <li><strong>Closed-Loop Transfer Function (CLTF):</strong> $\\frac{C(s)}{R(s)} = \\frac{G(s)}{1 + G(s)H(s)}$.</li>
      </ul>
      <div class="callout tip">
        <div class="callout-title">⚠️ Exam Terminology Trap: OLTF vs CLTF</div>
        <p>Even in a Closed-Loop system, teachers ask for <strong>OLTF</strong> ($= G(s)H(s)$ — the product around the open loop) vs <strong>CLTF</strong> ($= \\frac{G(s)}{1 + G(s)H(s)}$ — overall input-to-output ratio)!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔁 4-Stage Continuous Closed-Loop Cycle</div>
        <p><strong>1. Measure</strong> ($B = HC$) &rarr; <strong>2. Compare</strong> ($E = R - B$) &rarr; <strong>3. Compute &amp; Act</strong> ($C = GE$) &rarr; <strong>4. Repeat</strong> continuously until $E \\approx 0$!</p>
      </div>`,
    bodyHi: `
      <p><strong>Closed-Loop System</strong> mein ek poora gol chakkar (Loop) banta hai. Sensor lagatar asli output ko check karke target se milata hai, aur jab tak galti zero na ho, machine ko chalata rehta hai.</p>
      <div class="callout analogy">
        <div class="callout-title">🚿 Bachho Wala Example: Garm Paani Se Nahana</div>
        <p>Aapko gunguna paani chahiye (<strong>Target</strong>). Aap haath lagakar dekhte ho (<strong>Sensor</strong>). Agar paani thanda laga (<strong>Error</strong>), toh dimag (<strong>Controller</strong>) haath se garam nal thoda aur kholta hai — jab tak sahi temperature na mil jaye!</p>
      </div>
      <ul>
        <li><strong>Forward Path $G(s)$:</strong> Left se Right jane wala seedha rasta.</li>
        <li><strong>Feedback Path $H(s)$:</strong> Right se Left wapas aane wala rasta.</li>
        <li><strong>Loop Gain (OLTF):</strong> Dono ka guna $G(s)\\cdot H(s)$!</li>
        <li><strong>Closed-Loop Transfer Function (CLTF):</strong> $\\frac{C(s)}{R(s)} = \\frac{G(s)}{1 + G(s)H(s)}$.</li>
      </ul>
      <div class="callout tip">
        <div class="callout-title">⚠️ Exam Mein OLTF vs CLTF Mein Confuse Mat Hona</div>
        <p>Closed-loop mein bhi <strong>OLTF</strong> ka matlab hota hai poore loop ka product $G(s)H(s)$, jabki <strong>CLTF</strong> ka matlab hota hai poora formula $\\frac{G(s)}{1 + G(s)H(s)}$!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🔁 Closed-Loop Ka 4-Step Lagatar Chakkar</div>
        <p><strong>1. Naapo</strong> ($B = HC$) &rarr; <strong>2. Milao</strong> ($E = R - B$) &rarr; <strong>3. Sudharo</strong> ($C = GE$) &rarr; <strong>4. Dohrao</strong> jab tak galti $E \\approx 0$ na ho jaye!</p>
      </div>`
  },

  {
    id: "m13", page: 13, accent: "violet", topicGroup: "topic2",
    cat: { en: "2. Open vs Closed", hi: "2. Open vs Closed" },
    title: { en: "13. Summing Points, Take-Off Points & Negative vs Positive Feedback", hi: "13. Summing Point, Take-Off Point aur Negative vs Positive Feedback" },
    diagram: {
      key: "negVsPos",
      label: "Negative Feedback Stabilization vs Positive Feedback Runaway",
      sub: "Why Minus Sign is Hero!",
      captionEn: "Negative feedback pulls errors DOWN to zero. Positive feedback pushes errors UP until saturation/crash!",
      captionHi: "Negative feedback galti ko dabakar shant karta hai; Positive feedback galti ko badhakar system phod deta hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Negative Feedback (−)</h4><p>Feedback is <strong>subtracted</strong> from Reference: $E = R - B$.<br>If output gets too high, Error becomes negative and pulls output DOWN. Result: <strong>Accurate &amp; Stable!</strong></p></div>
        <div class="mini-box"><h4>Positive Feedback (+)</h4><p>Feedback is <strong>added</strong> to Reference: $E = R + B$.<br>Higher output creates even bigger Error &rarr; explodes! Used ONLY in <em>Oscillators</em> (to create sine/square waves).</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚫ Summing Point vs Take-Off Point (Rules!)</div>
        <ul>
          <li><strong>Summing Point (Circle $\\oplus$):</strong> Combines 2 or more incoming signals by adding ($+$) or subtracting ($-$). Can have many inputs, ONLY 1 output arrow!</li>
          <li><strong>Take-Off Point (Solid Dot $\\bullet$):</strong> Splits one wire into 2 or more copies of the exact same signal WITHOUT reducing its strength!</li>
        </ul>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🎤 Real-Life Positive Feedback Sound</div>
        <p>Ever heard a loud screeching <em>"BEEEEEP"</em> when a microphone gets too close to a speaker? Sound enters mic &rarr; speaker makes it louder &rarr; louder sound re-enters mic &rarr; instant ear-splitting Positive Feedback!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📌 Golden Rule for Drawing Summing &amp; Take-Off Points</div>
        <p>You can swap two adjacent Summing Points freely, or combine them into one big circle — but you <strong>cannot</strong> jump a Summing Point across a Take-Off Point without adjusting the block gain $G$!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box emerald"><h4>Negative Feedback (−)</h4><p>Feedback ko Target mein se <strong>ghataya</strong> jata hai: $E = R - B$.<br>Agar speed zyada hui toh Error kam hokar speed ghata dega. Result: <strong>Accurate aur Stable!</strong></p></div>
        <div class="mini-box"><h4>Positive Feedback (+)</h4><p>Feedback ko Target mein <strong>jod</strong> diya jata hai: $E = R + B$.<br>Output badha toh error aur badh gaya — yeh sirf Oscillators mein tarangein (waves) banane ke kaam aata hai.</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚫ Summing Point vs Take-Off Point (Rules!)</div>
        <ul>
          <li><strong>Summing Point (Gol Circle $\\oplus$):</strong> 2 ya zyada aate hue signals ko jodta ($+$) ya ghatata ($-$) hai. Andar kai teer aa sakte hain, bahar sirf 1 teer nikalta hai!</li>
          <li><strong>Take-Off Point (Kaala Dot $\\bullet$):</strong> Ek wire se bina taqaat kam kiye signal ki exact photocopy doosre raste par bhejta hai!</li>
        </ul>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🎤 Stage Par Mic Ki "CEEEEN" Aawaz (Positive Feedback!)</div>
        <p>Jab speaker ke paas mic le jate hain toh achanak tez "ceeeeen" aawaz aati hai — kyunki mic ki aawaz speaker se badhkar wapas mic mein jati hai aur har chakkar mein badhti chali jati hai!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📌 Summing aur Take-Off Point Ka Zaroori Niyam</div>
        <p>Do paas wale Summing Points ko aapas mein badal sakte hain, par ek Summing Point aur Take-Off Point ko bina block $G$ adjust kiye seedha aage-peeche nahi khiska sakte!</p>
      </div>`
  },

  {
    id: "m14", page: 14, accent: "maroon", topicGroup: "topic2",
    cat: { en: "2. Derivation", hi: "2. Derivation" },
    title: { en: "14. Baby-Step Proof of Closed-Loop Formula T(s) = G / (1 + GH)", hi: "14. Formula Proof: T(s) = G / (1 + GH) Kaise Aaya? (4 Aasaan Steps)" },
    diagram: {
      key: "derivationBox",
      label: "4-Step Algebraic Block Reduction Proof",
      sub: "Zero Memorization Needed",
      captionEn: "If you ever forget the formula in an exam, re-derive it in 20 seconds using these 4 lines!",
      captionHi: "Agar exam mein formula bhool bhi jao, toh in 4 chhoti lines se 20 second mein khud bana loge!"
    },
    bodyEn: `
      <ol>
        <li><strong>Look at Summing Point:</strong> Error equals Target minus Feedback:<br>$E(s) = R(s) - B(s)$</li>
        <li><strong>Look at Feedback Block:</strong> Feedback equals Sensor gain times Output:<br>$B(s) = H(s) \\cdot C(s)$ &rarr; Put in Step 1: $E(s) = R(s) - H(s)C(s)$</li>
        <li><strong>Look at Forward Block:</strong> Output equals Forward gain times Error:<br>$C(s) = G(s)\\cdot E(s) = G(s)[R(s) - H(s)C(s)] = G(s)R(s) - G(s)H(s)C(s)$</li>
        <li><strong>Move all $C(s)$ to Left Side &amp; Factor:</strong><br>$C(s) + G(s)H(s)C(s) = G(s)R(s)$ &rArr; $C(s)[1 + G(s)H(s)] = G(s)R(s)$</li>
      </ol>
      <div class="callout formula">
        <div class="math-big">Negative: $T(s) = \\frac{G(s)}{1 + G(s)H(s)}$ &nbsp;|&nbsp; Positive: $T(s) = \\frac{G(s)}{1 - G(s)H(s)}$</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Why Sign Flips + Tiny Verification ($G=6, H=0.5, R=4$)</div>
        <p>When $-GHC$ crosses $=$ from right to left, it becomes <strong>$+GHC$</strong>. Let's verify: $T = \\frac{6}{1 + 6(0.5)} = \\frac{6}{4} = 1.5 \\Rightarrow C = 1.5 \\times 4 = 6$. Now check loop: $B = 0.5\\times 6 = 3$, $E = 4 - 3 = 1$, and $C = G\\cdot E = 6\\times 1 = 6$ ✓ Exact match!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Bonus Error Ratio $\\frac{E(s)}{R(s)}$</h4><p>Since $E = \\frac{C}{G}$ and $\\frac{C}{R} = \\frac{G}{1+GH}$, we immediately get $\\frac{E(s)}{R(s)} = \\frac{1}{1 + G(s)H(s)}$!</p></div>
        <div class="mini-box teal"><h4>Bonus Feedback Ratio $\\frac{B(s)}{R(s)}$</h4><p>Since $B = H\\cdot C$, dividing by $R$ gives $\\frac{B(s)}{R(s)} = \\frac{G(s)H(s)}{1 + G(s)H(s)}$ (approaches $1$ for large $GH$!).</p></div>
      </div>`,
    bodyHi: `
      <ol>
        <li><strong>Summing Circle Dekho:</strong> Galti = Target minus Feedback:<br>$E(s) = R(s) - B(s)$</li>
        <li><strong>Feedback Box Dekho:</strong> $B(s) = H(s)\\cdot C(s)$ &rarr; Ise Step 1 mein rakho:<br>$E(s) = R(s) - H(s)C(s)$</li>
        <li><strong>Aage Wala Box Dekho:</strong> Output = G &times; Error:<br>$C(s) = G(s)[R(s) - H(s)C(s)] = G(s)R(s) - G(s)H(s)C(s)$</li>
        <li><strong>Saare $C(s)$ Left Side Lao aur Common Lo:</strong><br>$C(s)[1 + G(s)H(s)] = G(s)R(s)$ &rarr; Bas $\\frac{C(s)}{R(s)}$ nikaal lo!</li>
      </ol>
      <div class="callout formula">
        <div class="math-big">Negative: $T(s) = \\frac{G(s)}{1 + G(s)H(s)}$ &nbsp;|&nbsp; Positive: $T(s) = \\frac{G(s)}{1 - G(s)H(s)}$</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Number Rakhkar Pakka Check ($G=6, H=0.5, R=4$)</div>
        <p>Formula se $T = \\frac{6}{1 + 3} = 1.5 \\Rightarrow C = 1.5 \\times 4 = 6$. Ab chakkar check karo: $B = 0.5 \\times 6 = 3$, $E = 4 - 3 = 1$, aur $C = G\\cdot E = 6\\times 1 = 6$ ✓ Bilkul sahi baitha!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Error Ratio $\\frac{E(s)}{R(s)}$</h4><p>Kyunki $E = \\frac{C}{G}$, seedha milta hai $\\frac{E(s)}{R(s)} = \\frac{1}{1 + G(s)H(s)}$!</p></div>
        <div class="mini-box teal"><h4>Feedback Ratio $\\frac{B(s)}{R(s)}$</h4><p>Kyunki $B = H\\cdot C$, isliye $\\frac{B(s)}{R(s)} = \\frac{G(s)H(s)}{1 + G(s)H(s)}$!</p></div>
      </div>`
  },

  {
    id: "m15", page: 15, accent: "indigo", topicGroup: "topic2",
    cat: { en: "2. Open vs Closed", hi: "2. Open vs Closed" },
    title: { en: "15. Unity Feedback (H = 1) vs Non-Unity Feedback (H ≠ 1)", hi: "15. Unity Feedback (H = 1) aur Non-Unity Feedback (H ≠ 1)" },
    diagram: {
      key: "unityVsNon",
      label: "Unity vs Non-Unity Feedback Architecture",
      sub: "Very Common in Numericals!",
      captionEn: "Whenever a question says 'Unity Feedback System', immediately set H(s) = 1!",
      captionHi: "Sawal mein jab bhi likha ho 'Unity Feedback', turant samajh jao H(s) = 1 rakhna hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Unity Feedback System</h4><p>No extra block in feedback wire ($H(s) = 1$). Output is directly compared with Input.<br><strong>Error:</strong> $E(s) = R(s) - C(s)$<br><strong>Transfer Function:</strong> $T(s) = \\frac{G(s)}{1 + G(s)}$</p></div>
        <div class="mini-box violet"><h4>Non-Unity Feedback System</h4><p>Sensor has its own gain/dynamics $H(s) \\neq 1$ (e.g., $H = 0.2$ or $\\frac{2}{s+1}$).<br><strong>Actuating Error:</strong> $E_a(s) = R(s) - H(s)C(s)$<br><strong>Transfer Function:</strong> $T(s) = \\frac{G(s)}{1 + G(s)H(s)}$</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚠️ Characteristic Equation (Super Important!)</div>
        <p>The denominator $1 + G(s)H(s) = 0$ is called the <strong>Characteristic Equation</strong> — its roots (closed-loop poles) decide whether the whole system is stable, slow, fast, or oscillating!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🔄 Why Do Sensors Need $H(s) \\neq 1$?</div>
        <p>In real machines, Input might be Voltage (Volts) while Output is Speed (RPM) or Temperature (°C). You cannot subtract RPM from Volts! So sensor $H(s)$ converts RPM or °C back into Volts cleanly.</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🪄 Converting Non-Unity to Equivalent Unity Feedback</div>
        <p>Want to apply Unity Feedback formulas when $H(s) \\neq 1$? Simply replace the forward path by $G_{eq}(s) = \\frac{G(s)}{1 + G(s)[H(s) - 1]}$ inside a Unity Feedback loop ($H_{eq} = 1$) — both give identical $T(s) = \\frac{G}{1+GH}$!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Unity Feedback System</h4><p>Neeche wale wire mein koi dabba nahi hota ($H(s) = 1$). Output seedha target se milaya jata hai.<br><strong>Transfer Function:</strong> $T(s) = \\frac{G(s)}{1 + G(s)}$</p></div>
        <div class="mini-box violet"><h4>Non-Unity Feedback System</h4><p>Sensor ka khud ka gain $H(s) \\neq 1$ hota hai (jaise $H = 0.2$).<br><strong>Transfer Function:</strong> $T(s) = \\frac{G(s)}{1 + G(s)H(s)}$</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚠️ Characteristic Equation (Bahut Zaroori!)</div>
        <p>Formula ke neeche wale hisse $1 + G(s)H(s) = 0$ ko <strong>Characteristic Equation</strong> kehte hain — yahi batati hai ki system stable rahega, tez chalega ya oscillate karega!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🔄 Sensor Box $H(s)$ Kyu Lagate Hain?</div>
        <p>Socho input Voltage (Volts) mein hai aur output Motor ki Speed (RPM) mein! Dono ko seedha ghata nahi sakte — isliye sensor $H(s)$ RPM ko wapas Volts mein badalta hai taaki comparison sahi ho!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🪄 Non-Unity Ko Unity Feedback Mein Badalna</div>
        <p>Agar kisi Non-Unity system par Unity formula lagana ho, toh equivalent forward gain $G_{eq}(s) = \\frac{G(s)}{1 + G(s)[H(s) - 1]}$ lekar $H_{eq} = 1$ rakh sakte hain — dono ka answer $T(s) = \\frac{G}{1+GH}$ ek hi aata hai!</p>
      </div>`
  },

  {
    id: "m16", page: 16, accent: "emerald", topicGroup: "topic2",
    cat: { en: "2. Comparison Table", hi: "2. Antar Table" },
    title: { en: "16. Complete 12-Point Difference: Open-Loop vs Closed-Loop", hi: "16. Open-Loop vs Closed-Loop Ka Poora 12-Point Exam Table" },
    diagram: {
      key: "scorecard",
      label: "Visual Performance Scorecard",
      sub: "Accuracy vs Simplicity Tradeoff",
      captionEn: "Closed-loop wins on accuracy, noise rejection & bandwidth; Open-loop wins on low cost & guaranteed stability!",
      captionHi: "Accuracy, noise rokne aur speed mein Closed-loop jeetta hai; Sasta aur simple hone mein Open-loop!"
    },
    bodyEn: `
      <div class="table-wrap">
        <table class="notes-table">
          <thead><tr><th>Point</th><th>Open-Loop System</th><th>Closed-Loop System</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Feedback</strong></td><td>Absent (No return path)</td><td>Present (Output returns via sensor)</td></tr>
            <tr><td><strong>2. Sensor / Comparator</strong></td><td>Not required</td><td>Mandatory</td></tr>
            <tr><td><strong>3. Accuracy</strong></td><td>Low (depends on calibration)</td><td>Very High (self-correcting)</td></tr>
            <tr><td><strong>4. Disturbance</strong></td><td>Severely affected</td><td>Minimized / Rejected</td></tr>
            <tr><td><strong>5. Sensitivity</strong></td><td>High ($S = 1$)</td><td>Very Low ($S = \\frac{1}{1+GH}$)</td></tr>
            <tr><td><strong>6. Stability</strong></td><td>Generally Stable</td><td>May oscillate if gain is huge</td></tr>
            <tr><td><strong>7. Bandwidth</strong></td><td>Narrow (Slower)</td><td>Wide (Faster response)</td></tr>
            <tr><td><strong>8. Cost &amp; Design</strong></td><td>Simple &amp; Cheap</td><td>Complex &amp; Costly</td></tr>
            <tr><td><strong>9. Non-linearity</strong></td><td>Affects output directly</td><td>Suppressed by feedback</td></tr>
            <tr><td><strong>10. Calibration</strong></td><td>Needs regular re-tuning</td><td>Self-adjusting</td></tr>
            <tr><td><strong>11. Formula</strong></td><td>$T = G$</td><td>$T = \\frac{G}{1 + GH}$</td></tr>
            <tr><td><strong>12. Examples</strong></td><td>Toaster, Timer Traffic Light</td><td>Room AC, Iron, Cruise Control</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <div class="callout-title">✍️ Exam Tip for Full 8 Marks</div>
        <p>Always draw BOTH block diagrams (Open-Loop + Closed-Loop) above this 12-point table when answering <em>"Compare Open-Loop and Closed-Loop Control Systems"</em>!</p>
      </div>`,
    bodyHi: `
      <div class="table-wrap">
        <table class="notes-table">
          <thead><tr><th>Point</th><th>Open-Loop System</th><th>Closed-Loop System</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Feedback</strong></td><td>Nahi hota</td><td>Hamesha hota hai</td></tr>
            <tr><td><strong>2. Sensor</strong></td><td>Zaroorat nahi</td><td>Zaroori hai</td></tr>
            <tr><td><strong>3. Accuracy</strong></td><td>Kam (calibration par depend)</td><td>Bahut Zyada (khud sudharta hai)</td></tr>
            <tr><td><strong>4. Disturbance</strong></td><td>Bahut jaldi asar padta hai</td><td>Bahari noise ko daba deta hai</td></tr>
            <tr><td><strong>5. Sensitivity</strong></td><td>Zyada ($S = 1$)</td><td>Bahut Kam ($S = \\frac{1}{1+GH}$)</td></tr>
            <tr><td><strong>6. Stability</strong></td><td>Aksar Stable</td><td>Bahut high gain par unstable ho sakta hai</td></tr>
            <tr><td><strong>7. Bandwidth</strong></td><td>Chhoti (Dheema)</td><td>Badi (Tez response)</td></tr>
            <tr><td><strong>8. Kharcha (Cost)</strong></td><td>Sasta aur simple</td><td>Mehenga aur thoda complex</td></tr>
            <tr><td><strong>9. Non-linearity</strong></td><td>Seedha nuksan karti hai</td><td>Feedback se kam ho jati hai</td></tr>
            <tr><td><strong>10. Calibration</strong></td><td>Baar-baar set karna padta hai</td><td>Khud adjust ho jata hai</td></tr>
            <tr><td><strong>11. Formula</strong></td><td>$T = G$</td><td>$T = \\frac{G}{1 + GH}$</td></tr>
            <tr><td><strong>12. Examples</strong></td><td>Toaster, Timer Traffic Light</td><td>Room AC, Automatic Iron, Tank Float</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <div class="callout-title">✍️ Exam Mein Full 8 Marks Paane Ki Trick</div>
        <p>Jab bhi comparison table likho, uske upar dono ke chhote <strong>Block Diagrams</strong> zaroor bana dena — examiner turant full marks dega!</p>
      </div>`
  }
];
