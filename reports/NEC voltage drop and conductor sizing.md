# Size for ampacity, then upsize for voltage drop

The NEC has never made the familiar "3% branch, 5% total" voltage drop figures mandatory. In the 2017, 2020, 2023 and 2026 editions they appear only in Informational Notes, and 90.5(C) says Informational Notes are not enforceable. Only two articles set enforceable numeric limits: Article 647 (sensitive electronic equipment) and Article 695 (fire pumps). Beyond those, voltage drop becomes binding only through energy codes such as ASHRAE 90.1 §8.4.1, through local amendments, or through manufacturer instructions enforced under 110.3(B). The NEC supplies the data for the calculation in Chapter 9, Table 8 (dc resistance) and Table 9 (ac resistance, reactance and effective Z), but it prescribes no voltage drop formula. Trade practice uses three methods: the K-factor (circular-mil) formula, the Table 8 resistance method, and the Table 9 effective-Z method. Conductor sizing runs in a fixed order. First, size for ampacity using two independent checks (termination temperature and conditions of use), and confirm overcurrent protection under 240.4. Only after that, upsize for voltage drop. That last step can force a proportionally larger equipment grounding conductor (EGC), a larger raceway, and lugs that can accept the bigger wire. The 2026 edition keeps the method but renumbers several key rules: feeder sizing moves from 215.2 to 215.4, load calculations from Article 220 to Article 120, and the EGC proportional-increase rule appears to move from 250.122(B) to 250.122(D). An electrician or exam candidate has to track the section numbers by edition.

## The 3%/5% guidance has moved around but has never been enforceable

The wording has hardly changed in a decade, but its location in the code has moved twice. In 2017 and 2020, secondary sources place the branch-circuit note at **210.19(A)(1) Informational Note No. 4** and the feeder note at 215.2(A)(1) Informational Note No. 2. Mike Holt calls the 3% figure "not a requirement; it's just a recommendation" ([Mike Holt sample PDF](https://www.mikeholt.com/instructor2/img/product/pdf/1284398024sample.pdf)).

For **2023**, CMP-2's Second Revision SR-8042 rewrote the 210.19 parent text to cover circuits up to 1000 V ac / 1500 V dc. It moved the note there as a single unnumbered Informational Note: branch-circuit conductors "sized to prevent a voltage drop exceeding 3 percent at the farthest outlet… and where the maximum total voltage drop on both feeders and branch circuits to the farthest outlet does not exceed 5 percent, provide reasonable efficiency of operation." The feeder companion became **215.2(A)(2) Informational Note No. 2** ([NFPA CMP-2 Second Draft statements](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2022_NEC_P02_SD_SRStatements.pdf)).

For **2026**, First Revision FR-7573 kept the 210.19 note word for word ([NFPA CMP-2 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf)). CMP-10's FR-8995 moved feeder sizing from **215.2 to 215.4** under the NEC Style Manual. It kept the 3%/5% note as Informational Note No. 2 after 215.4(A)(2) and added Informational Note No. 3, which points back to the 210.19 note ([NFPA CMP-10 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P10_FD_PrelimFR.pdf)). The CMP-2 Second Draft also refers throughout to "215.4(A)" and "215.4(B)" for feeder sizing, which confirms that the move took effect ([NFPA CMP-2 Second Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_SD_PrelimSR.pdf)).

One source points the other way. An IAEI article written to the 2026 NEC still cites "215.2(A)" generically ([IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)). Because the NFPA drafts are the primary evidence, treat 215.4 as the 2026 location and check it against the printed book.

| Edition | Branch-circuit note | Feeder note | Enforceable? |
|---|---|---|---|
| 2017 | 210.19(A)(1) IN No. 4 (secondary sources) | 215.2(A)(1) IN No. 2 | No, per 90.5(C) |
| 2020 | 210.19(A)(1) IN No. 4 (secondary sources) | 215.2(A)(1) IN No. 2 | No |
| 2023 | 210.19, unnumbered IN on the parent text | 215.2(A)(2) IN No. 2 | No |
| 2026 | 210.19, unnumbered IN (unchanged) | 215.4(A)(2) IN No. 2, plus new IN No. 3 cross-reference (draft text; final lettering unverified) | No |

The feeder note's wording is ambiguous: it says "3 percent at the farthest outlet," not "3 percent on the feeder." That ambiguity is why designers commonly split the 5% budget as **2% feeder plus 3% branch**. The split is a design convention, not a code rule ([NFPA CMP-10 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P10_FD_PrelimFR.pdf)). The legal basis for calling the figures advisory is **90.5(C)**: explanatory material such as Informational Notes is "not enforceable as requirements of this Code" ([EC&M Code Q&A](https://www.ecmweb.com/national-electrical-code/qa/article/20901783/code-qa-sizing-branch-circuit-conductors)). AHJs that want a hard limit write one in by local amendment. Douglas County, Colorado, for example, modified the 2023 feeder note to read "3 percent at the furthest termination" ([Douglas County amendments](https://www.douglas.co.us/documents/building-codes-amendments-to-the-2023-national-electrical-code-nec.pdf)). Some web pages claim that 2026 "consolidates voltage drop requirements into dedicated sections," but nothing in the NFPA draft text supports that claim.

The 2026 cycle added only one new voltage drop item, and it is a caution, not a mandate. New Informational Note No. 2 to **480.4(B)** (storage batteries) warns that the 3%/5% sizing "may not be appropriate for all battery applications" and points to IEEE 1375 ([NFPA CMP-13 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf)).

## Fire pumps, sensitive electronics and energy codes impose the real limits

Two NEC provisions set enforceable numbers:

- **Article 647 (sensitive electronic equipment).** Section 647.4(D) limits branch-circuit voltage drop to **1.5%** and combined feeder plus branch drop to **2.5%** for fixed equipment ([EEPower](https://eepower.com/technical-articles/national-electrical-code-basics-computing-voltage-drop-in-branch-circuits-and-feeders-part-1/)). For cord-connected equipment, 647.4(D)(2) tightens this to 1% on branch circuits supplying receptacles and 2% combined ([solar365 Article 647 text](https://solar365.com/node/13175)).
- **Article 695 (fire pumps).** Section 695.7 limits the drop at the controller line terminals to **15% below rated voltage while the motor starts** (locked-rotor current). It limits the drop at the motor terminals to **5% while the motor runs at 115% of full-load current** ([EC&M fire pumps](https://ecmweb.com/national-electrical-code/code-basics/article/21278473/nec-requirements-for-fire-pumps)). In the 2026 draft, 695.6(B)(2) still states that fire pump motor conductors "shall comply with the voltage drop requirements in 695.7" ([NFPA CMP-13 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf)).

The 2026 edition also restructured articles so that ".2" sections hold listing requirements and ".3" sections hold reconditioned equipment. Under that change, CMP-13 increased the numbering of 695.2 through 695.7 by one, and CMP-12 renumbered 647.3 as 647.4 ([NFPA CMP-13 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf); [NFPA CMP-12 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P12_FD_PrelimFR.pdf)). By that logic, the 2026 fire pump voltage drop section is probably **695.8** and the sensitive-electronics section **647.5(D)**. The limits themselves are unchanged, but the final numbers are unverified.

Elsewhere, an undersized conductor can still violate the code indirectly. Holt's 12 AWG example, with a **5.3% drop leaving 113.6 V**, "does not violate the NEC unless the load is rated above 113.6 V." In that case, the equipment's listing instructions become enforceable under **110.3(B)** ([Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)).

The broadest enforceable voltage drop rule for commercial work sits in the energy code, not the NEC. **ASHRAE 90.1 §8.4.1** is a mandatory provision that every compliance path must meet:

- **90.1-2010 and 90.1-2013 as published:** **2% for feeders and 3% for branch circuits** at design load.
- **Addendum c to 90.1-2013:** replaced the split with "a maximum of 5% voltage drop total" for feeders and branch circuits combined, citing reduced first costs ([Florida Building Commission DS2015-125](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)).
- **90.1-2019:** still reads "Feeder conductors and branch circuits combined to be sized for a maximum of 5% voltage drop total" ([Oregon BCD 90.1-2019 training](https://www.oregon.gov/bcd/codes-stand/Documents/90.1-2019-Lighting-training.pdf)).

State versions can diverge. Florida's energy code carried the 2%/3% split in C405.7.3, and Florida staff held that this limit controls over the NEC's "more permissive" note ([FBC DS2015-125](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)). Two points remain unconfirmed: whether the current IECC model commercial text has its own voltage drop section, and what 90.1-2022/2025 say.

## Three calculation methods trade simplicity for accuracy

**The K-factor method** is the exam workhorse:

- Single-phase: **VD = 2·K·I·L ÷ CM**
- Three-phase: **VD = 1.732·K·I·L ÷ CM**

Here K = **12.9 for copper** and **21.2 for aluminum**, I is the load current, L is the one-way length in feet, and CM is the conductor area in circular mils from Table 8. K is the dc resistance of a 1,000-circular-mil conductor 1,000 ft long at 75°C, derived from Table 8 ([Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php); [IAEI](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)). The same equation rearranges to solve for whichever value the question asks for:

- Minimum size: CM = 2·K·I·L ÷ VD
- Maximum length: L = CM·VD ÷ (2·K·I)
- Maximum current: I = CM·VD ÷ (2·K·L)

Three conditions apply:

- **I is the actual load at 100%, not the 125% continuous-load or motor sizing value.**
- **L is one-way.** The 2 in the formula already accounts for the return conductor.
- The method is a dc approximation that Holt considers adequate up to about **1/0 AWG**. Beyond that, skin effect and reactance matter ([Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)).

Holt's examples show the method in use. A 240 V, 44 A load on 6 AWG Cu (26,240 CM) at 160 ft drops 2 × 12.9 × 44 × 160 ÷ 26,240 = **6.9 V (2.9%)**. A 208 V three-phase, 100 A load on 1 AWG Al (83,690 CM) at 80 ft drops **3.5 V (1.7%)** ([Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)).

**The Table 8 resistance method** gives the same physics in different form:

- Single-phase: VD = 2 × I × R × L ÷ 1000
- Three-phase: VD = 1.732 × I × R × L ÷ 1000

R is the Table 8 ohms per 1,000 ft at 75°C. Use the uncoated-copper column unless the strands are tinned. "Coated" refers to a metal coating on the strands, not the insulation ([IAEI](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/); [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)). The Table 8 note corrects R for other conductor temperatures: R₂ = R₁[1 + α(T₂ − 75)], with α = 0.00323 for copper and 0.00330 for aluminum. One Holt sample prints 0.00333 for aluminum ([Mike Holt Forum](https://forums.mikeholt.com/threads/table-8-note-2.2586)). The reference temperature matters: ExpertCE's 12 AWG, 15 A, 100 ft example goes from **3.97% at 20°C resistance to 4.83% at the higher Table 8 reference value** ([ExpertCE](https://expertce.com/learn-articles/conductor-resistance-nec-chapter-9-table-8/)). If you use total resistance with Ohm's law (VD = I × R_total), the length must be the **round-trip** wire length. Holt's two 12 AWG conductors at 100 ft make 200 ft of wire, which gives 0.4 Ω and **6.4 V** ([Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)). Table 8 is also the right table for dc systems such as PV and batteries, because dc has no reactance and no skin effect.

**The Table 9 effective-Z method** is the accurate ac method. Table 9 lists ohms-to-neutral per 1,000 ft for PVC, aluminum and steel raceway. Its columns are reactance X_L, ac resistance for uncoated copper and for aluminum, and an "effective Z at 0.85 PF." The table's own note gives the formula: **effective Z = R·cosθ + X·sinθ**. The 0.85 PF column is valid only at that power factor; for any other PF, recompute Z from the R and X columns ([PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf); [Mike Holt Forum](https://forums.mikeholt.com/threads/voltage-drop-calcs-for-power-factor-other-than-nec-85-standard.106611/latest)). Line-to-neutral drop is I × Z × L/1000. Multiply by 2 for single-phase line-to-line, or by 1.732 for three-phase line-to-line. The 1.732 converts line-to-neutral drop to line-to-line drop; it does not represent a "return conductor."

Reactance is small in small sizes, roughly equals resistance around **250 kcmil**, and dominates above that. As a result, steel conduit and low power factor can make the dc methods non-conservative for large feeders ([PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)). IAEI shows the effect in one case: a 440 V single-phase, 180 A, 310 ft aluminum run needed **600 kcmil in steel conduit but only 500 kcmil in nonmagnetic conduit** to stay within 3% ([IAEI](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)). On small conductors the methods converge. A 50 hp, 480 V, 65 A motor on 4 AWG Cu at 200 ft computes to **6.96 V by K and 6.75 V by Table 9 in steel**, about 1.4–1.5% either way ([PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)).

The table below shows the sizing examples I recalculated. Values marked † use Table 8 circular-mil figures that should be checked against the printed code.

| Problem | Setup | Calculation | Answer |
|---|---|---|---|
| Minimum size, 1φ | 240 V, 50 A, 200 ft, Cu, 3% (7.2 V) | 2×12.9×50×200 ÷ 7.2 = 35,833 CM | 4 AWG (41,740 CM) |
| Minimum size, 3φ | 480 V, 150 A, 250 ft, Cu, 3% (14.4 V) | 1.732×12.9×150×250 ÷ 14.4 = 58,184 CM | 2 AWG (66,360 CM†) |
| Max length | 10 AWG Cu†, 120 V, 16 A, 3% (3.6 V) | 10,380×3.6 ÷ (2×12.9×16) | 90.5 ft one-way |
| Max current | 12 AWG Cu (6,530 CM), 120 V, 100 ft, 3% | 6,530×3.6 ÷ (2×12.9×100) | 9.1 A |
| EV charger | 48 A EVSE, 240 V, 150 ft, 3% | 2×12.9×48×150 ÷ 7.2 = 25,800 CM | 6 AWG (26,240), barely |
| Fire pump start | 25 hp, 208 V, LRC 404 A, 150 ft, 15% (31.2 V) | 1.732×12.9×404×150 ÷ 31.2 = 43,397 CM | 3 AWG, matching EC&M ([EC&M](https://www.ecmweb.com/content/article/20891935/code-calculations)) |

A few special cases follow from basic circuit theory:

- **Balanced 120/240 V multiwire circuit:** calculate it as a 240 V two-wire circuit. That halves the percent drop compared with the same load on 120 V ([PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)).
- **Parallel sets:** use the current per set, not the total current.
- **12 V landscape lighting:** the same wire and length gives **ten times** the percent drop of a 120 V circuit ([IAEI](https://iaeimagazine.org/2004/november2004/low-voltage-lighting-systems-operating-at-30-volts-or-less/)).

Exam prep sources list the same recurring traps ([Open Exam Prep](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup)):

- doubling a distance the formula already doubles
- using 2 instead of 1.732 for three-phase
- dividing by 277 V instead of 480 V
- using the copper K for aluminum
- reporting volts as a percent
- treating a voltage drop answer as proof that the conductor meets ampacity
- treating the informational notes as mandatory

## Ampacity comes first and has two independent checks

Voltage drop sizing only begins after you have the minimum size that satisfies ampacity. IAEI's 2026-based method frames ampacity as "two chains ending in two answers, and the lower of them governs" ([IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)).

**Chain 1, the termination check.** The conductor must carry **125% of the continuous load plus 100% of the noncontinuous load**, read from the 110.14(C) terminal-temperature column with **no** correction factors applied. Rule references:

- Branch circuits: 210.19(A)(1)
- Feeders: 215.2(A)(1) in 2023; 215.4(A)(1) in the 2026 draft
- Services: 230.42(A)

Which column to use depends on 110.14(C)(1):

- **60°C** for circuits of 100 A or less, or equipment marked for 14–1 AWG
- **75°C** above 100 A
- the equipment's own marking takes priority over both

([IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/))

**Chain 2, conditions of use.** Start from the insulation-rated column, which is usually 90°C for THHN/THWN-2/XHHW-2. Multiply by the ambient correction factor from Table 310.15(B)(1)(1). On rooftops, add the 33°C (60°F) adder from 310.15(B)(2) where the raceway is less than 3/4 in. above the roof. Then multiply by the adjustment factor from 310.15(C)(1) for more than three current-carrying conductors. The result must be at least the actual load, without the 125% factor ([IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/); [EC&M](https://www.ecmweb.com/national-electrical-code/code-basics/article/20904664/conductor-sizing-part-2-of-2)). When counting current-carrying conductors:

- Grounding and bonding conductors do not count (310.15(F)).
- Spares count, and each conductor of a parallel set counts.
- Raceways 24 in. long or shorter need no adjustment.
- Neutral counting follows 310.15(E). The 2026 edition reorganized 310.15(E), but field practice is unchanged.

As IAEI puts it, "a 90°C conductor landed on a 75°C terminal is not a 75°C conductor for all purposes."

The step that usually forces an upsize comes next: the overcurrent device must still protect the derated ampacity under **240.4**. Rule 240.4(B) allows rounding up to the next standard device size only for devices of 800 A or less. Rule 240.4(D) caps 14/12/10 AWG copper at 15/20/30 A.

IAEI's field case shows how this catches people. A 100 A feeder used **3 AWG Cu THHN** with six current-carrying conductors at 40°C. The termination check passes at 100 A. Conditions of use give 115 × 0.91 × 0.80 = **83.72 A**, which permits at most a 90 A device, so the 100 A breaker fails ([IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)).

Other special rules modify the baseline:

- **310.12 (83% rule):** dwelling services and main feeders carrying the whole dwelling load may be sized at 83% of the rating. The 2026 edition limits this to conductors rated **75°C or higher** ([Daily Reporter](https://dailyreporter.com/2026/06/22/nec-83-percent-rule-single-family-dwelling-conductors/)).
- **100%-rated assemblies:** listed assemblies may drop the 125% factor ([NFPA CMP-2 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf)).
- **Motors:** motor conductors are sized at 125% of the Table 430.250/430.248 full-load current under 430.22.

The ampacity tables have kept the same numbers since **2020**, not 2023. Before 2020, Table 310.16 was 310.15(B)(16). In 2026 the tables gained 16 AWG copper and 14 AWG copper-clad aluminum rows for the new 10 A branch circuits, and the minimum-size section moved from 310.3 to **310.5** ([IAEI](https://iaeimagazine.org/standards/the-reorganization-of-nec-article-310/); [EC&M Chapter 3 2026](https://www.ecmweb.com/national-electrical-code/code-basics/article/55406560/key-revisions-to-chapter-3-of-the-2026-nec)). Article 220 load calculations became **Article 120** ([IAEI 2026 changes](https://iaeimagazine.org/standards/nec-2026-significant-code-changes/)).

## Upsizing for voltage drop also means a larger EGC, raceway and lugs

Once the conductors are made larger than the minimum ampacity requires, the wire-type EGC must grow by the same circular-mil ratio. The rule reads: "Where ungrounded conductors are increased in size from the minimum size that has sufficient ampacity… wire-type equipment grounding conductors, where installed, shall be increased in size proportionately" ([ElectricalLicenseRenewal, 250.122(B) text](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=51)). The rule is **250.122(B) through 2023**. EC&M's 2023 quiz confirms that it applies when feeders are increased for voltage drop ([EC&M Code Quiz](https://www.ecmweb.com/national-electrical-code/quizzes/article/55272612/code-quiz-sizing-requirements-in-the-nec)).

CMP-5 rewrote 250.122 for **2026**. Secondary sources place the proportional rule at **250.122(D)**, applying to increases "for reasons other than" the 310.15(B)/(C) correction and adjustment factors. They also put the motor rule at (F) and the parallel rules at (H). New (H)(2) says a parallel EGC "is not required to be larger than the largest ungrounded conductor in that raceway" ([NEC Mastery](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/); [FastTrax](https://fasttraxsystem.com/codechanges250122/)). Other sources still cite (F) for the parallel rule, so treat the 2026 lettering as unconfirmed. Watch the letter collision: in 2023, (D) was the motor rule; in 2026 it appears to be the voltage drop rule.

Two practical consequences follow:

- **Upsizing only for ambient temperature or bundling does not trigger the increase.**
- **The ratio is measured from the minimum size before derating.**

EC&M's classic example shows the scale. A 50 A circuit normally needs 8 AWG with a 10 AWG EGC. Upsizing to **2 AWG** for voltage drop gives a ratio of 66,360 ÷ 16,510 = **4.02**. The EGC becomes 10,380 × 4.02 ≈ 41,720 cmil, which means **4 AWG**. A standard 2 AWG cable carries only a 6 AWG EGC, which does not comply. The author admits the rule "typically isn't currently being adhered to" ([EC&M](https://www.ecmweb.com/nec/equipment-grounding-conductors-and-voltage-drop)). Another EC&M writer argues the increase is "not universally required" ([EC&M Practically Speaking](https://ecmweb.com/national-electrical-code/article/21237262/practically-speaking-sizing-up-the-equipment-grounding-conductor)). An unofficial forum report quotes a CMP-5 member as saying the rule applies to any upsizing, not only for voltage drop ([Mike Holt Forum](https://forums.mikeholt.com/threads/2023-nec-250-122-b-edge-cases.2573095)). The text favors applying the rule.

Larger wire then has to fit two things. First, the raceway: under Chapter 9, Table 1 allows 40% fill for more than two conductors, Table 4 gives raceway areas, and Table 5 gives conductor areas. Second, the terminals: 110.14(A) means a terminal rated for 10 AWG cannot accept 8 AWG ([ECmag](https://www.ecmag.com/section/codes-standards/general-installation-requirements-part-vi)). Lug ranges are published by the manufacturer ([Schneider lug data](https://productinfo.se.com/nadigest/5c51d645347bdf0001f1f280/Master/17703_MAIN%20(bookmap)_0000060130.xml/$/Terminal-Lug-Data-For-Heavy-Duty-Switches)). If the upsized conductor won't land, the usual remedies are a listed lug kit, a listed reducing splice near the equipment, or larger equipment.

The full sequence below is a commercial feeder example worked by the researcher. The step order follows IAEI and EC&M. The factors 0.91 and 0.80 are IAEI's. **The Table 310.16, Table 8, Table 250.122 and Chapter 9 Table 4/5 values come from working knowledge and must be verified against the code book.**

Given: 208Y/120 V three-phase feeder; 120 A continuous plus 40 A noncontinuous; copper THHN/THWN-2 in EMT; 40°C ambient; 4 current-carrying conductors (the neutral counts because the load is nonlinear); 75°C terminals; 400 ft one-way; 3% target.

| Step | Rule | Work | Result |
|---|---|---|---|
| OCPD | 215.3 / 240.6(A) | 1.25×120 + 40 = 190 A | 200 A |
| Termination check | 215.2(A)(1) [2023] / 215.4(A)(1) [2026], 110.14(C) 75°C | 2/0 = 175 A (fails), 3/0 = 200 A (passes) | 3/0 Cu |
| Conditions of use | 310.15(B), (C)(1) | 3/0: 225 × 0.91 × 0.80 = 163.8 A ≥ 160 A | passes the load check |
| OCPD protection | 240.4(B) | 163.8 A rounds up only to 175 A, below the 200 A device | 3/0 fails |
| Ampacity upsize | same | 4/0: 260 × 0.91 × 0.80 = 189.3 A, rounds up to 200 A | 4/0 Cu |
| Voltage drop | Table 8: 4/0 = 0.0608 Ω/kft | 1.732 × 160 × 0.0608 × 0.4 = 6.74 V | 3.24%, exceeds 3% |
| Upsize for VD | Table 8: 250 kcmil = 0.0515 Ω/kft | 5.71 V | **2.74%, use 250 kcmil** |
| EGC | Table 250.122 (200 A gives 6 AWG); 250.122(B) [2023] / (D) [2026] | 26,240 × (250,000 ÷ 167,800) = 39,094 cmil | **4 AWG Cu** |
| Conduit | Ch. 9 Tables 1, 4, 5 | 4 × 0.3970 + 0.0824 = 1.67 in² | 2-1/2 in. EMT |
| Lugs | 110.14(A), 110.3(B) | Confirm the 200 A device accepts 250 kcmil | Verify, or use a reducing splice |

Three things about this example are worth noting. First, the EGC baseline is **3/0, not 4/0**. The 3/0 to 4/0 step was forced by derating, and the proportional rule excludes increases caused by derating. Measuring from 4/0 still gives 4 AWG here. Second, the drop was computed with dc resistance at 250 kcmil, which is above the size where Holt's K-method shortcut holds. A Table 9 effective-Z check in steel EMT is the more accurate final verification. Third, the voltage drop target did more work than any mandatory rule. It added one conductor size, enlarged the EGC by two sizes, and raised a lug-compatibility question, all to satisfy a recommendation the inspector cannot cite unless an energy code or local amendment applies.

## Conclusion

On voltage drop, the NEC deliberately stays out of the way. Across four editions, NFPA has moved the 3%/5% note around, reworded the text around it, and in 2026 added a warning that it may not suit battery systems, yet it has never promoted the figures to requirements. The enforceable limits therefore come from ASHRAE 90.1's 5% combined limit, from state energy codes, from listing instructions, and from the narrow mandates in 647 and 695. In practice, the cost of meeting a voltage drop target falls mostly on the parts that are rules: the proportional EGC increase, raceway fill, and terminations. That is where field compliance is weakest, as EC&M concedes. A designer who upsizes for voltage drop and keeps the factory EGC in standard cable is more likely to be in violation than one who ignores voltage drop entirely.

For exam candidates and electricians working across editions, the main risk is renumbering, not new physics. The calculation methods and the order of operations are stable, but 215.2 becomes 215.4, Article 220 becomes Article 120, and 250.122's letters shift in 2026. Several of these final 2026 numbers are verified only in NFPA draft text or secondary sources, so check them against the adopted edition's printed book before citing them on a permit set or an exam answer sheet.
