/* ==========================================================================
   Unit 1.0 Bilingual Curriculum — Part 2 (Modules 17 to 32 — Full A4 Density)
   Covers: Real Examples, Effects of Feedback, 12 Stepwise Numericals,
           Interactive Simulator, 16 MCQs, 10 Viva Q&As & Master Sheet.
   ========================================================================== */

window.LCS_MODULES_PART2 = [
  {
    id: "m17", page: 17, accent: "amber", topicGroup: "topic3",
    cat: { en: "3. Examples (Open-Loop)", hi: "3. Examples (Open-Loop)" },
    title: { en: "17. Open-Loop Examples: Toaster, Traffic Light, Washer, Stepper", hi: "17. Open-Loop Examples: Toaster, Traffic Light, Washer, Stepper" },
    diagram: {
      key: "openExamples",
      label: "4 Classic Open-Loop Block Diagrams",
      sub: "Draw Any Two in University Exams",
      captionEn: "Every system above runs purely on time or pulse counts — ZERO output sensors!",
      captionHi: "Upar diye chaaron systems sirf timer ya ginati par chalte hain — koi bhi output check karne wala sensor nahi hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box amber"><h4>1. Bread Toaster</h4><p>You twist the dial to 2 minutes. Heater stays ON for 2 min and pops out — even if bread burns black or stays raw!</p></div>
        <div class="mini-box indigo"><h4>2. Fixed-Timer Traffic Light</h4><p>Red stays 60s, Green stays 45s. Even if one road is empty at 2 AM, lights still follow the blind timer!</p></div>
        <div class="mini-box teal"><h4>3. Timer Washing Machine</h4><p>Runs wash cycle for 15 minutes and stops — never checks if muddy stains are actually clean.</p></div>
        <div class="mini-box violet"><h4>4. Stepper Motor (3D Printer)</h4><p>Receives 200 pulses &rarr; rotates 1 full turn. Assumes motor didn't slip (no encoder feedback).</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔄 How Can We Upgrade These to Closed-Loop?</div>
        <p>• <strong>Smart Traffic Light:</strong> Add road camera / loop sensor under asphalt to count waiting cars!<br>• <strong>Smart Washing Machine:</strong> Add optical turbidity (mud) sensor in drain water to wash longer if water is still dirty!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📋 Exam Quick Summary: Input &rarr; Actuator &rarr; Output (No Sensor!)</div>
        <p><strong>Toaster:</strong> Dial Time &rarr; Relay + Coil &rarr; Toast Darkness | <strong>Traffic Light:</strong> Preset Clock &rarr; Light Relay &rarr; Red/Green Signal | <strong>Stepper:</strong> Digital Pulses &rarr; Stator Coils &rarr; Shaft Angle.</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Why Do These 4 Open-Loop Systems Fail Under Trouble?</div>
        <p>If bread is frozen (Toaster), a VIP ambulance arrives (Traffic Light), clothes are extra muddy (Washer), or heavy torque stalls the shaft (Stepper) — none of them knows anything went wrong!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box amber"><h4>1. Bread Toaster</h4><p>2 minute ka timer lagaya. Chahe bread jal jaye ya kachhi rahe, 2 min baad pop ho jayegi!</p></div>
        <div class="mini-box indigo"><h4>2. Timer Traffic Light</h4><p>Raat ke 2 baje road khali ho tab bhi Red light 60 sec chalti rahegi — traffic ginne wala sensor nahi hai!</p></div>
        <div class="mini-box teal"><h4>3. Timer Washing Machine</h4><p>15 min baad band ho jati hai — yeh check nahi karti ki kapdo ke daag saaf hue bhi ya nahi.</p></div>
        <div class="mini-box violet"><h4>4. Stepper Motor</h4><p>200 pulse bheje toh 1 chakkar ghoomega. Maan ke chalta hai ki motor atki nahi (no encoder).</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔄 Inhe Closed-Loop Kaise Banayein? (Exam Point!)</div>
        <p>• <strong>Smart Traffic Light:</strong> Road par camera ya car sensor laga do jo bheed dekh kar green light badle!<br>• <strong>Smart Washing Machine:</strong> Paani mein ganda-pan check karne wala sensor laga do taaki kapde saaf hone par hi ruke!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📋 Exam Quick Summary: Input &rarr; Actuator &rarr; Output (Bina Sensor!)</div>
        <p><strong>Toaster:</strong> Timer Dial &rarr; Heating Coil &rarr; Toast | <strong>Traffic Light:</strong> Clock &rarr; Light Switch &rarr; Red/Green Signal | <strong>Stepper Motor:</strong> Pulses &rarr; Motor Coils &rarr; Angle.</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Musibat Aane Par Yeh Chaaron Fail Kyu Hote Hain?</div>
        <p>Agar bread fridge se thandi nikli ho, road par ambulance aa jaye, kapde zyada gande hon, ya motor par bhaari bojh pad jaye — toh bina sensor ke inhe kuch pata hi nahi chalta!</p>
      </div>`
  },

  {
    id: "m18", page: 18, accent: "maroon", topicGroup: "topic3",
    cat: { en: "3. Examples (Thermal)", hi: "3. Examples (Thermal)" },
    title: { en: "18. Thermal Closed-Loop: Automatic Electric Iron & Room AC", hi: "18. Thermal Closed-Loop: Automatic Press (Iron) aur Room AC" },
    diagram: {
      key: "thermalLoop",
      label: "Automatic Iron & AC Feedback Block Diagram",
      sub: "Thermostat + Temperature Sensor",
      captionEn: "Click! Hear that 'tick' sound in your electric iron? That's the bimetallic strip breaking the circuit when target heat is reached!",
      captionHi: "Kapde press karte waqt jo 'TIK' ki aawaz aati hai aur light band hoti hai — wahi bimetallic strip ka feedback kaam hai!"
    },
    bodyEn: `
      <ul>
        <li><strong>Automatic Electric Iron:</strong> Set knob to "Cotton" (Reference). Heating coil warms soleplate (Plant). A <strong>bimetallic strip</strong> (Sensor) bends when hot and opens the switch when soleplate reaches target temp. When it cools slightly, strip straightens and turns heater ON again!</li>
        <li><strong>Room Air Conditioner (AC):</strong> Set remote to <strong>24°C</strong>. A <strong>thermistor</strong> inside indoor unit constantly measures room air. If room &gt; 24°C, compressor cools; once room = 24°C, compressor pauses!</li>
      </ul>
      <div class="callout analogy">
        <div class="callout-title">🔥 Why Does a Bimetallic Strip Bend?</div>
        <p>Two metals (Brass + Steel) are glued together. Brass expands MORE than steel when heated — forcing the strip to bend away and break the electrical contact automatically!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>6-Block Mapping: Electric Iron</h4><p>• <strong>Input:</strong> Fabric dial (Silk/Cotton)<br>• <strong>Controller/Sensor:</strong> Bimetallic strip<br>• <strong>Actuator/Plant:</strong> Heater coil &amp; Soleplate</p></div>
        <div class="mini-box teal"><h4>6-Block Mapping: Room AC</h4><p>• <strong>Input:</strong> Remote setting (24°C)<br>• <strong>Sensor:</strong> Indoor Thermistor<br>• <strong>Actuator/Plant:</strong> Compressor &amp; Room Air</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">❄️ What Is Thermostat Deadband (Hysteresis)?</div>
        <p>If an AC switched ON at 24.1°C and OFF at 24.0°C, the compressor would chatter every 2 seconds! Instead, thermostats keep a <strong>±1°C band</strong> (cool down to 23°C, pause until 25°C) to protect the compressor!</p>
      </div>`,
    bodyHi: `
      <ul>
        <li><strong>Automatic Electric Iron (Press):</strong> Aapne dial "Cotton" par set kiya (Target). Coil garam hui (Plant). Andar lagi <strong>bimetallic patti</strong> (Sensor) garmi naapti hai — target poora hote hi patti mudkar bijli kaat deti hai! Thandi hone par wapas jor deti hai!</li>
        <li><strong>Room AC:</strong> Remote par <strong>24°C</strong> set kiya. AC ke andar laga <strong>thermistor</strong> kamre ki hawa naapta rehta hai — 24°C pahunchte hi compressor ko aaram de deta hai!</li>
      </ul>
      <div class="callout analogy">
        <div class="callout-title">🔥 Bimetallic Patti Apne Aap Kaise Mudti Hai?</div>
        <p>Do alag dhatu (Brass aur Steel) chipki hoti hain. Garam hone par Brass zyada phailta hai — isliye patti tedhi hokar switch khol deti hai!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Exam Mapping: Electric Iron</h4><p>• <strong>Input:</strong> Kapda dial (Silk/Cotton)<br>• <strong>Sensor/Switch:</strong> Bimetallic patti<br>• <strong>Plant:</strong> Heating coil aur garam plate</p></div>
        <div class="mini-box teal"><h4>Exam Mapping: Room AC</h4><p>• <strong>Input:</strong> Remote par 24°C<br>• <strong>Sensor:</strong> Indoor Thermistor<br>• <strong>Actuator/Plant:</strong> Compressor aur Kamra</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">❄️ Thermostat Deadband Kya Hota Hai?</div>
        <p>Agar AC theek 24.0°C par har second ON-OFF hota raha toh compressor jaldi kharab ho jayega! Isliye AC 23°C par band hota hai aur 25°C par wapas chalu — is gap ko <strong>Hysteresis Band</strong> kehte hain.</p>
      </div>`
  },

  {
    id: "m19", page: 19, accent: "teal", topicGroup: "topic3",
    cat: { en: "3. Examples (Mechanical)", hi: "3. Examples (Mechanical)" },
    title: { en: "19. Mechanical Closed-Loop: Water Tank Float & Car Cruise Control", hi: "19. Mechanical Closed-Loop: Paani Ki Tanki (Float) aur Cruise Control" },
    diagram: {
      key: "waterTank",
      label: "Overhead Water Tank Float Valve (Physical + Block)",
      sub: "Zero-Electricity Mechanical Feedback!",
      captionEn: "Feedback doesn't even need electricity! A simple plastic float ball and lever automatically stop water overflow!",
      captionHi: "Feedback ke liye bijli bhi zaroori nahi! Ek sasta plastic ka float ball aur dandi apne aap tanki bharne par paani rok dete hain!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Water Tank / Flush Float System</h4><p>As water rises, the hollow <strong>float ball</strong> rises too (Sensor). It pushes the lever arm UP (Feedback) and squeezes the inlet valve shut right at the desired water level!</p></div>
        <div class="mini-box indigo"><h4>Car Cruise Control</h4><p>Driver sets 80 km/h. <strong>Speed sensor</strong> checks wheel speed continuously. Going uphill? Car slows &rarr; Error &gt; 0 &rarr; Controller pushes throttle MORE to hold 80 km/h!</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">📝 Block-by-Block Exam Breakdown (Water Tank)</div>
        <p><strong>Reference:</strong> Lever height setting | <strong>Error Detector:</strong> Lever pivot | <strong>Actuator:</strong> Inlet valve | <strong>Plant:</strong> Water tank | <strong>Sensor:</strong> Floating ball.</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⛰️ Cruise Control: Uphill vs Downhill Reaction</div>
        <p>• <strong>Going Uphill (74 km/h):</strong> Error $E = 80 - 74 = +6$ (Positive) &rArr; ECU opens throttle wider to climb!<br>• <strong>Going Downhill (85 km/h):</strong> Error $E = 80 - 85 = -5$ (Negative) &rArr; ECU cuts fuel/engine-brake to slow back to 80 km/h!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🚗 6-Block Exam Mapping (Car Cruise Control)</div>
        <p><strong>Reference:</strong> Dashboard speed dial (80 km/h) | <strong>Controller:</strong> Engine ECU | <strong>Actuator:</strong> Fuel throttle valve | <strong>Plant:</strong> Engine + Car mass | <strong>Sensor:</strong> Wheel Hall-effect speed sensor.</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box teal"><h4>Paani Ki Tanki / Toilet Flush</h4><p>Jaise paani upar uthta hai, khokhli <strong>float ball</strong> (Sensor) bhi upar tairti hai. Yeh lever dandi ko dabakar paani ka pipe apne aap band kar deti hai!</p></div>
        <div class="mini-box indigo"><h4>Car Cruise Control</h4><p>Driver ne 80 km/h set kiya. <strong>Speedometer sensor</strong> chalti speed check karta hai. Chadhai aane par car dheemi hui toh controller apne aap accelerator badha kar 80 rakhta hai!</p></div>
      </div>
      <div class="callout tip">
        <div class="callout-title">📝 Exam Mein Parts Kaise Likhein (Water Tank)</div>
        <p><strong>Reference:</strong> Lever setting | <strong>Comparator:</strong> Lever joint | <strong>Actuator:</strong> Valve | <strong>Plant:</strong> Tank | <strong>Sensor:</strong> Float Ball.</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⛰️ Cruise Control: Chadhai aur Dhalan Par Kaam</div>
        <p>• <strong>Chadhai (74 km/h):</strong> Error $E = 80 - 74 = +6$ &rArr; Controller engine ko zyada race deta hai!<br>• <strong>Dhalan (85 km/h):</strong> Error $E = 80 - 85 = -5$ &rArr; Controller petrol kam karke wapas 80 km/h par laata hai!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">🚗 Car Cruise Control Ke 6 Parts</div>
        <p><strong>Reference:</strong> Set speed (80 km/h) | <strong>Controller:</strong> Car ECU chip | <strong>Actuator:</strong> Throttle valve | <strong>Plant:</strong> Engine + Car | <strong>Sensor:</strong> Wheel speed sensor.</p>
      </div>`
  },

  {
    id: "m20", page: 20, accent: "indigo", topicGroup: "topic3",
    cat: { en: "3. Examples (Electrical)", hi: "3. Examples (Electrical)" },
    title: { en: "20. Electrical Closed-Loop: DC Motor Speed & Voltage Regulator", hi: "20. Electrical Closed-Loop: DC Motor Speed Control" },
    diagram: {
      key: "dcMotor",
      label: "Closed-Loop DC Motor Speed Control System",
      sub: "Tachogenerator = Speed Sensor",
      captionEn: "Tachogenerator is a tiny generator coupled to the motor shaft that turns speed (RPM) into feedback voltage!",
      captionHi: "Tachogenerator ek chhota generator hai jo motor ki speed (RPM) ko voltage mein badal kar wapas comparator ko bhejta hai!"
    },
    bodyEn: `
      <ul>
        <li><strong>How It Works:</strong> Suppose we want a conveyor belt motor to spin at <strong>1500 RPM</strong> even when heavy boxes drop onto it!</li>
        <li><strong>Step 1:</strong> Set reference voltage $V_{ref}$ corresponding to 1500 RPM.</li>
        <li><strong>Step 2:</strong> A <strong>Tachogenerator</strong> measures real shaft speed and sends feedback voltage $V_f$ back.</li>
        <li><strong>Step 3:</strong> If heavy load slows the motor to 1400 RPM, $V_f$ drops &rarr; Error ($V_{ref} - V_f$) jumps UP &rarr; Amplifier feeds extra current &rarr; Motor speeds right back to 1500 RPM!</li>
      </ul>
      <div class="callout purple">
        <div class="callout-title">⚡ Quick Numerical Check</div>
        <p>Suppose 1000 RPM gives $V_f = 10\\text{ V}$ (Tachogenerator gain $H = 0.01\\text{ V/RPM}$). For 1500 RPM target, set $V_{ref} = 15\\text{ V}$. At 1400 RPM, $V_f = 14\\text{ V}$, so Error $= 15 - 14 = +1\\text{ V}$ boosts the motor immediately!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔌 Automatic Voltage Regulator (AVR) — Power Grid Example</div>
        <p>Power plants keep grid voltage locked at 230V/11kV even when thousands of ACs turn ON! A <strong>Potential Transformer (Sensor)</strong> measures output voltage &rarr; compares with $V_{ref}$ &rarr; <strong>Amplifier &amp; Exciter</strong> adjusts generator field current automatically!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Lab Wiring Trap: Wrong Tachogenerator Polarity</div>
        <p>If you reverse the two tachogenerator wires by mistake, feedback flips from <strong>Negative ($-$)</strong> to <strong>Positive ($+$)</strong> — the motor immediately screams to maximum dangerous RPM!</p>
      </div>`,
    bodyHi: `
      <ul>
        <li><strong>Kaise Kaam Karta Hai:</strong> Maan lo factory ki belt ko <strong>1500 RPM</strong> par chalana hai, chahe uspar bhaari dabbe rakhe jayein!</li>
        <li><strong>Step 1:</strong> 1500 RPM ke barabar $V_{ref}$ set kiya.</li>
        <li><strong>Step 2:</strong> Motor ke peeche laga <strong>Tachogenerator</strong> asli speed naap kar $V_f$ wapas bhejta hai.</li>
        <li><strong>Step 3:</strong> Bhaari bojh padne se speed 1400 RPM hui toh Error badh jata hai &rarr; Amplifier turant zyada bijli deta hai &rarr; Speed wapas 1500 RPM!</li>
      </ul>
      <div class="callout purple">
        <div class="callout-title">⚡ Chhota Number Example</div>
        <p>Maan lo 1000 RPM par tachogenerator $10\\text{ V}$ deta hai. 1500 RPM ke liye $V_{ref} = 15\\text{ V}$ rakha. Agar speed gir kar 1400 RPM ($V_f = 14\\text{ V}$) hui, toh Error $= 15 - 14 = 1\\text{ V}$ motor ko turant tez karega!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔌 Automatic Voltage Regulator (AVR) — Bijli Ghar Ka Example</div>
        <p>Ghar mein load badhne par bhi voltage fixed rakhne ke liye <strong>Potential Transformer (Sensor)</strong> voltage naapta hai &rarr; $V_{ref}$ se milata hai &rarr; <strong>Exciter</strong> generator ki field current adjust karta hai!</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Lab Ki Galti: Agar Tachogenerator Ke Taar Ulte Lag Jayein</div>
        <p>Agar galti se tachogenerator ke $+$ aur $-$ taar ulte jud gaye toh Negative feedback <strong>Positive</strong> ban jata hai — aur motor rukne ki jagah full speed par bhaag kar overheat ho sakti hai!</p>
      </div>`
  },

  {
    id: "m21", page: 21, accent: "violet", topicGroup: "topic3",
    cat: { en: "3. Examples (Biological)", hi: "3. Examples (Biological)" },
    title: { en: "21. Biological Closed-Loop: Driving a Car & Human Body Homeostasis", hi: "21. Biological Closed-Loop: Car Chalana aur Hamara Sharir" },
    diagram: {
      key: "humanCar",
      label: "Human Eye-Brain-Hand Biological Control Loop",
      sub: "Most Favorite Viva Example!",
      captionEn: "Close your eyes for 3 seconds while walking — you turn into an Open-Loop system and bump into things!",
      captionHi: "Chalte waqt 3 second aankh band karke dekho — aap turant Open-Loop ban jaoge aur takra jaoge! Aankh hi hamara feedback sensor hai!"
    },
    bodyEn: `
      <div class="grid-2">
        <div class="mini-box violet"><h4>Human Driving a Car</h4><p>• <strong>Target:</strong> Stay inside lane.<br>• <strong>Sensor:</strong> Eyes.<br>• <strong>Controller:</strong> Brain.<br>• <strong>Actuator:</strong> Hands &amp; Feet.<br>• <strong>Plant:</strong> Car &amp; Steering.</p></div>
        <div class="mini-box emerald"><h4>Human Body Temperature (37°C)</h4><p>• Too Hot (Exercise/Sun) &rarr; Brain triggers <strong>sweat glands</strong> to cool skin.<br>• Too Cold (Winter) &rarr; Brain triggers <strong>shivering</strong> muscles to generate heat!</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">👀 What Happens During Blindfolded Driving?</div>
        <p>If the driver closes their eyes (Sensor cut off!), feedback $B(s)$ becomes zero. The loop breaks open &rarr; car turns into an <strong>Open-Loop System</strong> and drifts off the road!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧬 Two More Brilliant Biological Feedback Systems</div>
        <p>• <strong>Eye Pupil Reflex:</strong> Step into bright sunlight &rarr; Retina senses excess light &rarr; Brain shrinks iris opening to protect retina.<br>• <strong>Blood Glucose (Insulin):</strong> After eating sweets, pancreas releases insulin to bring blood sugar safely back to ~90 mg/dL!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">✍️ 4-Mark Exam Template for ANY System</div>
        <p>In any exam question asking for a biological or real-world example, always list these 5 labels: <strong>(1) Desired Input, (2) Sensor, (3) Controller, (4) Actuator, (5) Plant</strong> — then draw the loop!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="mini-box violet"><h4>Insaan Ka Car Chalana</h4><p>• <strong>Target:</strong> Lane ke beech rehna.<br>• <strong>Sensor:</strong> Aankhein.<br>• <strong>Controller:</strong> Dimag.<br>• <strong>Actuator:</strong> Haath-Pair.<br>• <strong>Plant:</strong> Car aur Steering.</p></div>
        <div class="mini-box emerald"><h4>Sharir Ka Temperature (37°C)</h4><p>• Garmi badhi &rarr; Dimag <strong>paseena</strong> nikal kar thanda karta hai.<br>• Thand badhi &rarr; Dimag <strong>kampkampi</strong> (shivering) se garmi paida karta hai!</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">👀 Aankh Band Karne Par Kya Hota Hai?</div>
        <p>Agar driver aankh band kar le (Sensor kat gaya!), toh feedback band ho jata hai aur poora system <strong>Open-Loop</strong> ban kar raaste se bhatak jata hai!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧬 Sharir Ke 2 Aur Mast Feedback Examples</div>
        <p>• <strong>Aankh Ki Putli (Pupil):</strong> Tez dhoop mein aankh ka parda chhota hokar roshni kam karta hai.<br>• <strong>Khoon Mein Sugar (Insulin):</strong> Meetha khane par pancreas insulin chhodkar sugar ko wapas normal level par laata hai!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">✍️ Exam Mein Full 4 Marks Likhne Ka Format</div>
        <p>Kisi bhi real system ke sawal mein hamesha yeh 5 naam zaroor likhna: <strong>Input, Sensor, Controller, Actuator, Plant</strong> — aur neeche gol closed-loop diagram bana dena!</p>
      </div>`
  },

  {
    id: "m22", page: 22, accent: "maroon", topicGroup: "topic4",
    cat: { en: "4. Effects of Feedback", hi: "4. Feedback Ke Asar" },
    title: { en: "22. Overview of All 6 Effects of Feedback (The Magic of 1 + GH)", hi: "22. Feedback Ke Saare 6 Effects Ek Nazar Mein (Hero: 1 + GH)" },
    diagram: {
      key: "effectsWheel",
      label: "Mind Map: 6 Engineering Effects of Negative Feedback",
      sub: "Core Exam Question (8–10 Marks!)",
      captionEn: "Almost every superpower of feedback comes from one single factor: (1 + GH)!",
      captionHi: "Feedback ki saari taqaat ek hi jaadui number se aati hai: (1 + GH)!"
    },
    bodyEn: `
      <div class="callout tip">
        <div class="callout-title">🧠 10-Second Memory Trick for Exams</div>
        <p>Remember what the Hero Factor <strong>$(1 + GH)$</strong> does:<br>
        • It <strong>DIVIDES</strong> (makes smaller): <strong>1. Overall Gain, 2. Sensitivity, 3. Disturbance/Noise, 4. Time Constant $\\tau$</strong>.<br>
        • It <strong>MULTIPLIES</strong> (makes bigger): <strong>5. Bandwidth</strong> (Speed of system)!<br>
        • And <strong>6. Stability</strong>: Helps at moderate gain, hurts at extreme gain!</p>
      </div>
      <div class="table-wrap">
        <table class="notes-table">
          <thead><tr><th>Property</th><th>Effect of Negative Feedback</th><th>Exact Factor</th></tr></thead>
          <tbody>
            <tr><td><strong>Overall Gain</strong></td><td>Decreases (More steady)</td><td>$\\div (1 + GH)$</td></tr>
            <tr><td><strong>Sensitivity</strong></td><td>Decreases (Protects against aging)</td><td>$\\div (1 + GH)$</td></tr>
            <tr><td><strong>Disturbance Effect</strong></td><td>Decreases (Cleaner output)</td><td>$\\div (1 + G_1 G_2 H)$</td></tr>
            <tr><td><strong>Time Constant ($\\tau$)</strong></td><td>Decreases (Faster response)</td><td>$\\div (1 + K)$</td></tr>
            <tr><td><strong>Bandwidth</strong></td><td>Increases (Wider frequency range)</td><td>$\\times (1 + GH)$</td></tr>
            <tr><td><strong>Stability &amp; Nonlinearity</strong></td><td>Suppresses distortion; excess $K$ can oscillate</td><td>Distortion $\\div (1+GH)$</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout purple">
        <div class="callout-title">✍️ How to Score Full 10 Marks on "Effects of Feedback"</div>
        <p>Draw the Closed-Loop diagram, write the 5 formulas above, and show one 2-line numerical proof (like $G=100, H=0.09 \\Rightarrow 1+GH = 10$, cutting sensitivity and disturbance by <strong>10×</strong>)!</p>
      </div>`,
    bodyHi: `
      <div class="callout tip">
        <div class="callout-title">🧠 10 Second Mein Yaad Karne Ki Trick</div>
        <p>Bas itna yaad rakho ki Hero Factor <strong>$(1 + GH)$</strong> kya karta hai:<br>
        • Yeh 4 cheezon ko <strong>DIVIDE (Kam)</strong> karta hai: <strong>1. Gain, 2. Sensitivity, 3. Disturbance/Noise, 4. Time Constant $\\tau$</strong>.<br>
        • Yeh 1 cheez ko <strong>MULTIPLY (Zyada)</strong> karta hai: <strong>5. Bandwidth</strong> (System ko tez banata hai)!<br>
        • Aur <strong>6. Stability</strong>: Sahi gain par badhata hai, had se zyada gain par bigad sakta hai!</p>
      </div>
      <div class="table-wrap">
        <table class="notes-table">
          <thead><tr><th>Parameter</th><th>Negative Feedback Ka Asar</th><th>Exact Factor</th></tr></thead>
          <tbody>
            <tr><td><strong>Overall Gain</strong></td><td>Kam hota hai (Stable banta hai)</td><td>$\\div (1 + GH)$</td></tr>
            <tr><td><strong>Sensitivity</strong></td><td>Kam hoti hai (Parts aging se bachav)</td><td>$\\div (1 + GH)$</td></tr>
            <tr><td><strong>Disturbance Effect</strong></td><td>Kam hota hai (Saaf output)</td><td>$\\div (1 + G_1 G_2 H)$</td></tr>
            <tr><td><strong>Time Constant ($\\tau$)</strong></td><td>Kam hota hai (Jaldi pahunchta hai)</td><td>$\\div (1 + K)$</td></tr>
            <tr><td><strong>Bandwidth</strong></td><td>Badhti hai (Tez kaam karta hai)</td><td>$\\times (1 + GH)$</td></tr>
            <tr><td><strong>Stability &amp; Nonlinearity</strong></td><td>Distortion kam; bahut high gain par oscillation</td><td>Distortion $\\div (1+GH)$</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout purple">
        <div class="callout-title">✍️ "Effects of Feedback" Mein Full 10 Marks Paane Ka Formula</div>
        <p>Exam mein upar ka table likhkar bas ek chhota number example dikha dena ($G=100, H=0.09 \\Rightarrow 1+GH=10$), aur bata dena ki sensitivity aur disturbance <strong>10 guna kam</strong> ho gaye!</p>
      </div>`
  },

  {
    id: "m23", page: 23, accent: "indigo", topicGroup: "topic4",
    cat: { en: "4. Effects of Feedback", hi: "4. Feedback Ke Asar" },
    title: { en: "23. Effect 1: Overall Gain — Why Sacrificing Raw Gain Buys Precision!", hi: "23. Effect 1: Overall Gain — Zyada Gain Chhodkar Accuracy Kyu Kharidte Hain?" },
    diagram: {
      key: "gainCurve",
      label: "Trading Raw Unsteady Gain for Rock-Solid Feedback Gain",
      sub: "T = G / (1 + GH)",
      captionEn: "When GH ≫ 1, T ≈ 1/H! Output depends ONLY on passive, stable sensor H — not on shaky plant G!",
      captionHi: "Jab GH bahut bada ho (GH ≫ 1), toh T ≈ 1/H ban jata hai — ab machine G ke hilne se output par koi farq nahi padta!"
    },
    bodyEn: `
      <p>Without feedback, gain = $G$. With negative feedback, gain drops to $T = \\frac{G}{1 + GH}$.</p>
      <div class="callout analogy">
        <div class="callout-title">🏎️ Kid-Friendly Analogy: Wild Horse vs Trained Horse</div>
        <p>A wild horse runs super fast (huge raw gain $G = 1000$) but throws you off! Putting reins on it (feedback $H = 0.1$) slows its top speed down to $T \\approx 10$ — now it runs smoothly and safely wherever you steer!</p>
      </div>
      <div class="callout formula">
        <div class="math-big">If $G \\cdot H \\gg 1$, then $T = \\frac{G}{1 + GH} \\approx \\frac{G}{GH} = \\frac{1}{H}$</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧮 Proof With Numbers!</div>
        <p>Suppose $G = 1000$ and $H = 0.1 \\Rightarrow T = \\frac{1000}{1 + 100} = 9.90$. Now suppose $G$ drops by half to $500$! Then $T' = \\frac{500}{1 + 50} = 9.80$ — almost NO change even when $G$ lost 50% strength!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Case 1: High Loop Gain ($GH \\gg 1$)</h4><p>Used in almost all op-amps &amp; servos! Gain flattens to $T \\approx \\frac{1}{H}$, making output rock-steady and predictable.</p></div>
        <div class="mini-box amber"><h4>Case 2: Unity Feedback ($H = 1$)</h4><p>For $G \\gg 1$, closed-loop gain becomes $T = \\frac{G}{1+G} \\approx 1$ — meaning Output tracks Input 1:1 with almost zero steady error!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🎯 Exam Insight: Why Engineers Prefer Op-Amps With $G = 10^5$</div>
        <p>Even if an op-amp's internal open-loop gain $G$ fluctuates between $50{,}000$ and $200{,}000$, adding feedback resistors ($H = 0.1$) locks exact closed-loop gain to $T = 10.00$!</p>
      </div>`,
    bodyHi: `
      <p>Bina feedback ke gain $G$ tha; feedback lagane se ghat kar $T = \\frac{G}{1 + GH}$ ho jata hai.</p>
      <div class="callout analogy">
        <div class="callout-title">🏎️ Bachho Wala Example: Jungli Ghoda vs Lagaam Wala Ghoda</div>
        <p>Jungli ghoda bahut tez daudta hai (Raw Gain $G = 1000$) par kabhi bhi gira dega! Us par lagaam (Feedback $H = 0.1$) lagane se speed thodi kam hokar $T \\approx 10$ ho gayi — par ab wo ekdum tameez aur nishane par chalta hai!</p>
      </div>
      <div class="callout formula">
        <div class="math-big">Agar $G \\cdot H \\gg 1$ ho, toh $T \\approx \\frac{1}{H}$ (Sirf $H$ par depend karta hai!)</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧮 Asli Number Se Dekho!</div>
        <p>Maan lo $G = 1000, H = 0.1 \\Rightarrow T = \\frac{1000}{101} = 9.90$. Agar $G$ aadha gir kar $500$ ho jaye toh $T' = \\frac{500}{51} = 9.80$ — output lagbhag wahi raha!</p>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>Case 1: High Loop Gain ($GH \\gg 1$)</h4><p>Op-amps aur robots mein yahi hota hai — gain $T \\approx \\frac{1}{H}$ par fix ho jata hai aur bilkul nahi hilta.</p></div>
        <div class="mini-box amber"><h4>Case 2: Unity Feedback ($H = 1$)</h4><p>Agar $G \\gg 1$ aur $H = 1$ ho toh $T = \\frac{G}{1+G} \\approx 1$ banta hai — matlab Output theek Input ke barabar aata hai!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🎯 Exam Point: Op-Amp Mein $G = 10^5$ Kyu Rakhte Hain?</div>
        <p>Chahe IC ka gain $50{,}000$ se $200{,}000$ ke beech kitna bhi badle, feedback ($H = 0.1$) lagate hi poora amplifier bilkul pakka $T = 10.00$ gain deta hai!</p>
      </div>`
  },

  {
    id: "m24", page: 24, accent: "emerald", topicGroup: "topic4",
    cat: { en: "4. Effects of Feedback", hi: "4. Feedback Ke Asar" },
    title: { en: "24. Effect 2: Sensitivity Reduction (S = 1 / (1 + GH))", hi: "24. Effect 2: Sensitivity Kam Karna — Aging aur Heat Se Suraksha!" },
    diagram: {
      key: "sensitivityMeter",
      label: "Open-Loop (20% Drop) vs Closed-Loop (2% Drop)",
      sub: "10× More Robust Against Aging!",
      captionEn: "Sensitivity tells how much Output T shakes when Plant G changes due to temperature, wear, or voltage fluctuation.",
      captionHi: "Sensitivity batati hai ki garmi ya purane hone se G badalne par Output T kitna hilega!"
    },
    bodyEn: `
      <p><strong>Exact Sensitivity Definition:</strong> Percentage change in overall transfer function $T$ divided by percentage change in parameter $G$:</p>
      <div class="callout formula">
        <div class="math-big">$S_{G}^{T} = \\frac{\\%\\Delta T}{\\%\\Delta G} = \\frac{1}{1 + G\\cdot H}$</div>
        <p style="margin:0; font-size:0.86rem;">Open-Loop: $S = 1$ (100% helpless) &nbsp;|&nbsp; Closed-Loop wrt Sensor $H$: $S_{H}^{T} = \\frac{-GH}{1+GH} \\approx -1$</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📝 Golden Rule for Selecting Components</div>
        <p>Because $S_G^T$ is tiny ($\\approx 0$) while $S_H^T \\approx -1$, engineers can use a cheap, noisy motor $G$ — as long as they buy a <strong>high-accuracy sensor $H$</strong>!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 4-Line Exam Proof of Sensitivity Formula</div>
        <p><strong>1.</strong> By definition, $S_G^T = \\frac{\\Delta T / T}{\\Delta G / G} = \\frac{dT}{dG} \\cdot \\frac{G}{T}$. &nbsp;
        <strong>2.</strong> Since $T = \\frac{G}{1+GH}$, quotient rule gives $\\frac{dT}{dG} = \\frac{(1+GH)(1) - G(H)}{(1+GH)^2} = \\frac{1}{(1+GH)^2}$.<br>
        <strong>3.</strong> Multiply by $\\frac{G}{T} = 1 + GH$: $S_G^T = \\frac{1}{(1+GH)^2} \\cdot (1+GH) = \\frac{1}{1+GH}$! ✓</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🌡️ Why Real Machines Drift Without Feedback</div>
        <p>Copper motor coils heat up (+30% resistance drop) and batteries drain (12V &rarr; 10V). Closed-loop feedback automatically compensates so output stays within 1–2%!</p>
      </div>`,
    bodyHi: `
      <p><strong>Sensitivity Ka Matlab:</strong> Agar andar ki machine $G$ 1% badli, toh final output $T$ kitne % badlega?</p>
      <div class="callout formula">
        <div class="math-big">$S_{G}^{T} = \\frac{\\%\\Delta T}{\\%\\Delta G} = \\frac{1}{1 + G\\cdot H}$</div>
        <p style="margin:0; font-size:0.86rem;">Open-Loop mein $S = 1$ (poora asar!). Closed-Loop mein feedback ise $(1 + GH)$ guna kam kar deta hai!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">📝 Engineer Ka Golden Rule</div>
        <p>Kyunki $S_G^T$ bahut chhota hai aur $S_H^T \\approx -1$ hai, isliye motor $G$ thodi sasti chalegi, par <strong>Sensor $H$ hamesha best quality ka lena chahiye</strong>!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 4-Line Exam Proof: Sensitivity Formula</div>
        <p><strong>1.</strong> Formula: $S_G^T = \\frac{dT}{dG} \\cdot \\frac{G}{T}$. &nbsp;
        <strong>2.</strong> $T = \\frac{G}{1+GH}$ ka derivative: $\\frac{dT}{dG} = \\frac{1}{(1+GH)^2}$.<br>
        <strong>3.</strong> Isme $\\frac{G}{T} = (1+GH)$ se guna karo: $S_G^T = \\frac{1}{(1+GH)^2} \\cdot (1+GH) = \\frac{1}{1+GH}$! ✓</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🌡️ Garmi aur Battery Kam Hone Se Bachav</div>
        <p>Motor garam hone par resistance badhta hai aur battery voltage ghatta hai — feedback in sab badlavon ke baad bhi output ko bilkul fixed pakad kar rakhta hai!</p>
      </div>`
  },

  {
    id: "m25", page: 25, accent: "amber", topicGroup: "topic4",
    cat: { en: "4. Effects of Feedback", hi: "4. Feedback Ke Asar" },
    title: { en: "25. Effect 3: Rejection of External Disturbance & Noise", hi: "25. Effect 3: Bahari Disturbance (Hawa / Load / Noise) Ko Dabana" },
    diagram: {
      key: "disturbance",
      label: "Disturbance D(s) Entering Before Plant G₂(s)",
      sub: "Used Directly in Numericals 7 & 8!",
      captionEn: "Putting high-gain controller G₁ BEFORE the disturbance spot crushes external disturbance by (1 + G₁G₂H)!",
      captionHi: "Jahan disturbance aata hai usse pehle bada controller G₁ lagane se disturbance (1 + G₁G₂H) guna chhota ho jata hai!"
    },
    bodyEn: `
      <ul>
        <li><strong>Open-Loop (No Feedback):</strong> Setting $R = 0$, disturbance goes straight through $G_2$: $C_{D(OL)} = G_2 \\cdot D$.</li>
        <li><strong>Closed-Loop (With Feedback):</strong> The disturbance creates output $C_D$, which flows back through $H$ and $-G_1$ to fight itself!</li>
      </ul>
      <div class="callout formula">
        <div class="math-big">$\\frac{C_{D(CL)}}{D(s)} = \\frac{G_2(s)}{1 + G_1(s)G_2(s)H(s)}$</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Why Keep $G_1$ Huge and $G_2$ Small?</div>
        <p>Notice $G_1$ sits ONLY in the denominator $(1 + G_1 G_2 H)$ — NOT in the numerator! So making controller $G_1$ large crushes disturbance $D$ almost down to zero!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 3-Line Proof of Disturbance Formula (Set $R = 0$)</div>
        <p><strong>1.</strong> With $R=0$, Error is $E = -H C_D$. &nbsp;<strong>2.</strong> Signal after $G_1$ is $-G_1 H C_D$, then Disturbance adds: $C_D = G_2(D - G_1 H C_D)$.<br>
        <strong>3.</strong> Bring $C_D$ terms together: $C_D(1 + G_1 G_2 H) = G_2 D \\Rightarrow \\frac{C_D}{D} = \\frac{G_2}{1 + G_1 G_2 H}$! ✓</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Sensor Noise $N(s)$ Caution</div>
        <p>Unlike plant disturbance $D$, measurement noise $N$ inside sensor $H$ passes straight around with gain $\\frac{-GH}{1+GH} \\approx -1$! So always filter noisy sensors cleanly.</p>
      </div>`,
    bodyHi: `
      <ul>
        <li><strong>Bina Feedback (Open-Loop):</strong> Disturbance seedha plant $G_2$ se bahar aa kar output bigadta hai: $C_{D(OL)} = G_2 \\cdot D$.</li>
        <li><strong>Feedback Ke Saath:</strong> Jaise hi disturbance output ko hilata hai, sensor $H$ use dekh leta hai aur $G_1$ ulta dhakka maarkar disturbance ko daba deta hai!</li>
      </ul>
      <div class="callout formula">
        <div class="math-big">$\\frac{C_{D(CL)}}{D(s)} = \\frac{G_2(s)}{1 + G_1(s)G_2(s)H(s)}$</div>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 $G_1$ Bada Rakhne Ka Raaz</div>
        <p>Dekho formula ke upar sirf $G_2$ hai aur neeche $(1 + G_1 G_2 H)$ hai! Matlab controller $G_1$ jitna bada hoga, bahari disturbance utna hi chhota ho jayega!</p>
      </div>
      <div class="callout purple">
        <div class="callout-title">📐 3-Line Proof: Disturbance Formula ($R = 0$)</div>
        <p><strong>1.</strong> $R=0$ par $E = -H C_D$. &nbsp;<strong>2.</strong> $G_2$ ke andar $D - G_1 H C_D$ jata hai: $C_D = G_2(D - G_1 H C_D)$.<br>
        <strong>3.</strong> Side badalne par: $C_D(1 + G_1 G_2 H) = G_2 D \\Rightarrow \\frac{C_D}{D} = \\frac{G_2}{1 + G_1 G_2 H}$! ✓</p>
      </div>
      <div class="callout analogy">
        <div class="callout-title">⚠️ Sensor Noise Ki Savdhani</div>
        <p>Bahari hawa ($D$) ko feedback rok leta hai, par agar khud sensor ke wire mein noise ($N$) ghus jaye toh feedback use nahi rok pata — isliye sensor wire shielded hona chahiye!</p>
      </div>`
  },

  {
    id: "m26", page: 26, accent: "teal", topicGroup: "topic4",
    cat: { en: "4. Effects of Feedback", hi: "4. Feedback Ke Asar" },
    title: { en: "26. Effect 4, 5 & 6: Speed (Time Constant), Bandwidth & Stability", hi: "26. Effect 4, 5 aur 6: Speed Badhna, Bandwidth aur Stability" },
    diagram: {
      key: "speedCurve",
      label: "Step Response: Slow Open-Loop vs Fast Closed-Loop",
      sub: "Smaller τ = Faster Machine!",
      captionEn: "Adding unity negative feedback shrinks Time Constant τ by (1 + K) and multiplies Bandwidth by (1 + K)!",
      captionHi: "Feedback lagane se Time Constant τ chhota ho jata hai aur system target par bahut jaldi pahunchta hai!"
    },
    bodyEn: `
      <div class="grid-3">
        <div class="mini-box teal"><h4>4. Bandwidth &amp; Speed ↑</h4><p>Gain drops by $(1+GH)$, Bandwidth widens by $(1+GH)$. <strong>Gain &times; Bandwidth = Constant!</strong></p></div>
        <div class="mini-box"><h4>5. Stability (Double-Edged!)</h4><p>Moderate negative feedback stabilizes systems; excessive gain + delay causes wild oscillations (instability)!</p></div>
        <div class="mini-box violet"><h4>6. Nonlinearity Drops</h4><p>Dead-zone/distortion inside forward path $G$ is reduced by factor $(1 + GH)$.</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🎤 Why Does Too Much Feedback Cause Instability?</div>
        <p>Think of pushing a child on a swing: pushing gently in sync keeps it smooth. Pushing way too hard or slightly late makes the swing go crazy! Same with feedback gain $K$ — if $K$ is huge and the system has time delay, it over-corrects and oscillates endlessly.</p>
      </div>
      <div class="callout formula" style="text-align:left;">
        <div class="callout-title">📐 First-Order Speed &amp; Bandwidth Proof (Exam Favorite!)</div>
        <p style="margin:0;">Let Open-Loop $G(s) = \\frac{K}{\\tau s + 1}$ (Time Constant $= \\tau$, Bandwidth $= \\frac{1}{\\tau}$). Adding Unity Feedback ($H=1$):<br>
        $T(s) = \\frac{K}{\\tau s + 1 + K} = \\frac{K/(1+K)}{(\\frac{\\tau}{1+K})s + 1}$ &rArr; New Time Constant <strong>$\\tau_{CL} = \\frac{\\tau}{1+K}$</strong> &amp; New Bandwidth <strong>$BW_{CL} = \\frac{1+K}{\\tau} = (1+K)BW_{OL}$</strong>!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚡ Why Faster Response Needs More Actuator Power</div>
        <p>Shrinking $\\tau$ by $(1+K)$ means the motor must accelerate $1+K$ times faster initially — so ensure the actuator doesn't saturate!</p>
      </div>`,
    bodyHi: `
      <div class="grid-3">
        <div class="mini-box teal"><h4>4. Speed aur Bandwidth ↑</h4><p>Gain $(1+GH)$ kam hota hai toh Bandwidth $(1+GH)$ badh jati hai! <strong>Gain &times; Bandwidth = Constant!</strong></p></div>
        <div class="mini-box"><h4>5. Stability (Do-Dhari Talwar)</h4><p>Sahi feedback stable banata hai, par gain had se zyada karne par system hilne lagta hai (unstable)!</p></div>
        <div class="mini-box violet"><h4>6. Nonlinearity Kam</h4><p>Machine ke andar ki chhoti kharabiyan bhi $(1 + GH)$ guna kam ho jati hain.</p></div>
      </div>
      <div class="callout analogy">
        <div class="callout-title">🎤 Zyada Gain Se System Unstable Kyu Hota Hai?</div>
        <p>Jhoola jhulane jaisa socho: sahi taqaat se dhakka do toh jhoola mast chalta hai. Par agar bahut zor se ya galat time par dhakka do toh jhoola be-kaabu ho jata hai! Bilkul wahi haal high gain feedback mein hota hai.</p>
      </div>
      <div class="callout formula" style="text-align:left;">
        <div class="callout-title">📐 Speed aur Bandwidth Badhne Ka Pakka Proof</div>
        <p style="margin:0;">Maan lo Open-Loop $G(s) = \\frac{K}{\\tau s + 1}$ hai. Unity Feedback ($H=1$) lagane par:<br>
        $T(s) = \\frac{K}{\\tau s + 1 + K} = \\frac{K/(1+K)}{(\\frac{\\tau}{1+K})s + 1}$ &rArr; Naya Time Constant <strong>$\\tau_{CL} = \\frac{\\tau}{1+K}$</strong> aur Bandwidth <strong>$BW_{CL} = (1+K)BW_{OL}$</strong>!</p>
      </div>
      <div class="callout tip">
        <div class="callout-title">⚡ Speed Badhane Ki Keemat</div>
        <p>System ko $(1+K)$ guna tez karne ke liye shuruwat mein motor ya heater ko $(1+K)$ guna zyada taqaat lagani padti hai!</p>
      </div>`
  },

  // -------------------- NUMERICALS PAGES (27 TO 30) --------------------
  {
    id: "m27", page: 27, accent: "maroon", topicGroup: "topic4",
    cat: { en: "5. Numericals Set A", hi: "5. Numericals Set A" },
    title: { en: "27. Solved Numericals 1, 2 & 3 (Level 1 — Baby Steps)", hi: "27. Solved Numericals 1, 2 aur 3 (Level 1 — Ekdum Basic)" },
    bodyEn: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 1: Closed-Loop Gain &amp; Output (Neg vs Pos Feedback)</h4><span class="diff-badge">Baby Step #1</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q1:</strong> Given $G = 10$, $H = 0.1$, Input $R = 5$. Find Output $C$ for (a) Negative Feedback, (b) Positive Feedback.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1<br>Multiply</div><div>Find $G\\cdot H = 10 \\times 0.1 = 1$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2<br>Neg (−)</div><div>$T = \\frac{G}{1 + GH} = \\frac{10}{1 + 1} = 5$ &rArr; $C = T \\cdot R = 5 \\times 5 = 25$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3<br>Pos (+)</div><div>$T = \\frac{G}{1 - GH} = \\frac{10}{1 - 1} = \\frac{10}{0} = \\infty$ (System blows up!).</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 2: Finding Feedback Signal B and Error Signal E</h4><span class="diff-badge">Baby Step #2</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q2:</strong> A negative feedback system has $G = 20$, $H = 0.2$, and Input $R = 10$. Find Output $C$, Feedback $B$, and Error $E$!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$GH = 20 \\times 0.2 = 4$ &rArr; $T = \\frac{20}{1 + 4} = \\frac{20}{5} = 4$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Output $C = T \\cdot R = 4 \\times 10 = 40$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>Feedback $B = H\\cdot C = 0.2 \\times 40 = 8$. Error $E = R - B = 10 - 8 = 2$. (Check: $G\\cdot E = 20\\times 2 = 40 = C$ ✓!)</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 3: Unity Feedback Transfer Function (Laplace Form)</h4><span class="diff-badge">Baby Step #3</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q3:</strong> A unity negative feedback system has $G(s) = \\frac{4}{s + 2}$. Find $T(s)$.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Unity feedback means $H(s) = 1$. Formula: $T(s) = \\frac{G(s)}{1 + G(s)}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Multiply top &amp; bottom by $(s+2)$: $T(s) = \\frac{4}{(s + 2) + 4} = \\frac{4}{s + 6}$.</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">✅ Common Mistake Alert (Set A Numericals)</div>
        <p><strong>1.</strong> Always verify signs: Negative feedback uses <strong>$1 + GH$</strong>; Positive feedback uses <strong>$1 - GH$</strong>. &nbsp;<strong>2.</strong> Always double-check loop consistency: $C$ MUST equal $G \\times (R - HC)$!</p>
      </div>`,
    bodyHi: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 1: Gain aur Output Nikalna (Neg vs Pos Feedback)</h4><span class="diff-badge">Baby Step #1</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 1:</strong> Diya hai $G = 10$, $H = 0.1$, Input $R = 5$. Output $C$ nikaalo: (a) Negative Feedback, (b) Positive Feedback.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Pehle $G\\cdot H = 10 \\times 0.1 = 1$ nikaal lo.</div></div>
            <div class="step-item"><div class="step-tag">Step 2<br>Neg (−)</div><div>$T = \\frac{10}{1 + 1} = 5$ &rArr; Output $C = 5 \\times 5 = 25$ (Safe!).</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3<br>Pos (+)</div><div>$T = \\frac{10}{1 - 1} = \\frac{10}{0} = \\infty$ (System be-kaabu ho gaya!).</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 2: Output C, Feedback B aur Error E Sab Nikaalna</h4><span class="diff-badge">Baby Step #2</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 2:</strong> Ek negative feedback system mein $G = 20$, $H = 0.2$ aur $R = 10$ hai. $C$, $B$ aur $E$ batao.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$GH = 20 \\times 0.2 = 4$ &rArr; $T = \\frac{20}{1 + 4} = 4$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Output $C = T \\times R = 4 \\times 10 = 40$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>Feedback $B = 0.2 \\times 40 = 8$. Error $E = 10 - 8 = 2$. (Pakka check: $20 \\times 2 = 40$ ✓!)</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 3: Unity Feedback Laplace Transfer Function</h4><span class="diff-badge">Baby Step #3</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 3:</strong> Unity negative feedback system ka $G(s) = \\frac{4}{s + 2}$ hai. $T(s)$ nikaalo.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Unity matlab $H = 1$. Formula: $T(s) = \\frac{G}{1 + G}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Upar-neeche $(s+2)$ se guna karo: $T(s) = \\frac{4}{s + 2 + 4} = \\frac{4}{s + 6}$.</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">✅ Exam Mein Galti Se Bachne Ki Trick (Set A)</div>
        <p><strong>1.</strong> Negative feedback mein neeche <strong>$1 + GH$</strong> aur Positive mein <strong>$1 - GH$</strong> rakho. &nbsp;<strong>2.</strong> Answer check karne ke liye hamesha dekhna ki $G \\times (R - HC) = C$ aa raha hai ya nahi!</p>
      </div>`
  },

  {
    id: "m28", page: 28, accent: "emerald", topicGroup: "topic4",
    cat: { en: "5. Numericals Set B", hi: "5. Numericals Set B" },
    title: { en: "28. Solved Numericals 4, 5 & 6 (Level 2 — Sensitivity & % Change)", hi: "28. Solved Numericals 4, 5 aur 6 (Level 2 — Sensitivity Exam Qs)" },
    bodyEn: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 4: Open-Loop vs Closed-Loop Sensitivity (20% Drop in G)</h4><span class="diff-badge">Exam Classic #4</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q4:</strong> Given $G = 100$, $H = 0.09$. Due to heating, $G$ drops by <strong>20%</strong>. Find % drop in output for Open-Loop vs Closed-Loop.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1<br>Open-Loop</div><div>$S_{OL} = 1$ &rArr; $\\%\\Delta T_{OL} = 1 \\times (-20\\%) = -20\\%$ (Full 20% error!).</div></div>
            <div class="step-item"><div class="step-tag">Step 2<br>1 + GH</div><div>$G\\cdot H = 100 \\times 0.09 = 9$ &rArr; $1 + GH = 10$. So $S_{CL} = \\frac{1}{10} = 0.1$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3<br>Answer</div><div>$\\%\\Delta T_{CL} = 0.1 \\times (-20\\%) = -2\\%$! Feedback cut error <strong>10 times</strong>!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 5: Designing Feedback H to Keep Error Under 1%</h4><span class="diff-badge">Design Q #5</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q5:</strong> An amplifier has $G = 200$ which can vary by <strong>±10%</strong>. Find $H$ so closed-loop gain varies by at most <strong>±0.5%</strong>!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Sensitivity needed: $S = \\frac{\\%\\Delta T}{\\%\\Delta G} = \\frac{0.5\\%}{10\\%} = 0.05 = \\frac{1}{20}$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Since $S = \\frac{1}{1 + GH} = \\frac{1}{20}$ &rArr; $1 + GH = 20$ &rArr; $GH = 19$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>Put $G = 200$: $H = \\frac{19}{200} = 0.095$!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 6: Sensitivity With Respect to Sensor H!</h4><span class="diff-badge">Tricky Q #6</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q6:</strong> For $G = 90$, $H = 0.1$, what happens if SENSOR $H$ drifts by <strong>+10%</strong>?</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Formula wrt $H$: $S_{H}^{T} = \\frac{-GH}{1 + GH} = \\frac{-9}{1 + 9} = -0.9$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>$\\%\\Delta T = -0.9 \\times (+10\\%) = -9\\%$! Moral: Feedback protects against $G$, NOT against a faulty sensor $H$!</div></div>
          </div>
        </div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚡ 2-Mark Sensitivity Shortcut Formulas</div>
        <p>• Change in $G$: $\\%\\Delta T = \\frac{1}{1+GH} \\times \\%\\Delta G$ &nbsp;|&nbsp; • Change in $H$: $\\%\\Delta T = \\frac{-GH}{1+GH} \\times \\%\\Delta H$ (Minus sign means $H$ rising makes $T$ fall!).</p>
      </div>`,
    bodyHi: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 4: Open-Loop vs Closed-Loop Sensitivity (G 20% Gira)</h4><span class="diff-badge">Exam Classic #4</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 4:</strong> $G = 100$, $H = 0.09$. Garmi se $G$ <strong>20% gir gaya</strong>. Open-Loop aur Closed-Loop output par asar batao.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1<br>Open-Loop</div><div>$S_{OL} = 1$ &rArr; Output poora <strong>−20%</strong> gir jayega!</div></div>
            <div class="step-item"><div class="step-tag">Step 2<br>1 + GH</div><div>$G\\cdot H = 100 \\times 0.09 = 9$ &rArr; $1 + GH = 10$ &rArr; $S_{CL} = \\frac{1}{10} = 0.1$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3<br>Answer</div><div>$\\%\\Delta T_{CL} = 0.1 \\times (-20\\%) = -2\\%$! Feedback ne galti <strong>10 guna chhoti</strong> kar di!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 5: Kitna H Lagayein Ki Error 0.5% Se Kam Rahe?</h4><span class="diff-badge">Design Q #5</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 5:</strong> Ek amplifier $G = 200$ hai jo <strong>±10%</strong> hilega. $H$ nikaalo taaki final output sirf <strong>±0.5%</strong> hi hile!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Chahiye Sensitivity: $S = \\frac{0.5\\%}{10\\%} = 0.05 = \\frac{1}{20}$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>$\\frac{1}{1 + GH} = \\frac{1}{20}$ &rArr; $1 + GH = 20$ &rArr; $GH = 19$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>$H = \\frac{19}{200} = 0.095$ lagana padega!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 6: Agar Sensor H Khud 10% Kharab Ho Jaye Toh?</h4><span class="diff-badge">Tricky Q #6</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 6:</strong> $G = 90$, $H = 0.1$. Agar sensor $H$ <strong>+10%</strong> badal jaye toh output par kya asar padega?</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Formula: $S_{H}^{T} = \\frac{-GH}{1 + GH} = \\frac{-9}{10} = -0.9$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>$\\%\\Delta T = -0.9 \\times 10\\% = -9\\%$! Seekh: Feedback $G$ se bachata hai, par kharab sensor $H$ se nahi!</div></div>
          </div>
        </div>
      </div>
      <div class="callout purple">
        <div class="callout-title">⚡ Sensitivity Ka 2-Mark Shortcut</div>
        <p>• $G$ badle toh: $\\%\\Delta T = \\frac{1}{1+GH} \\times \\%\\Delta G$ &nbsp;|&nbsp; • $H$ badle toh: $\\%\\Delta T = \\frac{-GH}{1+GH} \\times \\%\\Delta H$ (Minus matlab $H$ badhne par $T$ ghatta hai!).</p>
      </div>`
  },

  {
    id: "m29", page: 29, accent: "indigo", topicGroup: "topic4",
    cat: { en: "5. Numericals Set C", hi: "5. Numericals Set C" },
    title: { en: "29. Solved Numericals 7, 8 & 9 (Disturbance & Multi-Block Loops)", hi: "29. Solved Numericals 7, 8 aur 9 (Disturbance aur Cascade Loops)" },
    bodyEn: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 7: Disturbance Rejection Using Diagram 1.6</h4><span class="diff-badge">Level 2 #7</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q7:</strong> In Diagram 1.6 (Page 25), $G_1 = 5$, $G_2 = 10$, $H = 0.18$, and Disturbance $D = 2$ ($R = 0$). Compare unwanted output with &amp; without feedback.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div><strong>Open-Loop (No Feedback):</strong> $C_{D(OL)} = G_2\\cdot D = 10 \\times 2 = 20$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div><strong>Loop Factor:</strong> $G_1\\cdot G_2\\cdot H = 5 \\times 10 \\times 0.18 = 9$ &rArr; $1 + G_1G_2H = 10$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div><strong>Closed-Loop:</strong> $C_{D(CL)} = \\frac{20}{10} = 2$! Unwanted kick dropped from <strong>20 &rarr; 2</strong>!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 8: Combined Output When BOTH R and D Are Present!</h4><span class="diff-badge">Superposition #8</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q8:</strong> Same system ($G_1 = 5, G_2 = 10, H = 0.18$). Now BOTH $R = 4$ and $D = 2$ act together. Find total $C$!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Due to $R$ alone: $C_R = \\frac{G_1 G_2}{1+G_1 G_2 H}\\cdot R = \\frac{50}{10} \\times 4 = 20$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Due to $D$ alone (from Q7): $C_D = 2$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>By Linearity (Superposition): Total $C = C_R + C_D = 20 + 2 = 22$!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 9: Two Series Blocks Inside Forward Path</h4><span class="diff-badge">Level 2 #9</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q9:</strong> Controller $G_1 = 3$ in series with Plant $G_2 = \\frac{1}{s+1}$, and feedback $H = 2$. Find $T(s)$.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Series blocks simply multiply: $G = G_1\\cdot G_2 = \\frac{3}{s + 1}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>$T(s) = \\frac{3}{s + 1 + 6} = \\frac{3}{s + 7}$.</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔑 Golden Superposition Rule (Multi-Input Loops)</div>
        <p>In any LTI system with BOTH Reference $R$ and Disturbance $D$: solve $C_R$ with $D=0$, solve $C_D$ with $R=0$, and simply add $C = C_R + C_D$! Never use $R$ formula for $D$!</p>
      </div>`,
    bodyHi: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 7: Bahari Disturbance Ko Kam Karna (Page 25 Diagram)</h4><span class="diff-badge">Level 2 #7</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 7:</strong> $G_1 = 5$, $G_2 = 10$, $H = 0.18$, aur Disturbance $D = 2$ ($R = 0$). Bina feedback vs Feedback ke saath galat output batao.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div><strong>Bina Feedback:</strong> $C_{D(OL)} = G_2\\cdot D = 10 \\times 2 = 20$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div><strong>Loop Factor:</strong> $G_1\\cdot G_2\\cdot H = 5 \\times 10 \\times 0.18 = 9$ &rArr; $1 + 9 = 10$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div><strong>Feedback Ke Saath:</strong> $C_{D(CL)} = \\frac{20}{10} = 2$! Musibat <strong>20 se ghat kar 2</strong> reh gayi!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 8: Jab R aur D Dono Ek Saath Aayein! (Superposition)</h4><span class="diff-badge">Superposition #8</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 8:</strong> Upar wale system mein agar $R = 4$ aur $D = 2$ dono saath dein toh total $C$ kya hoga?</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Sirf $R$ ki wajah se: $C_R = \\frac{50}{10} \\times 4 = 20$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Sirf $D$ ki wajah se (Sawal 7 se): $C_D = 2$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>Linear system mein dono jud jate hain: Total $C = 20 + 2 = 22$!</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 9: Do Series Blocks (G₁ aur G₂)</h4><span class="diff-badge">Level 2 #9</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 9:</strong> $G_1 = 3$ aur $G_2 = \\frac{1}{s+1}$ line mein hain, aur $H = 2$ hai. $T(s)$ nikaalo.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Series wale seedha multiply hote hain: $G = \\frac{3}{s + 1}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>$T(s) = \\frac{3}{s + 1 + 6} = \\frac{3}{s + 7}$.</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🔑 Superposition Niyam (Jab R aur D Dono Hon)</div>
        <p>Pehle $D = 0$ maankar $C_R$ nikaalo, phir $R = 0$ maankar $C_D$ nikaalo, aur aakhir mein dono ko seedha jod do: $C = C_R + C_D$!</p>
      </div>`
  },

  {
    id: "m30", page: 30, accent: "teal", topicGroup: "topic4",
    cat: { en: "5. Numericals Set D", hi: "5. Numericals Set D" },
    title: { en: "30. Solved Numericals 10, 11 & 12 (Time Constant, Bandwidth & Design)", hi: "30. Solved Numericals 10, 11 aur 12 (Speed, Bandwidth aur Design)" },
    bodyEn: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 10: Speeding Up a Slow Heater (Time Constant)</h4><span class="diff-badge">Level 3 #10</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q10:</strong> Open-loop heater $G(s) = \\frac{9}{20s + 1}$ ($\\tau_{OL} = 20\\text{s}$). Add unity negative feedback ($H = 1$). Find new $\\tau_{CL}$.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$T(s) = \\frac{9}{(20s + 1) + 9} = \\frac{9}{20s + 10}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Divide top &amp; bottom by 10 to get "+1": $T(s) = \\frac{0.9}{2s + 1}$ &rArr; New <strong>$\\tau_{CL} = 2\\text{s}$</strong> (10× Faster!).</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 11: Bandwidth Expansion (Gain-Bandwidth Product)</h4><span class="diff-badge">Level 3 #11</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q11:</strong> An open-loop amplifier has Gain $G = 100$ and Bandwidth $BW_{OL} = 10\\text{ kHz}$. We add negative feedback $H = 0.09$. Find new Gain &amp; Bandwidth!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Factor $1 + GH = 1 + 100(0.09) = 10$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>New Gain: $T = \\frac{100}{10} = 10$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>New Bandwidth: $BW_{CL} = 10\\text{ kHz} \\times 10 = 100\\text{ kHz}$! (Check: $100\\times 10k = 10\\times 100k$ Constant!)</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 12: Finding Missing Forward Gain G From T and H</h4><span class="diff-badge">Reverse Q #12</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Q12:</strong> A negative feedback system gives $T = 8$ when $H = 0.1$. Find the raw forward gain $G$!</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>Put values into $T = \\frac{G}{1 + GH}$ &rArr; $8 = \\frac{G}{1 + 0.1G}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Cross-multiply: $8(1 + 0.1G) = G$ &rArr; $8 + 0.8G = G$ &rArr; $0.2G = 8$ &rArr; <strong>$G = 40$</strong>!</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧪 Quick Self-Test Drill (Try Without Looking!)</div>
        <p><strong>Practice Q:</strong> If $G(s) = \\frac{15}{30s + 1}$ with unity negative feedback ($H=1$), find new $\\tau_{CL}$.<br><strong>Ans Check:</strong> $T(s) = \\frac{15}{30s + 16} = \\frac{15/16}{(30/16)s + 1} \\Rightarrow \\tau_{CL} = \\frac{30}{16} = 1.875\\text{s}$ (16× faster!).</p>
      </div>`,
    bodyHi: `
      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 10: Dheeme Heater Ko 10 Guna Tez Karna (Time Constant)</h4><span class="diff-badge">Level 3 #10</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 10:</strong> Heater $G(s) = \\frac{9}{20s + 1}$ ($\\tau_{OL} = 20\\text{s}$) mein Unity Negative Feedback ($H = 1$) lagaya. Naya Time Constant $\\tau_{CL}$ batao.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$T(s) = \\frac{9}{20s + 1 + 9} = \\frac{9}{20s + 10}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Peeche +1 laane ke liye 10 se divide karo: $T(s) = \\frac{0.9}{2s + 1}$ &rArr; Naya <strong>$\\tau_{CL} = 2\\text{s}$</strong> (10 guna tez!)</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 11: Bandwidth Badhana (Gain × Bandwidth = Constant)</h4><span class="diff-badge">Level 3 #11</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 11:</strong> Gain $G = 100$ aur Bandwidth $10\\text{ kHz}$ hai. Feedback $H = 0.09$ lagane par naya Gain aur Bandwidth nikaalo.</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$1 + GH = 1 + 9 = 10$.</div></div>
            <div class="step-item"><div class="step-tag">Step 2</div><div>Naya Gain: $T = \\frac{100}{10} = 10$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 3</div><div>Nayi Bandwidth: $10\\text{ kHz} \\times 10 = 100\\text{ kHz}$! (Gain 10 guna kam hua, Bandwidth 10 guna badh gayi!)</div></div>
          </div>
        </div>
      </div>

      <div class="numerical-card">
        <div class="numerical-head"><h4>Numerical 12: Ulta Sawal — T aur H Se G Nikaalna</h4><span class="diff-badge">Reverse Q #12</span></div>
        <div class="numerical-body">
          <div class="problem-statement"><strong>Sawal 12:</strong> Agar $T = 8$ aur $H = 0.1$ diya hai, toh $G$ kitna hoga?</div>
          <div class="step-list">
            <div class="step-item"><div class="step-tag">Step 1</div><div>$8 = \\frac{G}{1 + 0.1G}$.</div></div>
            <div class="step-item final-step"><div class="step-tag">Step 2</div><div>Cross-multiply: $8 + 0.8G = G$ &rArr; $0.2G = 8$ &rArr; <strong>$G = 40$</strong>!</div></div>
          </div>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🧪 Khud Practice Karne Ka Sawal (Self-Test)</div>
        <p><strong>Sawal:</strong> Agar $G(s) = \\frac{15}{30s + 1}$ mein unity negative feedback ($H=1$) lagayein, toh naya $\\tau_{CL}$ kya hoga?<br><strong>Answer Check:</strong> $T(s) = \\frac{15}{30s + 16} \\Rightarrow \\tau_{CL} = \\frac{30}{16} = 1.875\\text{s}$ (16 guna tez!).</p>
      </div>`
  },

  {
    id: "m31", page: 31, accent: "violet", topicGroup: "topic4",
    cat: { en: "6. MCQs & Live Lab", hi: "6. MCQs & Live Lab" },
    title: { en: "31. 16 Important MCQs (With Answers) + Live Feedback Simulator", hi: "31. 16 Exam MCQs (Answers Ke Saath) + Live Feedback Lab" },
    bodyEn: `
      <div class="mcq-grid">
        <div class="mcq-item"><strong>1. Open-loop systems do NOT have:</strong><br>A) Plant &nbsp; B) Controller &nbsp; C) Feedback &nbsp; D) Input<div class="mcq-ans">Ans: C) Feedback</div></div>
        <div class="mcq-item"><strong>2. A bread toaster is an example of:</strong><br>A) Open-loop &nbsp; B) Closed-loop &nbsp; C) Positive feedback<div class="mcq-ans">Ans: A) Open-loop</div></div>
        <div class="mcq-item"><strong>3. Negative feedback makes Sensitivity S:</strong><br>A) 1 &nbsp; B) Increase &nbsp; C) Decrease by (1+GH) &nbsp; D) Zero<div class="mcq-ans">Ans: C) Decrease by (1+GH)</div></div>
        <div class="mcq-item"><strong>4. Unity feedback means:</strong><br>A) G = 1 &nbsp; B) H = 1 &nbsp; C) E = 1 &nbsp; D) R = 1<div class="mcq-ans">Ans: B) H = 1</div></div>
        <div class="mcq-item"><strong>5. Positive feedback transfer function is:</strong><br>A) G/(1+GH) &nbsp; B) G/(1−GH) &nbsp; C) 1/(1+GH)<div class="mcq-ans">Ans: B) G/(1−GH)</div></div>
        <div class="mcq-item"><strong>6. Negative feedback increases:</strong><br>A) Gain &nbsp; B) Sensitivity &nbsp; C) Bandwidth &nbsp; D) Time constant<div class="mcq-ans">Ans: C) Bandwidth</div></div>
        <div class="mcq-item"><strong>7. Fixed-timer traffic light is:</strong><br>A) Open-loop &nbsp; B) Closed-loop &nbsp; C) Adaptive<div class="mcq-ans">Ans: A) Open-loop</div></div>
        <div class="mcq-item"><strong>8. Tachogenerator in DC motor measures:</strong><br>A) Current &nbsp; B) Speed (RPM) &nbsp; C) Heat<div class="mcq-ans">Ans: B) Speed (RPM)</div></div>
        <div class="mcq-item"><strong>9. A rocket burning fuel is:</strong><br>A) Time-invariant &nbsp; B) Time-varying &nbsp; C) Open-loop<div class="mcq-ans">Ans: B) Time-varying</div></div>
        <div class="mcq-item"><strong>10. Gain × Bandwidth product is:</strong><br>A) Zero &nbsp; B) Constant &nbsp; C) Infinite<div class="mcq-ans">Ans: B) Constant</div></div>
        <div class="mcq-item"><strong>11. Characteristic equation is:</strong><br>A) G = 0 &nbsp; B) 1 + GH = 0 &nbsp; C) R − C = 0<div class="mcq-ans">Ans: B) 1 + GH = 0</div></div>
        <div class="mcq-item"><strong>12. Automatic electric iron sensor is:</strong><br>A) Float &nbsp; B) Bimetallic strip &nbsp; C) Potentiometer<div class="mcq-ans">Ans: B) Bimetallic strip</div></div>
        <div class="mcq-item"><strong>13. Sensitivity of Closed-loop wrt Sensor H is:</strong><br>A) 1/(1+GH) &nbsp; B) −GH/(1+GH) &nbsp; C) 1 &nbsp; D) Zero<div class="mcq-ans">Ans: B) −GH/(1+GH)</div></div>
        <div class="mcq-item"><strong>14. A take-off point in a block diagram:</strong><br>A) Adds signals &nbsp; B) Splits signal copy &nbsp; C) Divides gain<div class="mcq-ans">Ans: B) Splits signal copy</div></div>
        <div class="mcq-item"><strong>15. Positive feedback is mainly used in:</strong><br>A) Room AC &nbsp; B) Oscillators &nbsp; C) Cruise Control<div class="mcq-ans">Ans: B) Oscillators</div></div>
        <div class="mcq-item"><strong>16. Adding negative feedback makes Time Constant τ:</strong><br>A) Larger &nbsp; B) Smaller (Faster) &nbsp; C) Unchanged<div class="mcq-ans">Ans: B) Smaller (Faster)</div></div>
      </div>

      <div class="callout tip">
        <div class="callout-title">🎯 3-Second Exam MCQ Elimination Rules</div>
        <p>• Whenever a question says <strong>"timer-based"</strong> or <strong>"no sensor"</strong> &rarr; pick <strong>Open-Loop</strong>.<br>• Negative feedback divides <strong>Gain, Sensitivity, Disturbance, Time Constant</strong> by $(1+GH)$ and multiplies <strong>Bandwidth</strong> by $(1+GH)$!</p>
      </div>

      <div class="interactive-panel no-print">
        <h4 style="margin:0 0 0.35rem; color:#6b152b;">🎛️ Interactive Feedback Lab (Play With G, H &amp; Drop %)</h4>
        <div class="slider-grid">
          <div class="slider-control"><label>Gain G <span id="valG">100</span></label><input type="range" id="sliderG" min="10" max="200" step="5" value="100"/></div>
          <div class="slider-control"><label>Feedback H <span id="valH">0.09</span></label><input type="range" id="sliderH" min="0.01" max="1" step="0.01" value="0.09"/></div>
          <div class="slider-control"><label>G Drop % <span id="valDrop">20%</span></label><input type="range" id="sliderDrop" min="5" max="50" step="5" value="20"/></div>
        </div>
        <div class="live-results">
          <div class="metric-box"><div class="metric-val" id="resFactor">10.00</div><div class="metric-lbl">Factor (1+GH)</div></div>
          <div class="metric-box"><div class="metric-val" id="resGain">10.00</div><div class="metric-lbl">Closed Gain T</div></div>
          <div class="metric-box"><div class="metric-val" id="resSens">0.100</div><div class="metric-lbl">Sensitivity S</div></div>
          <div class="metric-box"><div class="metric-val" id="resOutDrop">2.00%</div><div class="metric-lbl">Output Drop (OL=<span id="olDropTxt">20</span>%)</div></div>
        </div>
      </div>`,
    bodyHi: `
      <div class="mcq-grid">
        <div class="mcq-item"><strong>1. Open-loop mein kya NAHI hota?</strong><br>A) Plant &nbsp; B) Controller &nbsp; C) Feedback &nbsp; D) Input<div class="mcq-ans">Ans: C) Feedback</div></div>
        <div class="mcq-item"><strong>2. Bread toaster kiska example hai?</strong><br>A) Open-loop &nbsp; B) Closed-loop &nbsp; C) Positive feedback<div class="mcq-ans">Ans: A) Open-loop</div></div>
        <div class="mcq-item"><strong>3. Negative feedback se Sensitivity S:</strong><br>A) 1 hoti hai &nbsp; B) Badhti hai &nbsp; C) (1+GH) guna ghatti hai<div class="mcq-ans">Ans: C) (1+GH) guna ghatti hai</div></div>
        <div class="mcq-item"><strong>4. Unity feedback ka matlab:</strong><br>A) G = 1 &nbsp; B) H = 1 &nbsp; C) E = 1<div class="mcq-ans">Ans: B) H = 1</div></div>
        <div class="mcq-item"><strong>5. Positive feedback formula:</strong><br>A) G/(1+GH) &nbsp; B) G/(1−GH) &nbsp; C) 1/(1+GH)<div class="mcq-ans">Ans: B) G/(1−GH)</div></div>
        <div class="mcq-item"><strong>6. Negative feedback kya badhata hai?</strong><br>A) Gain &nbsp; B) Sensitivity &nbsp; C) Bandwidth<div class="mcq-ans">Ans: C) Bandwidth</div></div>
        <div class="mcq-item"><strong>7. Fixed-timer traffic light hai:</strong><br>A) Open-loop &nbsp; B) Closed-loop &nbsp; C) Adaptive<div class="mcq-ans">Ans: A) Open-loop</div></div>
        <div class="mcq-item"><strong>8. DC Motor mein Tachogenerator kya naapta hai?</strong><br>A) Current &nbsp; B) Speed (RPM) &nbsp; C) Heat<div class="mcq-ans">Ans: B) Speed (RPM)</div></div>
        <div class="mcq-item"><strong>9. Fuel jalata hua rocket hai:</strong><br>A) Time-invariant &nbsp; B) Time-varying<div class="mcq-ans">Ans: B) Time-varying</div></div>
        <div class="mcq-item"><strong>10. Gain × Bandwidth hamesha rehta hai:</strong><br>A) Zero &nbsp; B) Constant &nbsp; C) Infinite<div class="mcq-ans">Ans: B) Constant</div></div>
        <div class="mcq-item"><strong>11. Characteristic equation kaun si hai?</strong><br>A) G = 0 &nbsp; B) 1 + GH = 0 &nbsp; C) R − C = 0<div class="mcq-ans">Ans: B) 1 + GH = 0</div></div>
        <div class="mcq-item"><strong>12. Automatic press mein sensor kaun hota hai?</strong><br>A) Float &nbsp; B) Bimetallic strip &nbsp; C) Potentiometer<div class="mcq-ans">Ans: B) Bimetallic strip</div></div>
        <div class="mcq-item"><strong>13. Sensor H ke liye Sensitivity formula:</strong><br>A) 1/(1+GH) &nbsp; B) −GH/(1+GH) &nbsp; C) Zero<div class="mcq-ans">Ans: B) −GH/(1+GH)</div></div>
        <div class="mcq-item"><strong>14. Block diagram mein Take-off point kya karta hai?</strong><br>A) Signal jorta hai &nbsp; B) Copy bhejta hai &nbsp; C) Gain ghatata hai<div class="mcq-ans">Ans: B) Copy bhejta hai</div></div>
        <div class="mcq-item"><strong>15. Positive feedback kahan use hota hai?</strong><br>A) Room AC &nbsp; B) Oscillators &nbsp; C) Cruise Control<div class="mcq-ans">Ans: B) Oscillators</div></div>
        <div class="mcq-item"><strong>16. Negative feedback se Time Constant τ:</strong><br>A) Badhta hai &nbsp; B) Ghatta hai (Tez hota hai) &nbsp; C) Same rehta hai<div class="mcq-ans">Ans: B) Ghatta hai (Tez hota hai)</div></div>
      </div>

      <div class="callout tip">
        <div class="callout-title">🎯 Exam MCQ Solve Karne Ki 3-Second Trick</div>
        <p>• Jahan likha ho <strong>"timer par chalta hai"</strong> ya <strong>"no sensor"</strong> &rarr; turant <strong>Open-Loop</strong> tick karo.<br>• Negative feedback <strong>Gain, Sensitivity, Disturbance, Time Constant</strong> ko $(1+GH)$ se divide karta hai aur <strong>Bandwidth</strong> ko multiply!</p>
      </div>`
  },

  {
    id: "m32", page: 32, accent: "maroon", topicGroup: "topic4",
    cat: { en: "7. Viva & Cheat Sheet", hi: "7. Viva & Formula Sheet" },
    title: { en: "32. 10 Viva Questions + Master Formula Sheet (Last-Minute Revision)", hi: "32. 10 Viva Sawal + Poori Unit 1 Ki Master Formula Sheet" },
    bodyEn: `
      <div class="grid-2">
        <div class="callout formula" style="text-align:left;">
          <div class="callout-title">📐 Master Formula Sheet (Unit 1)</div>
          <ul style="margin:0;">
            <li>Open-Loop: $T = G$, $S = 1$</li>
            <li>Closed-Loop (−ve): $T = \\frac{G}{1 + GH}$</li>
            <li>Closed-Loop (+ve): $T = \\frac{G}{1 - GH}$</li>
            <li>Error Ratio: $\\frac{E}{R} = \\frac{1}{1 + GH}$</li>
            <li>Sensitivity wrt $G$: $S_{G}^{T} = \\frac{1}{1 + GH}$</li>
            <li>Sensitivity wrt $H$: $S_{H}^{T} = \\frac{-GH}{1 + GH}$</li>
            <li>Disturbance Ratio: $\\frac{C_D}{D} = \\frac{G_2}{1 + G_1 G_2 H}$</li>
            <li>Closed Time Constant: $\\tau_{CL} = \\frac{\\tau_{OL}}{1 + K}$</li>
            <li>Closed Bandwidth: $BW_{CL} = BW_{OL}(1 + GH)$</li>
          </ul>
        </div>
        <div class="callout tip">
          <div class="callout-title">🎤 Top 10 Viva / Oral Exam Questions</div>
          <ol style="margin:0; font-size:0.82rem;">
            <li><strong>Q: Why negative feedback?</strong> A: Positive blows up; negative stabilizes &amp; cuts error.</li>
            <li><strong>Q: What is Unity feedback?</strong> A: $H(s) = 1$ (direct output comparison).</li>
            <li><strong>Q: What is Characteristic eq?</strong> A: $1 + G(s)H(s) = 0$.</li>
            <li><strong>Q: Does feedback ALWAYS help stability?</strong> A: No! Huge gain + delay causes oscillations.</li>
            <li><strong>Q: Why study LTI?</strong> A: Superposition &amp; Laplace Transform apply cleanly!</li>
            <li><strong>Q: Give 1 natural closed-loop example.</strong> A: Body temperature regulation (37°C).</li>
            <li><strong>Q: What is a Take-off point?</strong> A: Splits signal copy without altering strength.</li>
            <li><strong>Q: What is Gain-Bandwidth law?</strong> A: Gain × Bandwidth stays constant!</li>
            <li><strong>Q: Why buy a better sensor $H$ than plant $G$?</strong> A: Because $S_H^T \\approx -1$ while $S_G^T \\approx 0$!</li>
            <li><strong>Q: Where is Positive feedback useful?</strong> A: Signal generators &amp; electronic Oscillators!</li>
          </ol>
        </div>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>✍️ Must-Draw Exam Diagrams</h4><p>• 6-Block Control Architecture (Page 4)<br>• Open-Loop vs Closed-Loop Canonical Diagram (Page 10 &amp; 12)<br>• Disturbance $D(s)$ Injection Loop (Page 25)<br>• 2 Real Examples: Room AC + Water Tank Float</p></div>
        <div class="mini-box amber"><h4>⚠️ Last-Minute Pitfalls to Avoid</h4><p>• Don't confuse <strong>OLTF ($GH$)</strong> with <strong>CLTF ($\\frac{G}{1+GH}$)</strong>!<br>• Never forget $R=0$ when computing Disturbance $C_D$!<br>• Check sign at Summing Point: $(+)$ vs $(-)$ flips $+GH$ to $-GH$!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🌟 Ready for Full Marks, Kanak!</div>
        <p>Unit 1.0 covers <strong>15–20% of the entire Linear Control Systems paper</strong> and builds the foundation for Block Reduction (Unit 2), Time Response (Unit 3), and Stability (Unit 4). Revise the formulas once before sleeping — you've got this!</p>
      </div>`,
    bodyHi: `
      <div class="grid-2">
        <div class="callout formula" style="text-align:left;">
          <div class="callout-title">📐 Unit 1 Ke Saare Formulas Ek Jagah</div>
          <ul style="margin:0;">
            <li>Open-Loop: $T = G$, $S = 1$</li>
            <li>Closed-Loop (−ve): $T = \\frac{G}{1 + GH}$</li>
            <li>Closed-Loop (+ve): $T = \\frac{G}{1 - GH}$</li>
            <li>Error Ratio: $\\frac{E}{R} = \\frac{1}{1 + GH}$</li>
            <li>Sensitivity ($G$): $S_{G}^{T} = \\frac{1}{1 + GH}$</li>
            <li>Sensitivity ($H$): $S_{H}^{T} = \\frac{-GH}{1 + GH}$</li>
            <li>Disturbance Output: $\\frac{C_D}{D} = \\frac{G_2}{1 + G_1 G_2 H}$</li>
            <li>Time Constant: $\\tau_{CL} = \\frac{\\tau_{OL}}{1 + K}$</li>
            <li>Bandwidth: $BW_{CL} = BW_{OL}(1 + GH)$</li>
          </ul>
        </div>
        <div class="callout tip">
          <div class="callout-title">🎤 Viva Mein Puche Jane Wale 10 Pakke Sawal</div>
          <ol style="margin:0; font-size:0.82rem;">
            <li><strong>Negative feedback kyu?</strong> Positive system phod deta hai; negative shant aur accurate rakhta hai.</li>
            <li><strong>Unity feedback kya hai?</strong> Jab $H(s) = 1$ ho.</li>
            <li><strong>Characteristic equation?</strong> $1 + G(s)H(s) = 0$.</li>
            <li><strong>Kya feedback hamesha stable banata hai?</strong> Nahi, bahut high gain par unstable bhi kar sakta hai!</li>
            <li><strong>LTI kyu padhte hain?</strong> Taaki Superposition aur Laplace Transform lag sake.</li>
            <li><strong>Natural closed-loop example?</strong> Sharir ka temperature 37°C rehna.</li>
            <li><strong>Take-off point?</strong> Signal ki photocopy doosre wire par bhejne wala dot (●).</li>
            <li><strong>Gain-Bandwidth rule?</strong> Gain × Bandwidth = Constant!</li>
            <li><strong>Sensor $H$ mehenga kyu lete hain?</strong> Kyunki $S_H^T \\approx -1$ hota hai jabki $S_G^T \\approx 0$!</li>
            <li><strong>Positive feedback kahan kaam aata hai?</strong> Oscillators mein waves banane ke liye!</li>
          </ol>
        </div>
      </div>
      <div class="grid-2">
        <div class="mini-box indigo"><h4>✍️ Exam Mein Pakke Aane Wale Diagrams</h4><p>• 6-Block Architecture (Page 4)<br>• Open-Loop vs Closed-Loop Diagram (Page 10 &amp; 12)<br>• Disturbance $D(s)$ Block Diagram (Page 25)<br>• 2 Real Examples: Room AC aur Water Tank</p></div>
        <div class="mini-box amber"><h4>⚠️ Exam Mein Yeh 3 Galtiyan Mat Karna</h4><p>• <strong>OLTF ($GH$)</strong> aur <strong>CLTF ($\\frac{G}{1+GH}$)</strong> mein confuse mat hona!<br>• Disturbance $C_D$ nikaalte waqt $R=0$ zaroor rakhna!<br>• Summing circle ka $(-)$ ya $(+)$ sign dhyan se dekhna!</p></div>
      </div>
      <div class="callout purple">
        <div class="callout-title">🌟 Full Marks Ke Liye Taiyaar, Kanak!</div>
        <p>Unit 1.0 se exam mein <strong>15–20% paper seedha aata hai</strong> aur yahi aage ke saare units (Block Reduction, Time Response, Routh Stability) ki neev hai. Bas sone se pehle ek baar formula box dekh lena — sab mast hoga!</p>
      </div>`
  }
];
