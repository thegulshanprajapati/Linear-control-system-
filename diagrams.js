/* ==========================================================================
   Colorful Responsive SVG Diagram Library (26+ Diagrams for Unit 1.0)
   Every SVG uses viewBox scaling so it fits 100% cleanly on mobile phones
   and prints sharply with Maroon + vibrant accent colors.
   ========================================================================== */

window.LCS_DIAGRAMS = (function () {
  const DEFS = `
    <defs>
      <marker id="mMaroon" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#6b152b"/></marker>
      <marker id="mTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0f766e"/></marker>
      <marker id="mIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#3730a3"/></marker>
      <marker id="mAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#b45309"/></marker>
      <marker id="mEmerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#047857"/></marker>
    </defs>`;

  function box(w, h, inner) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${DEFS}<rect x="3" y="3" width="${w-6}" height="${h-6}" rx="12" fill="#fffbfc" stroke="#e5cfd5" stroke-width="1.6"/>${inner}</svg>`;
  }

  function sumCircle(cx, cy, r, topSign = "+", botSign = "−") {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#6b152b" stroke-width="2.4"/>
      <line x1="${cx-r*0.68}" y1="${cy-r*0.68}" x2="${cx+r*0.68}" y2="${cy+r*0.68}" stroke="#c99ea9" stroke-width="1.4"/>
      <line x1="${cx+r*0.68}" y1="${cy-r*0.68}" x2="${cx-r*0.68}" y2="${cy+r*0.68}" stroke="#c99ea9" stroke-width="1.4"/>
      <text x="${cx-r*0.52}" y="${cy+4}" text-anchor="middle" font-size="13" font-weight="900" fill="#047857">${topSign}</text>
      <text x="${cx}" y="${cy+r*0.72}" text-anchor="middle" font-size="14" font-weight="900" fill="#9f1239">${botSign}</text>`;
  }

  return {
    // 1. Road map of Unit 1
    roadmap: box(700, 175, `
      <rect x="24" y="38" width="142" height="96" rx="11" fill="#fae6eb" stroke="#6b152b" stroke-width="2"/>
      <text x="95" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#4d0d1d">1. Concepts</text>
      <text x="95" y="88" text-anchor="middle" font-size="11" fill="#73525b">System, Signals,</text>
      <text x="95" y="104" text-anchor="middle" font-size="11" fill="#73525b">Types (LTI)</text>
      <line x1="166" y1="86" x2="195" y2="86" stroke="#6b152b" stroke-width="2.5" marker-end="url(#mMaroon)"/>

      <rect x="200" y="38" width="142" height="96" rx="11" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="271" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">2. Open vs Closed</text>
      <text x="271" y="88" text-anchor="middle" font-size="11" fill="#134e4a">No Feedback vs</text>
      <text x="271" y="104" text-anchor="middle" font-size="11" fill="#134e4a">Self-Checking</text>
      <line x1="342" y1="86" x2="371" y2="86" stroke="#0f766e" stroke-width="2.5" marker-end="url(#mTeal)"/>

      <rect x="376" y="38" width="142" height="96" rx="11" fill="#eef2ff" stroke="#3730a3" stroke-width="2"/>
      <text x="447" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">3. Examples</text>
      <text x="447" y="88" text-anchor="middle" font-size="11" fill="#312e81">Toaster, AC, Iron,</text>
      <text x="447" y="104" text-anchor="middle" font-size="11" fill="#312e81">Tank, Car, Body</text>
      <line x1="518" y1="86" x2="547" y2="86" stroke="#3730a3" stroke-width="2.5" marker-end="url(#mIndigo)"/>

      <rect x="552" y="38" width="124" height="96" rx="11" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
      <text x="614" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">4. Feedback</text>
      <text x="614" y="88" text-anchor="middle" font-size="11" fill="#78350f">Gain, Sensitivity,</text>
      <text x="614" y="104" text-anchor="middle" font-size="11" fill="#78350f">Noise + Math</text>
      <text x="350" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#6b152b">Zero Knowledge Needed → Step-by-Step Mastery of All 4 Pillars!</text>
    `),

    // 2. Basic System IPO
    basicSystem: box(700, 165, `
      <rect x="28" y="45" width="145" height="68" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="2"/>
      <text x="100" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#3730a3">INPUT (Cause)</text>
      <text x="100" y="95" text-anchor="middle" font-size="11" fill="#4338ca">230V AC / Pedal</text>
      <line x1="173" y1="79" x2="256" y2="79" stroke="#3730a3" stroke-width="2.6" marker-end="url(#mIndigo)"/>

      <rect x="262" y="38" width="176" height="82" rx="12" fill="#6b152b" stroke="#350713" stroke-width="2.2"/>
      <text x="350" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">SYSTEM</text>
      <text x="350" y="95" text-anchor="middle" font-size="11.5" fill="#ffe8b3">(Parts Working Together)</text>
      <line x1="438" y1="79" x2="520" y2="79" stroke="#047857" stroke-width="2.6" marker-end="url(#mEmerald)"/>

      <rect x="526" y="45" width="146" height="68" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
      <text x="599" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#047857">OUTPUT (Effect)</text>
      <text x="599" y="95" text-anchor="middle" font-size="11" fill="#065f46">Airflow / Motion</text>
      <text x="350" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#6b152b">System = Group of components turning Cause (Input) into Useful Effect (Output)</text>
    `),

    // 3. Control System vs Uncontrolled
    fanControl: box(700, 195, `
      <text x="30" y="30" font-size="12.5" font-weight="800" fill="#b45309">A. Plain System (No Control): Always Runs at Full Speed!</text>
      <rect x="30" y="42" width="130" height="44" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="95" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Switch ON</text>
      <line x1="160" y1="64" x2="232" y2="64" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <rect x="238" y="42" width="180" height="44" rx="8" fill="#fae6eb" stroke="#6b152b" stroke-width="1.8"/>
      <text x="328" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#4d0d1d">Ceiling Fan Motor</text>
      <line x1="418" y1="64" x2="495" y2="64" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <rect x="501" y="42" width="170" height="44" rx="8" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="586" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">Fixed 100% Speed</text>

      <line x1="24" y1="100" x2="676" y2="100" stroke="#e5cfd5" stroke-dasharray="5 4"/>

      <text x="30" y="124" font-size="12.5" font-weight="800" fill="#0f766e">B. Control System: Regulator Lets YOU Command Desired Speed!</text>
      <rect x="30" y="136" width="115" height="44" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="87" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">Speed Knob (3)</text>
      <line x1="145" y1="158" x2="195" y2="158" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="201" y="136" width="135" height="44" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="268" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Controller (Dimmer)</text>
      <line x1="336" y1="158" x2="386" y2="158" stroke="#3730a3" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <rect x="392" y="136" width="125" height="44" rx="8" fill="#6b152b" stroke="#350713" stroke-width="1.8"/>
      <text x="454" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Fan Motor</text>
      <line x1="517" y1="158" x2="562" y2="158" stroke="#047857" stroke-width="2.2" marker-end="url(#mEmerald)"/>
      <rect x="568" y="136" width="106" height="44" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="621" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Exact Speed</text>
    `),

    // 4. 6-Block Architecture
    sixBlock: box(740, 235, `
      <rect x="18" y="48" width="94" height="54" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="2"/>
      <text x="65" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3730a3">Reference</text>
      <text x="65" y="88" text-anchor="middle" font-size="10.5" fill="#4338ca">Transducer</text>
      <line x1="112" y1="75" x2="148" y2="75" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      ${sumCircle(170, 75, 17, "+", "−")}
      <text x="170" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6b152b">Error Detector</text>
      <line x1="187" y1="75" x2="232" y2="75" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      <rect x="238" y="48" width="110" height="54" rx="8" fill="#fae6eb" stroke="#6b152b" stroke-width="2"/>
      <text x="293" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#4d0d1d">Controller</text>
      <text x="293" y="88" text-anchor="middle" font-size="10" fill="#73525b">(Brain / Logic)</text>
      <line x1="348" y1="75" x2="386" y2="75" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      <rect x="392" y="48" width="108" height="54" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
      <text x="446" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">Actuator</text>
      <text x="446" y="88" text-anchor="middle" font-size="10" fill="#78350f">(Muscle / Valve)</text>
      <line x1="500" y1="75" x2="538" y2="75" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      <rect x="544" y="48" width="108" height="54" rx="8" fill="#6b152b" stroke="#350713" stroke-width="2"/>
      <text x="598" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Plant</text>
      <text x="598" y="88" text-anchor="middle" font-size="10" fill="#ffe8b3">(Process)</text>
      <line x1="652" y1="75" x2="720" y2="75" stroke="#047857" stroke-width="2.4" marker-end="url(#mEmerald)"/>
      <text x="692" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">C(s)</text>

      <circle cx="678" cy="75" r="4.5" fill="#0f766e"/>
      <polyline points="678,75 678,168 454,168" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="295" y="143" width="152" height="50" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="371" y="165" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Sensor / Feedback H(s)</text>
      <text x="371" y="181" text-anchor="middle" font-size="10" fill="#134e4a">(Eyes Measuring Output)</text>
      <polyline points="295,168 170,168 170,96" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <text x="370" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4d0d1d">6 Pillars: (1) Input Transducer (2) Comparator (3) Controller (4) Actuator (5) Plant (6) Sensor</text>
    `),

    // 5. Signal Flow Map
    signalsMap: box(700, 190, `
      <rect x="24" y="25" width="120" height="58" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="84" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">r(t) / R(s)</text>
      <text x="84" y="68" text-anchor="middle" font-size="10.5" fill="#4338ca">Reference Goal</text>
      <line x1="144" y1="54" x2="180" y2="54" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>

      <rect x="186" y="25" width="120" height="58" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="246" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">e(t) = r − b</text>
      <text x="246" y="68" text-anchor="middle" font-size="10.5" fill="#78350f">Error Signal</text>
      <line x1="306" y1="54" x2="342" y2="54" stroke="#b45309" stroke-width="2" marker-end="url(#mAmber)"/>

      <rect x="348" y="25" width="134" height="58" rx="8" fill="#fae6eb" stroke="#6b152b" stroke-width="1.8"/>
      <text x="415" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#6b152b">u(t) / m(t)</text>
      <text x="415" y="68" text-anchor="middle" font-size="10.5" fill="#73525b">Control Effort</text>
      <line x1="482" y1="54" x2="518" y2="54" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>

      <rect x="524" y="25" width="150" height="58" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="599" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">c(t) / C(s)</text>
      <text x="599" y="68" text-anchor="middle" font-size="10.5" fill="#065f46">Controlled Output</text>

      <rect x="150" y="110" width="190" height="54" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="245" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">b(t) = H·c(t)</text>
      <text x="245" y="150" text-anchor="middle" font-size="10.5" fill="#134e4a">Feedback Signal</text>

      <rect x="368" y="110" width="210" height="54" rx="8" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="473" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">d(t) / n(t)</text>
      <text x="473" y="150" text-anchor="middle" font-size="10.5" fill="#73525b">Disturbance / Sensor Noise</text>
    `),

    // 6. 4-Quadrant Natural/Man-Made & Manual/Auto
    quadrant: box(700, 210, `
      <line x1="350" y1="20" x2="350" y2="192" stroke="#6b152b" stroke-width="2"/>
      <line x1="30" y1="106" x2="670" y2="106" stroke="#6b152b" stroke-width="2"/>

      <rect x="42" y="26" width="290" height="68" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="187" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">Natural + Automatic</text>
      <text x="187" y="72" text-anchor="middle" font-size="11.5" fill="#065f46">Body Temp 37°C, Pupil Light Reflex</text>

      <rect x="368" y="26" width="290" height="68" rx="9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="513" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">Man-Made + Automatic</text>
      <text x="513" y="72" text-anchor="middle" font-size="11.5" fill="#312e81">Room AC, Autopilot, Cruise Control</text>

      <rect x="42" y="118" width="290" height="68" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="187" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">Biological + Manual Effort</text>
      <text x="187" y="164" text-anchor="middle" font-size="11.5" fill="#78350f">Catching a Ball, Riding Bicycle</text>

      <rect x="368" y="118" width="290" height="68" rx="9" fill="#fae6eb" stroke="#6b152b" stroke-width="1.8"/>
      <text x="513" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="#6b152b">Man-Made + Manual</text>
      <text x="513" y="164" text-anchor="middle" font-size="11.5" fill="#73525b">Gas Stove Knob, Tap Water Mixing</text>
    `),

    // 7. Linear vs Non-Linear Graph
    linearVsNonlinear: box(700, 210, `
      <!-- Left: Linear -->
      <rect x="24" y="18" width="310" height="175" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="179" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">LINEAR (Straight Line)</text>
      <line x1="70" y1="162" x2="295" y2="162" stroke="#065f46" stroke-width="2"/>
      <line x1="70" y1="162" x2="70" y2="56" stroke="#065f46" stroke-width="2"/>
      <line x1="70" y1="162" x2="275" y2="62" stroke="#047857" stroke-width="3.2"/>
      <circle cx="140" cy="128" r="4.5" fill="#6b152b"/>
      <circle cx="210" cy="94" r="4.5" fill="#6b152b"/>
      <text x="185" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">2× Input → Exact 2× Output (Superposition)</text>

      <!-- Right: Non-Linear -->
      <rect x="366" y="18" width="310" height="175" rx="10" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="521" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">NON-LINEAR (Bends / Saturates)</text>
      <line x1="412" y1="162" x2="637" y2="162" stroke="#6b152b" stroke-width="2"/>
      <line x1="412" y1="162" x2="412" y2="56" stroke="#6b152b" stroke-width="2"/>
      <path d="M412,162 L442,162 Q480,158 515,105 T630,78" fill="none" stroke="#9f1239" stroke-width="3.2"/>
      <text x="450" y="150" font-size="10" font-weight="700" fill="#9f1239">Dead-zone</text>
      <text x="580" y="68" font-size="10" font-weight="700" fill="#9f1239">Saturation</text>
      <text x="525" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Flat at start or saturates at top!</text>
    `),

    // 8. Time-Invariant vs Time-Varying
    ltiVsLtv: box(700, 185, `
      <rect x="24" y="20" width="312" height="145" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="180" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">Time-Invariant (LTI)</text>
      <text x="180" y="70" text-anchor="middle" font-size="11.5" fill="#312e81">10 AM Input → Response A</text>
      <text x="180" y="90" text-anchor="middle" font-size="11.5" fill="#312e81">5 PM Input → SAME Response A</text>
      <rect x="65" y="106" width="230" height="40" rx="7" fill="#fff" stroke="#3730a3"/>
      <text x="180" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">Mass &amp; R, L, C stay CONSTANT</text>

      <rect x="364" y="20" width="312" height="145" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="520" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">Time-Varying (LTV)</text>
      <text x="520" y="70" text-anchor="middle" font-size="11.5" fill="#78350f">Rocket at t=0s: Heavy (Full Fuel)</text>
      <text x="520" y="90" text-anchor="middle" font-size="11.5" fill="#78350f">Rocket at t=60s: Light (Fuel Burnt!)</text>
      <rect x="405" y="106" width="230" height="40" rx="7" fill="#fff" stroke="#b45309"/>
      <text x="520" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Parameters m(t) change with time!</text>
    `),

    // 9. Continuous vs Discrete & SISO vs MIMO
    contVsDisc: box(700, 195, `
      <rect x="24" y="18" width="310" height="160" rx="10" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="179" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">Continuous vs Discrete Signals</text>
      <path d="M52,95 Q95,48 138,95 T224,95 T300,95" fill="none" stroke="#0f766e" stroke-width="2.6"/>
      <text x="179" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">Analog: Smooth at every instant t</text>
      <line x1="65" y1="162" x2="65" y2="136" stroke="#6b152b" stroke-width="3"/><circle cx="65" cy="136" r="3.5" fill="#6b152b"/>
      <line x1="115" y1="162" x2="115" y2="128" stroke="#6b152b" stroke-width="3"/><circle cx="115" cy="128" r="3.5" fill="#6b152b"/>
      <line x1="165" y1="162" x2="165" y2="142" stroke="#6b152b" stroke-width="3"/><circle cx="165" cy="142" r="3.5" fill="#6b152b"/>
      <line x1="215" y1="162" x2="215" y2="130" stroke="#6b152b" stroke-width="3"/><circle cx="215" cy="130" r="3.5" fill="#6b152b"/>
      <line x1="265" y1="162" x2="265" y2="146" stroke="#6b152b" stroke-width="3"/><circle cx="265" cy="146" r="3.5" fill="#6b152b"/>
      <text x="179" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#6b152b">Digital: Sampled steps (kT)</text>

      <rect x="366" y="18" width="310" height="160" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="521" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">SISO vs MIMO Systems</text>
      <line x1="396" y1="74" x2="462" y2="74" stroke="#6d28d9" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <rect x="468" y="56" width="106" height="36" rx="7" fill="#6d28d9"/>
      <text x="521" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">SISO (1→1)</text>
      <line x1="574" y1="74" x2="640" y2="74" stroke="#6d28d9" stroke-width="2.2" marker-end="url(#mIndigo)"/>

      <line x1="396" y1="126" x2="462" y2="126" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <line x1="396" y1="146" x2="462" y2="146" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="468" y="114" width="106" height="44" rx="7" fill="#6b152b"/>
      <text x="521" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">MIMO (Multi)</text>
      <line x1="574" y1="126" x2="640" y2="126" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <line x1="574" y1="146" x2="640" y2="146" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
    `),

    // 10. Open Loop Detailed
    openLoop: box(700, 185, `
      <line x1="470" y1="22" x2="470" y2="62" stroke="#b45309" stroke-width="2.4" marker-end="url(#mAmber)"/>
      <rect x="378" y="10" width="184" height="22" rx="6" fill="#fffbeb" stroke="#b45309"/>
      <text x="470" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Disturbance D(s) (Uncorrected!)</text>

      <line x1="25" y1="96" x2="115" y2="96" stroke="#3730a3" stroke-width="2.5" marker-end="url(#mIndigo)"/>
      <text x="70" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">Input R(s)</text>

      <rect x="122" y="64" width="145" height="64" rx="9" fill="#eef2ff" stroke="#3730a3" stroke-width="2"/>
      <text x="194" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">Controller</text>
      <text x="194" y="110" text-anchor="middle" font-size="10.5" fill="#4338ca">(Fixed Calibration)</text>

      <line x1="267" y1="96" x2="375" y2="96" stroke="#6b152b" stroke-width="2.5" marker-end="url(#mMaroon)"/>
      <text x="321" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#6b152b">Command u(t)</text>

      <rect x="382" y="64" width="176" height="64" rx="9" fill="#6b152b" stroke="#350713" stroke-width="2"/>
      <text x="470" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Plant G(s)</text>
      <text x="470" y="110" text-anchor="middle" font-size="10.5" fill="#ffe8b3">(Heater / Motor)</text>

      <line x1="558" y1="96" x2="670" y2="96" stroke="#047857" stroke-width="2.5" marker-end="url(#mEmerald)"/>
      <text x="618" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">Output C(s)</text>

      <rect x="160" y="144" width="380" height="26" rx="13" fill="#fef2f2" stroke="#9f1239" stroke-dasharray="4 3"/>
      <text x="350" y="161" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">✗ NO FEEDBACK PATH — Output Never Checks Back! ✗</text>
    `),

    // 11. Open Loop Tradeoff Bar
    openTradeoff: box(700, 165, `
      <rect x="28" y="24" width="305" height="118" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="180" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">✓ Why Use Open-Loop?</text>
      <text x="45" y="72" font-size="11.5" fill="#065f46">• Super Cheap (No expensive sensor)</text>
      <text x="45" y="92" font-size="11.5" fill="#065f46">• Always Stable (Zero oscillation risk)</text>
      <text x="45" y="112" font-size="11.5" fill="#065f46">• Easy to repair &amp; wire up</text>
      <text x="45" y="132" font-size="11.5" fill="#065f46">• Best when inputs are predictable</text>

      <rect x="366" y="24" width="305" height="118" rx="9" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="518" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">✗ Why It Fails Sometimes?</text>
      <text x="383" y="72" font-size="11.5" fill="#881337">• Wrong output if disturbance enters</text>
      <text x="383" y="92" font-size="11.5" fill="#881337">• Needs frequent manual recalibration</text>
      <text x="383" y="112" font-size="11.5" fill="#881337">• Aging/heat shifts output directly</text>
      <text x="383" y="132" font-size="11.5" fill="#881337">• Slow response &amp; narrow bandwidth</text>
    `),

    // 12. Canonical Closed-Loop
    closedLoop: box(740, 250, `
      <line x1="20" y1="82" x2="115" y2="82" stroke="#3730a3" stroke-width="2.5" marker-end="url(#mIndigo)"/>
      <text x="66" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">R(s)</text>
      <text x="66" y="100" text-anchor="middle" font-size="10.5" fill="#4338ca">Target</text>

      ${sumCircle(140, 82, 19, "+", "−")}
      <text x="140" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6b152b">Comparator</text>

      <line x1="159" y1="82" x2="262" y2="82" stroke="#b45309" stroke-width="2.5" marker-end="url(#mAmber)"/>
      <text x="210" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">E(s) = R − B</text>
      <text x="210" y="100" text-anchor="middle" font-size="10.5" fill="#78350f">Error</text>

      <rect x="270" y="48" width="215" height="68" rx="10" fill="#6b152b" stroke="#350713" stroke-width="2.2"/>
      <text x="377" y="78" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Forward Gain G(s)</text>
      <text x="377" y="98" text-anchor="middle" font-size="11" fill="#ffe8b3">(Controller + Actuator + Plant)</text>

      <line x1="485" y1="82" x2="708" y2="82" stroke="#047857" stroke-width="2.5" marker-end="url(#mEmerald)"/>
      <text x="666" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">C(s)</text>
      <text x="666" y="100" text-anchor="middle" font-size="10.5" fill="#065f46">Output</text>

      <circle cx="585" cy="82" r="5" fill="#0f766e"/>
      <text x="585" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">Take-off ●</text>

      <polyline points="585,82 585,186 468,186" fill="none" stroke="#0f766e" stroke-width="2.5" marker-end="url(#mTeal)"/>
      <rect x="292" y="154" width="170" height="62" rx="10" fill="#ecfdfb" stroke="#0f766e" stroke-width="2.2"/>
      <text x="377" y="182" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f766e">Feedback H(s)</text>
      <text x="377" y="200" text-anchor="middle" font-size="10.5" fill="#134e4a">(Sensor / Transducer)</text>
      <polyline points="292,186 140,186 140,106" fill="none" stroke="#0f766e" stroke-width="2.5" marker-end="url(#mTeal)"/>
      <text x="215" y="174" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">B(s) = H·C</text>

      <text x="370" y="238" text-anchor="middle" font-size="12" font-weight="800" fill="#4d0d1d">Closed-Loop Transfer Function:  T(s) = C(s) / R(s) = G(s) / [ 1 + G(s)H(s) ]</text>
    `),

    // 13. Negative vs Positive Feedback Wave
    negVsPos: box(700, 195, `
      <rect x="24" y="18" width="310" height="158" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="179" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#047857">Negative Feedback (−): Stabilizes!</text>
      <line x1="55" y1="88" x2="305" y2="88" stroke="#065f46" stroke-dasharray="4 3"/>
      <path d="M55,152 Q85,48 120,98 T190,85 T295,88" fill="none" stroke="#047857" stroke-width="3"/>
      <text x="179" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Settles smoothly onto Target!  T = G / (1 + GH)</text>

      <rect x="366" y="18" width="310" height="158" rx="10" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="521" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9f1239">Positive Feedback (+): Runs Away!</text>
      <line x1="395" y1="138" x2="645" y2="138" stroke="#6b152b" stroke-dasharray="4 3"/>
      <path d="M395,136 Q430,130 465,112 T545,62 T620,45" fill="none" stroke="#9f1239" stroke-width="3"/>
      <text x="521" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Explodes like Mic Screech!  T = G / (1 − GH)</text>
    `),

    // 14. Derivation Step Visual
    derivationBox: box(700, 175, `
      <rect x="22" y="24" width="195" height="62" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="119" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">Step 1: Error</text>
      <text x="119" y="70" text-anchor="middle" font-size="12" fill="#312e81">E = R − B = R − H·C</text>
      <line x1="217" y1="55" x2="250" y2="55" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      <rect x="255" y="24" width="195" height="62" rx="8" fill="#fae6eb" stroke="#6b152b" stroke-width="1.8"/>
      <text x="352" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#6b152b">Step 2: Multiply by G</text>
      <text x="352" y="70" text-anchor="middle" font-size="12" fill="#4d0d1d">C = G·(R − H·C)</text>
      <line x1="450" y1="55" x2="483" y2="55" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>

      <rect x="488" y="24" width="190" height="62" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="583" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">Step 3: Collect C</text>
      <text x="583" y="70" text-anchor="middle" font-size="12" fill="#065f46">C(1 + GH) = G·R</text>

      <rect x="145" y="106" width="410" height="46" rx="9" fill="#6b152b"/>
      <text x="350" y="135" text-anchor="middle" font-size="14" font-weight="800" fill="#ffe8b3">FINAL RESULT:  C(s) / R(s) = G(s) / [ 1 + G(s)H(s) ]</text>
    `),

    // 15. Unity vs Non-Unity Feedback
    unityVsNon: box(700, 215, `
      <!-- Top: Unity -->
      <text x="26" y="26" font-size="12.5" font-weight="800" fill="#0f766e">A. Unity Feedback System (H(s) = 1 — Direct Wire Back!)</text>
      <line x1="26" y1="60" x2="105" y2="60" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>
      ${sumCircle(125, 60, 14, "+", "−")}
      <line x1="139" y1="60" x2="265" y2="60" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="272" y="38" width="160" height="44" rx="8" fill="#6b152b"/>
      <text x="352" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">G(s)</text>
      <line x1="432" y1="60" x2="660" y2="60" stroke="#047857" stroke-width="2" marker-end="url(#mEmerald)"/>
      <circle cx="520" cy="60" r="4" fill="#0f766e"/>
      <polyline points="520,60 520,98 125,98 125,78" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#mTeal)"/>
      <text x="330" y="93" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">Direct Wire (H = 1) → T = G / (1 + G)</text>

      <!-- Bottom: Non-Unity -->
      <line x1="24" y1="114" x2="676" y2="114" stroke="#e5cfd5" stroke-dasharray="5 4"/>
      <text x="26" y="136" font-size="12.5" font-weight="800" fill="#6d28d9">B. Non-Unity Feedback System (Sensor Has Gain H(s) ≠ 1)</text>
      <line x1="26" y1="164" x2="105" y2="164" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>
      ${sumCircle(125, 164, 14, "+", "−")}
      <line x1="139" y1="164" x2="265" y2="164" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="272" y="144" width="160" height="40" rx="8" fill="#6b152b"/>
      <text x="352" y="169" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">G(s)</text>
      <line x1="432" y1="164" x2="660" y2="164" stroke="#047857" stroke-width="2" marker-end="url(#mEmerald)"/>
      <circle cx="520" cy="164" r="4" fill="#6d28d9"/>
      <polyline points="520,164 520,198 408,198" fill="none" stroke="#6d28d9" stroke-width="2" marker-end="url(#mIndigo)"/>
      <rect x="282" y="184" width="120" height="26" rx="6" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="342" y="201" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">H(s) Sensor</text>
      <polyline points="282,198 125,198 125,182" fill="none" stroke="#6d28d9" stroke-width="2" marker-end="url(#mIndigo)"/>
    `),

    // 16. Scorecard Comparison
    scorecard: box(700, 170, `
      <text x="350" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#4d0d1d">Quick Scorecard: Open-Loop vs Closed-Loop</text>
      <text x="30" y="58" font-size="12" font-weight="700" fill="#4d0d1d">Accuracy</text>
      <rect x="155" y="45" width="120" height="16" rx="8" fill="#fda4af"/><text x="285" y="58" font-size="11" fill="#9f1239">Open (Low)</text>
      <rect x="395" y="45" width="240" height="16" rx="8" fill="#047857"/><text x="645" y="58" font-size="11" fill="#047857">Closed (High)</text>

      <text x="30" y="88" font-size="12" font-weight="700" fill="#4d0d1d">Low Cost</text>
      <rect x="155" y="75" width="215" height="16" rx="8" fill="#047857"/><text x="380" y="88" font-size="11" fill="#047857">Open (Cheap)</text>
      <rect x="475" y="75" width="110" height="16" rx="8" fill="#fbbf24"/><text x="595" y="88" font-size="11" fill="#b45309">Closed (Costly)</text>

      <text x="30" y="118" font-size="12" font-weight="700" fill="#4d0d1d">Noise Shield</text>
      <rect x="155" y="105" width="75" height="16" rx="8" fill="#fda4af"/><text x="240" y="118" font-size="11" fill="#9f1239">Open (Weak)</text>
      <rect x="395" y="105" width="235" height="16" rx="8" fill="#0f766e"/><text x="640" y="118" font-size="11" fill="#0f766e">Closed (Strong)</text>

      <text x="30" y="148" font-size="12" font-weight="700" fill="#4d0d1d">Bandwidth</text>
      <rect x="155" y="135" width="95" height="16" rx="8" fill="#c7d2fe"/><text x="260" y="148" font-size="11" fill="#3730a3">Open (Small)</text>
      <rect x="395" y="135" width="235" height="16" rx="8" fill="#3730a3"/><text x="640" y="148" font-size="11" fill="#3730a3">Closed (Large)</text>
    `),

    // 17. 4 Open-Loop Examples Sheet
    openExamples: box(720, 235, `
      <text x="22" y="28" font-size="12" font-weight="800" fill="#6b152b">1. Bread Toaster:</text>
      <rect x="155" y="12" width="120" height="32" rx="6" fill="#fffbeb" stroke="#b45309"/><text x="215" y="32" text-anchor="middle" font-size="11" font-weight="700">2-Min Timer</text>
      <line x1="275" y1="28" x2="315" y2="28" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="320" y="12" width="140" height="32" rx="6" fill="#6b152b"/><text x="390" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Heating Coil</text>
      <line x1="460" y1="28" x2="500" y2="28" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <text x="595" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">Toast (No Color Check)</text>

      <text x="22" y="84" font-size="12" font-weight="800" fill="#3730a3">2. Traffic Light:</text>
      <rect x="155" y="68" width="120" height="32" rx="6" fill="#eef2ff" stroke="#3730a3"/><text x="215" y="88" text-anchor="middle" font-size="11" font-weight="700">60s Relay Timer</text>
      <line x1="275" y1="84" x2="315" y2="84" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>
      <rect x="320" y="68" width="140" height="32" rx="6" fill="#3730a3"/><text x="390" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">R / Y / G Lights</text>
      <line x1="460" y1="84" x2="500" y2="84" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>
      <text x="595" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">Cars (No Traffic Sensor)</text>

      <text x="22" y="140" font-size="12" font-weight="800" fill="#0f766e">3. Washer Timer:</text>
      <rect x="155" y="124" width="120" height="32" rx="6" fill="#ecfdfb" stroke="#0f766e"/><text x="215" y="144" text-anchor="middle" font-size="11" font-weight="700">15-Min Dial</text>
      <line x1="275" y1="140" x2="315" y2="140" stroke="#0f766e" stroke-width="2" marker-end="url(#mTeal)"/>
      <rect x="320" y="124" width="140" height="32" rx="6" fill="#0f766e"/><text x="390" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Spin Drum Motor</text>
      <line x1="460" y1="140" x2="500" y2="140" stroke="#0f766e" stroke-width="2" marker-end="url(#mTeal)"/>
      <text x="595" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">Wash (No Dirt Sensor)</text>

      <text x="22" y="196" font-size="12" font-weight="800" fill="#6d28d9">4. Stepper Motor:</text>
      <rect x="155" y="180" width="120" height="32" rx="6" fill="#f5f3ff" stroke="#6d28d9"/><text x="215" y="200" text-anchor="middle" font-size="11" font-weight="700">Pulse Train</text>
      <line x1="275" y1="196" x2="315" y2="196" stroke="#6d28d9" stroke-width="2" marker-end="url(#mIndigo)"/>
      <rect x="320" y="180" width="140" height="32" rx="6" fill="#6d28d9"/><text x="390" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Stepper Shaft</text>
      <line x1="460" y1="196" x2="500" y2="196" stroke="#6d28d9" stroke-width="2" marker-end="url(#mIndigo)"/>
      <text x="595" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d28d9">Fixed Angle Steps</text>
    `),

    // 18. Thermal Closed-Loop (Iron & AC)
    thermalLoop: box(720, 210, `
      <text x="24" y="26" font-size="12.5" font-weight="800" fill="#6b152b">Thermal Closed-Loop: Automatic Electric Iron &amp; Room Air Conditioner</text>
      <line x1="24" y1="74" x2="105" y2="74" stroke="#3730a3" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <text x="64" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Set Temp (24°C)</text>
      ${sumCircle(126, 74, 16, "+", "−")}
      <line x1="142" y1="74" x2="210" y2="74" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <rect x="216" y="48" width="165" height="52" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
      <text x="298" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">Thermostat Relay</text>
      <text x="298" y="88" text-anchor="middle" font-size="10" fill="#78350f">(Switches ON / OFF)</text>
      <line x1="381" y1="74" x2="435" y2="74" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      <rect x="441" y="48" width="155" height="52" rx="8" fill="#6b152b"/>
      <text x="518" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Heater / AC Coil</text>
      <text x="518" y="88" text-anchor="middle" font-size="10" fill="#ffe8b3">(Room / Soleplate)</text>
      <line x1="596" y1="74" x2="695" y2="74" stroke="#047857" stroke-width="2.2" marker-end="url(#mEmerald)"/>
      <text x="655" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">Actual Temp</text>

      <circle cx="628" cy="74" r="4.5" fill="#0f766e"/>
      <polyline points="628,74 628,154 475,154" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="275" y="130" width="194" height="48" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="372" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Bimetallic Strip / Thermistor</text>
      <text x="372" y="168" text-anchor="middle" font-size="10" fill="#134e4a">(Temperature Sensor)</text>
      <polyline points="275,154 126,154 126,95" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
    `),

    // 19. Water Tank Physical + Block
    waterTank: box(720, 210, `
      <!-- Left: Physical sketch -->
      <rect x="24" y="20" width="215" height="170" rx="9" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="131" y="39" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Physical Tank Sketch</text>
      <rect x="58" y="65" width="145" height="105" fill="#fff" stroke="#0f766e" stroke-width="2.2"/>
      <rect x="60" y="108" width="141" height="60" fill="#bae6fd"/>
      <line x1="35" y1="78" x2="90" y2="78" stroke="#0284c7" stroke-width="4"/>
      <line x1="90" y1="78" x2="145" y2="108" stroke="#6b152b" stroke-width="2.5"/>
      <circle cx="152" cy="110" r="11" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <text x="152" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Float Ball + Lever</text>

      <!-- Right: Block Diagram -->
      <text x="480" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#6b152b">Equivalent Block Diagram</text>
      <line x1="255" y1="78" x2="310" y2="78" stroke="#3730a3" stroke-width="2" marker-end="url(#mIndigo)"/>
      <text x="280" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#3730a3">Ref Level</text>
      ${sumCircle(328, 78, 14, "+", "−")}
      <line x1="342" y1="78" x2="380" y2="78" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="385" y="56" width="102" height="44" rx="7" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="436" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Inlet Valve</text>
      <line x1="487" y1="78" x2="522" y2="78" stroke="#6b152b" stroke-width="2" marker-end="url(#mMaroon)"/>
      <rect x="528" y="56" width="102" height="44" rx="7" fill="#6b152b"/>
      <text x="579" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Water Tank</text>
      <line x1="630" y1="78" x2="690" y2="78" stroke="#047857" stroke-width="2" marker-end="url(#mEmerald)"/>
      <circle cx="655" cy="78" r="4" fill="#0f766e"/>
      <polyline points="655,78 655,152 548,152" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#mTeal)"/>
      <rect x="415" y="132" width="128" height="38" rx="7" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="479" y="155" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">Float Ball Sensor</text>
      <polyline points="415,152 328,152 328,96" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#mTeal)"/>
    `),

    // 20. DC Motor Speed Control
    dcMotor: box(720, 200, `
      <text x="24" y="26" font-size="12.5" font-weight="800" fill="#3730a3">Electrical Example: Closed-Loop DC Motor Speed Control</text>
      <line x1="24" y1="74" x2="108" y2="74" stroke="#3730a3" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <text x="64" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Set RPM (V_ref)</text>
      ${sumCircle(128, 74, 15, "+", "−")}
      <line x1="143" y1="74" x2="212" y2="74" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <rect x="218" y="48" width="155" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="2"/>
      <text x="295" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">Power Amplifier</text>
      <text x="295" y="88" text-anchor="middle" font-size="10" fill="#4338ca">(Boosts Voltage)</text>
      <line x1="373" y1="74" x2="435" y2="74" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      <rect x="441" y="48" width="150" height="52" rx="8" fill="#6b152b"/>
      <text x="516" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">DC Motor + Load</text>
      <text x="516" y="88" text-anchor="middle" font-size="10" fill="#ffe8b3">(Spins at ω RPM)</text>
      <line x1="591" y1="74" x2="694" y2="74" stroke="#047857" stroke-width="2.2" marker-end="url(#mEmerald)"/>
      <text x="655" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">Speed ω</text>

      <circle cx="628" cy="74" r="4.5" fill="#0f766e"/>
      <polyline points="628,74 628,150 475,150" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="282" y="128" width="186" height="44" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="375" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Tachogenerator (Sensor)</text>
      <text x="375" y="164" text-anchor="middle" font-size="9.8" fill="#134e4a">(Converts RPM → Voltage)</text>
      <polyline points="282,150 128,150 128,94" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
    `),

    // 21. Human Driving Car
    humanCar: box(720, 200, `
      <text x="24" y="26" font-size="12.5" font-weight="800" fill="#6d28d9">Biological Closed-Loop: Human Driving a Car in the Center of a Lane</text>
      <line x1="24" y1="74" x2="108" y2="74" stroke="#3730a3" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <text x="64" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Road Lane</text>
      ${sumCircle(128, 74, 15, "+", "−")}
      <line x1="143" y1="74" x2="212" y2="74" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <rect x="218" y="48" width="155" height="52" rx="8" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2"/>
      <text x="295" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">Human Brain</text>
      <text x="295" y="88" text-anchor="middle" font-size="10" fill="#5b21b6">(Decides Steering)</text>
      <line x1="373" y1="74" x2="435" y2="74" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      <rect x="441" y="48" width="150" height="52" rx="8" fill="#6b152b"/>
      <text x="516" y="71" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Hands + Car</text>
      <text x="516" y="88" text-anchor="middle" font-size="10" fill="#ffe8b3">(Turns Steering)</text>
      <line x1="591" y1="74" x2="694" y2="74" stroke="#047857" stroke-width="2.2" marker-end="url(#mEmerald)"/>
      <text x="655" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">Car Position</text>

      <circle cx="628" cy="74" r="4.5" fill="#0f766e"/>
      <polyline points="628,74 628,150 475,150" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="282" y="128" width="186" height="44" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="375" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Human Eyes (Sensor)</text>
      <text x="375" y="164" text-anchor="middle" font-size="9.8" fill="#134e4a">(Watches Lane Lines)</text>
      <polyline points="282,150 128,150 128,94" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
    `),

    // 22. Mind Map of 6 Feedback Effects
    effectsWheel: box(700, 220, `
      <rect x="245" y="78" width="210" height="62" rx="30" fill="#6b152b" stroke="#d49b35" stroke-width="3"/>
      <text x="350" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">NEGATIVE FEEDBACK</text>
      <text x="350" y="125" text-anchor="middle" font-size="11.5" fill="#ffe8b3">Hero Factor: (1 + GH)</text>

      <rect x="25" y="20" width="190" height="46" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
      <text x="120" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3730a3">1. Gain Reduces</text>
      <text x="120" y="56" text-anchor="middle" font-size="10.5" fill="#4338ca">T = G / (1 + GH)</text>
      <line x1="215" y1="54" x2="255" y2="90" stroke="#3730a3" stroke-width="2"/>

      <rect x="25" y="88" width="190" height="46" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="120" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">2. Sensitivity Drops</text>
      <text x="120" y="124" text-anchor="middle" font-size="10.5" fill="#065f46">S = 1 / (1 + GH)</text>
      <line x1="215" y1="111" x2="245" y2="111" stroke="#047857" stroke-width="2"/>

      <rect x="25" y="156" width="190" height="46" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
      <text x="120" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">3. Disturbance Fights</text>
      <text x="120" y="192" text-anchor="middle" font-size="10.5" fill="#78350f">Noise ÷ (1 + GH)</text>
      <line x1="215" y1="168" x2="255" y2="128" stroke="#b45309" stroke-width="2"/>

      <rect x="485" y="20" width="190" height="46" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="580" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">4. Bandwidth &amp; Speed ↑</text>
      <text x="580" y="56" text-anchor="middle" font-size="10.5" fill="#134e4a">BW × (1+GH), τ ÷ (1+K)</text>
      <line x1="485" y1="54" x2="445" y2="90" stroke="#0f766e" stroke-width="2"/>

      <rect x="485" y="88" width="190" height="46" rx="8" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="580" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">5. Stability Control</text>
      <text x="580" y="124" text-anchor="middle" font-size="10.5" fill="#881337">Careful at very high K!</text>
      <line x1="485" y1="111" x2="455" y2="111" stroke="#9f1239" stroke-width="2"/>

      <rect x="485" y="156" width="190" height="46" rx="8" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="580" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">6. Nonlinearity Drops</text>
      <text x="580" y="192" text-anchor="middle" font-size="10.5" fill="#5b21b6">Cleaner linear output</text>
      <line x1="485" y1="168" x2="445" y2="128" stroke="#6d28d9" stroke-width="2"/>
    `),

    // 23. Gain Reduction Tradeoff
    gainCurve: box(700, 175, `
      <rect x="28" y="22" width="300" height="130" rx="9" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="178" y="45" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9f1239">Open-Loop Gain = G = 1000</text>
      <rect x="55" y="65" width="246" height="28" rx="6" fill="#e11d48"/>
      <text x="178" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">HUGE Raw Gain (Wobbly!)</text>
      <text x="178" y="122" text-anchor="middle" font-size="11" fill="#881337">If G drops 20%, Output drops 20%!</text>

      <rect x="372" y="22" width="300" height="130" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="522" y="45" text-anchor="middle" font-size="12.5" font-weight="800" fill="#047857">Closed-Loop Gain ≈ 1/H = 10</text>
      <rect x="442" y="65" width="160" height="28" rx="6" fill="#047857"/>
      <text x="522" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Steady &amp; Exact Gain!</text>
      <text x="522" y="122" text-anchor="middle" font-size="11" fill="#065f46">If G drops 20%, Output changes &lt; 0.2%!</text>
    `),

    // 24. Sensitivity Comparison Meter
    sensitivityMeter: box(700, 170, `
      <text x="350" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#4d0d1d">Suppose Motor Ages &amp; Loses 20% Strength (ΔG = −20%)</text>
      <rect x="30" y="46" width="300" height="102" rx="9" fill="#fef2f2" stroke="#9f1239" stroke-width="1.8"/>
      <text x="180" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9f1239">Open-Loop (Sensitivity = 1)</text>
      <rect x="55" y="85" width="250" height="22" rx="11" fill="#fecdd3"/>
      <rect x="55" y="85" width="200" height="22" rx="11" fill="#e11d48"/>
      <text x="180" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Output Drops Full −20%!</text>

      <rect x="370" y="46" width="300" height="102" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
      <text x="520" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#047857">Closed-Loop (1 + GH = 10)</text>
      <rect x="395" y="85" width="250" height="22" rx="11" fill="#a7f3d0"/>
      <rect x="395" y="85" width="24" height="22" rx="11" fill="#047857"/>
      <text x="520" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">Output Drops ONLY −2% (10× Safer!)</text>
    `),

    // 25. Disturbance Block Diagram
    disturbance: box(740, 225, `
      <line x1="20" y1="88" x2="96" y2="88" stroke="#3730a3" stroke-width="2.2" marker-end="url(#mIndigo)"/>
      <text x="56" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">R(s)</text>
      ${sumCircle(116, 88, 15, "+", "−")}
      <line x1="131" y1="88" x2="188" y2="88" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      <rect x="194" y="60" width="115" height="56" rx="8" fill="#fae6eb" stroke="#6b152b" stroke-width="2"/>
      <text x="251" y="85" text-anchor="middle" font-size="13" font-weight="800" fill="#6b152b">G₁(s)</text>
      <text x="251" y="102" text-anchor="middle" font-size="10" fill="#73525b">(Controller)</text>
      <line x1="309" y1="88" x2="368" y2="88" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      ${sumCircle(388, 88, 15, "+", "+")}
      <line x1="388" y1="22" x2="388" y2="67" stroke="#b45309" stroke-width="2.2" marker-end="url(#mAmber)"/>
      <text x="388" y="17" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">Disturbance D(s)</text>
      <line x1="403" y1="88" x2="462" y2="88" stroke="#6b152b" stroke-width="2.2" marker-end="url(#mMaroon)"/>
      <rect x="468" y="60" width="122" height="56" rx="8" fill="#6b152b"/>
      <text x="529" y="85" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">G₂(s)</text>
      <text x="529" y="102" text-anchor="middle" font-size="10" fill="#ffe8b3">(Plant / Drone)</text>
      <line x1="590" y1="88" x2="710" y2="88" stroke="#047857" stroke-width="2.2" marker-end="url(#mEmerald)"/>
      <text x="676" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">C(s)</text>

      <circle cx="628" cy="88" r="4.5" fill="#0f766e"/>
      <polyline points="628,88 628,166 436,166" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <rect x="315" y="144" width="115" height="42" rx="8" fill="#ecfdfb" stroke="#0f766e" stroke-width="2"/>
      <text x="372" y="170" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">H(s)</text>
      <polyline points="315,166 116,166 116,108" fill="none" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mTeal)"/>
      <text x="370" y="208" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4d0d1d">Closed-Loop Disturbance Output: C_D = [ G₂ / (1 + G₁G₂H) ] · D  (Much smaller than G₂·D!)</text>
    `),

    // 26. Bandwidth & Time Constant Step Curve
    speedCurve: box(700, 195, `
      <line x1="65" y1="158" x2="365" y2="158" stroke="#4d0d1d" stroke-width="2"/>
      <line x1="65" y1="158" x2="65" y2="28" stroke="#4d0d1d" stroke-width="2"/>
      <line x1="65" y1="48" x2="360" y2="48" stroke="#9f1239" stroke-dasharray="4 3"/>
      <text x="348" y="42" text-anchor="end" font-size="10.5" font-weight="700" fill="#9f1239">Target = 100%</text>

      <!-- Fast Closed-Loop -->
      <path d="M65,158 Q88,52 175,49 L355,48" fill="none" stroke="#047857" stroke-width="3.2"/>
      <text x="132" y="70" font-size="11" font-weight="800" fill="#047857">Closed-Loop (FAST! τ = 2s)</text>

      <!-- Slow Open-Loop -->
      <path d="M65,158 Q165,86 355,58" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="6 3"/>
      <text x="235" y="114" font-size="11" font-weight="800" fill="#b45309">Open-Loop (SLOW! τ = 20s)</text>

      <rect x="395" y="28" width="280" height="138" rx="10" fill="#ecfdfb" stroke="#0f766e" stroke-width="1.8"/>
      <text x="535" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">Speed &amp; Bandwidth Law</text>
      <text x="535" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#134e4a">τ_CL = τ_OL / (1 + K)</text>
      <text x="535" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#134e4a">BW_CL = BW_OL × (1 + GH)</text>
      <text x="535" y="130" text-anchor="middle" font-size="11" fill="#047857">Gain × Bandwidth = CONSTANT!</text>
      <text x="535" y="148" text-anchor="middle" font-size="10.5" fill="#065f46">(Smaller Gain = Larger Bandwidth)</text>
    `)
  };
})();
