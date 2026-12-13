# Voltage Drop Calculation Methods and Conductor Sizing for Voltage Drop (US NEC)

Notation used throughout (plain text):
- VD = volts dropped in the circuit conductors
- K = specific resistance constant (ohm-circular mils per foot)
- I = load current in amperes
- L (or D) = ONE-WAY length from source to load, in feet
- CM = conductor area in circular mils (NEC Chapter 9, Table 8)
- R = resistance in ohms per 1,000 ft (Table 8 DC, or Table 9 AC)
- PF = power factor = cos(theta); theta = power factor angle
- 1.732 = square root of 3

Note on sourcing: every worked example below was recalculated in this session (Python). Some Table 8 numbers used in the examples (marked [T8-verify]) are standard Chapter 9 Table 8 values that I recall but did not fetch from a primary NEC source during this session. The report writer should check them against the printed code before publishing. The CM values for 6, 4, 1, 8 and 12 AWG were confirmed in fetched sources.

---

## 1. K-factor (circular mil) method

### Takeaway
VD = 2·K·I·L/CM (single-phase) and VD = 1.732·K·I·L/CM (three-phase), with K = 12.9 for copper and 21.2 for aluminum. K is the DC resistance of a 1,000-circular-mil conductor 1,000 ft long at 75°C, taken from Table 8. The method is a DC (resistance-only) approximation that works well up to about 1/0. Rearranged, the same equation solves for minimum CM, maximum length or maximum current, which is the most common exam use.

### Cited Findings
- **Definition of K.** K is the DC resistance of a 1,000-CM conductor 1,000 ft long at an operating temperature of 75°C: 12.9 ohms for copper, 21.2 ohms for aluminum. — [Mike Holt, Voltage Drop Calculations](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php); [EC&M Code Calculations (search summary)](https://www.ecmweb.com/content/article/20891042/code-calculations)
- **Where K comes from.** K = (resistance per foot from Table 8) × (circular mils). Copper: 0.0129 ohm/1,000 ft for a 1,000,000 CM conductor gives 0.0000129 ohm/ft × 1,000,000 CM = 12.9. Aluminum: 0.0212 ohm/1,000 ft gives K = 21.2. For any copper conductor in Table 8 the product comes out at or very near 12.9, and for any aluminum conductor at or near 21.2. — [IAEI Magazine, Voltage Drop Calculations (2019)](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)
- **12.9 is a rounded value.** Exact K values worked out from individual Table 8 rows vary a little (roughly 12.6–12.9 for uncoated copper). 12.9 Cu and 21.2 Al are the "common and most accepted" values. — [Mike Holt Forum, Voltage Drop thread (search summary)](https://forums.mikeholt.com/threads/voltage-drop.4389/latest)
- **Temperature basis.** Values are based on 75°C, the usual termination rating. 90°C conductors are normally used at their 75°C ampacity per 110.14(C). The formula is also "generally acceptable" for 60°C installations. — [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)
- **At other temperatures, K scales with resistance.** One engineering course gives "2K" averages of 25.75 (Cu) and 42.36 (Al) at 75°C (K = 12.875 and 21.18), against 21.79 (Cu) and 34.69 (Al) at 25°C (K = 10.9 and 17.3). Resistance, and so K, is about 18% lower at 25°C than at 75°C. — [EE Power, NEC Basics: Computing Voltage Drop, Part 2](https://eepower.com/technical-articles/national-electrical-code-basics-computing-voltage-drop-in-branch-circuits-and-feeders-part-2/)
- **Formulas and rearrangements (IAEI):**
  - VD = 2 × K × I × L / CM (single-phase; replace 2 with 1.732 for three-phase)
  - CM = 2 × K × I × L / VD
  - Maximum length L = (CM × VD) / (2 × K × I)
  - Maximum current I = (CM × VD) / (2 × K × L)
  - Percent VD = VD / circuit voltage × 100
  — [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/). Three-phase minimum CM = 1.732 × K × I × D / VD. — [Open Exam Prep, Journeyman 3.5](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup)
- **What I and D mean.** I is the load at 100%, not 125% for motors or continuous loads. D is the distance from the power supply to the load, not the total conductor length. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **Accuracy limit.** "The K constant is suitable for alternating current circuits, where the conductors do not exceed No. 1/0." For 2/0 and larger, Holt multiplies by a Q factor (Table 9 AC resistance ÷ Table 8 DC resistance) to account for skin effect: VD = 2 × K × Q × I × D / CM. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **Holt worked example (single-phase):** 240 V, No. 6 Cu (26,240 CM), 44 A, 160 ft. VD = 2 × 12.9 × 44 × 160 / 26,240 = 6.9 V (2.9%), leaving 233.1 V at the load. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **Holt worked example (three-phase):** 208 V, 36 kVA (100 A), 80 ft, No. 1 Al (83,690 CM). VD = 1.732 × 21.2 × 100 × 80 / 83,690 = 3.5 V (1.7%), leaving 204.5 V. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **PDH example (three-phase):** 50 hp at 480 V, 65 A (Table 430.250), 4 AWG Cu (41,740 CM), 200 ft. VD = 1.732 × 65 × 12.9 × 200 / 41,740 = 6.96 V (1.5%). — [PDHonline E426, Snyder, 2026 ed.](https://pdhonline.com/courses/e426/e426content.pdf)

### Inferences
Arithmetic verified in this session:
- **Ex. 1-A (VD, single-phase, check of Holt):** 2 × 12.9 × 44 × 160 = 181,632. 181,632 / 26,240 = **6.92 V**. 6.92 / 240 = **2.88%**.
- **Ex. 1-B (VD, three-phase Al, check of Holt):** 1.732 × 21.2 × 100 × 80 = 293,747. 293,747 / 83,690 = **3.51 V**. 3.51 / 208 = **1.69%**.
- **Ex. 1-C (minimum CM, single-phase).** 240 V, 50 A, 200 ft one-way, copper, 3% target.
  - Allowable VD = 0.03 × 240 = 7.2 V.
  - CM = 2 × 12.9 × 50 × 200 / 7.2 = 258,000 / 7.2 = **35,833 CM**.
  - 6 AWG (26,240) is too small. Choose **4 AWG (41,740 CM)**.
- **Ex. 1-D (minimum CM, three-phase).** 480 V, 150 A, 250 ft, copper, 3%.
  - Allowable VD = 14.4 V.
  - CM = 1.732 × 12.9 × 150 × 250 / 14.4 = **58,184 CM**.
  - 3 AWG (52,620 [T8-verify]) is too small. Choose **2 AWG (66,360 [T8-verify])**. Ampacity must then also be checked separately.
- **Ex. 1-E (maximum length).** 10 AWG Cu (10,380 CM [T8-verify]), 120 V, 16 A, 3% (3.6 V).
  - L = 10,380 × 3.6 / (2 × 12.9 × 16) = 37,368 / 412.8 = **90.5 ft one-way**.
- **Ex. 1-F (maximum current).** 12 AWG Cu (6,530 CM), 120 V, 100 ft, 3% (3.6 V).
  - I = 6,530 × 3.6 / (2 × 12.9 × 100) = 23,508 / 2,580 = **9.1 A**.
- **K check from Table 8 rows** [T8-verify]:
  - 12 AWG stranded: 1.98 × 6,530 / 1,000 = 12.93
  - 6 AWG: 0.491 × 26,240 / 1,000 = 12.88
  - 1/0: 0.122 × 105,600 / 1,000 = 12.88
  - This supports the "about 12.9" statement.
- **Correcting K for temperature.** Apply the Table 8 temperature formula (Section 2) to K. Example: K at 90°C for Cu = 12.9 × (1 + 0.00323 × 15) ≈ 13.5. This is my inference; no source gave a temperature-corrected K.

### Gaps
- No primary NFPA text was fetched, so the exact Table 8 values (and therefore the exact K) for 2023/2026 could not be confirmed from the code book itself.
- Mike Holt's "Q factor" (skin effect) appears in older Holt material. Current exam-prep sources mostly just say "use Table 9 for large conductors." I found no source on which approach current exams expect.

---

## 2. Resistance method using Chapter 9, Table 8 (DC resistance)

### Takeaway
VD = 2 × I × R × L / 1000 (single-phase) or 1.732 × I × R × L / 1000 (three-phase). R is the Table 8 ohms per 1,000 ft at 75°C, and L is the one-way length. Use the uncoated-copper column unless the strands are metal-coated (tinned). Adjust R for temperatures other than 75°C with the Table 8 note: R2 = R1[1 + α(T2 − 75)], where α = 0.00323 for Cu and 0.00330 for Al.

### Cited Findings
- **Formula.** VD = 2 × R × L × I / 1000. Example: 12 AWG Cu, 100 ft, 15 A, 120 V gives 4.76 V (3.97%) at 1.588 ohm/kft (20°C), and 5.79 V (4.83%) at about 1.93 ohm/kft (the higher Table 8 reference temperature). This shows why the reference temperature matters. — [ExpertCE, Conductor Resistance NEC Ch. 9 Table 8](https://expertce.com/learn-articles/conductor-resistance-nec-chapter-9-table-8/)
- **Total-resistance form.** Total R = (ohms per 1,000 ft) × (2 × one-way ft / 1,000), then VD = I × R. Example: 0.50 ohm/kft, 200 ft one-way, 20 A gives R = 0.20 ohm, VD = 4 V. — [Open Exam Prep](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup)
- **Ohm's-law method (Holt).** Two No. 12, 16 A, 100 ft (200 ft of wire), R = 2 ohm/1,000 ft (Table 9 value) gives R = 0.4 ohm, VD = 6.4 V (5.3%), leaving 113.6 V. Holt notes this "exceeds the 3% recommendation but does not violate the NEC unless the load is rated above 113.6 V." — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **Coated vs. uncoated.** "Coated" refers to a metal coating on the conductor strands (tin, silver or nickel, used to reduce oxidation or improve high-frequency properties), not to the insulation or the installation. The conductor's cut sheet says whether it is coated. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf); [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/). Use the uncoated-copper column unless the conductor is tin-coated. — [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)
- **Temperature correction (Table 8 note).** R2 = R1[1 + α(T2 − 75)], where R1 is the Table 8 value at 75°C, T2 is the new temperature in °C, α(Cu) = 0.00323 and α(Al) = 0.00330. — [Mike Holt Forum, Table 8 Note 2](https://forums.mikeholt.com/threads/table-8-note-2.2586); [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf) (Cu value).
  - **Conflict:** a Mike Holt training sample gives α(Al) = 0.00333. — [Mike Holt sample PDF](https://www.mikeholt.com/instructor2/img/product/pdf/1220452413sample.pdf). Most sources say 0.00330.
  - **Note number:** most sources call it Note 2; one forum post calls it Note 3, so numbering may differ by edition.
- **What the correction is for.** It covers conductor operating or termination temperatures other than 75°C (for example 60°C or 90°C), not ambient air. 75°C is 167°F. At 60°C, R2 = R1 × 0.95155, about 5% lower than at 75°C. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Scope limit.** The Table 8 temperature formula cannot be applied to Table 9 effective Z values. — [Mike Holt Forum, temperature adjustment for effective Z](https://forums.mikeholt.com/threads/temperature-adjustment-for-effective-z.344/)
- **Exam wording.** Use the CM, area and resistance values from Table 8. — [EE Power Part 2](https://eepower.com/technical-articles/national-electrical-code-basics-computing-voltage-drop-in-branch-circuits-and-feeders-part-2/)

### Inferences
Arithmetic verified in this session:
- **Ex. 2-A.** 120 V, 16 A, 100 ft one-way, 12 AWG uncoated stranded Cu, R = 1.98 ohm/kft [T8-verify; 12 AWG solid is about 1.93].
  - VD = 2 × 16 × 1.98 × 100 / 1000 = **6.34 V = 5.28%**.
- **Ex. 2-B (temperature correction).** Same conductor.
  - At 90°C: R2 = 1.98 × (1 + 0.00323 × 15) = 1.98 × 1.04845 = **2.076 ohm/kft**.
  - At 60°C: R2 = 1.98 × 0.95155 = **1.884 ohm/kft**.
- **Table 8 vs. Table 9.** For 12 AWG, the Table 8 DC value (about 1.98) and the Table 9 AC R (2.0) are nearly the same. Skin effect and reactance only matter for large conductors.
- Table 8 is also the correct table for DC circuits (PV, batteries), since DC has no reactance or skin effect.

### Gaps
- I could not confirm from the NFPA text whether Table 8 values or note numbering changed in the 2023 or 2026 NEC. Sources I found mention no changes, but I found no definitive statement either way. The 2026 change lists searched (Minnesota DLI adoption summaries, EC&M Top 25) did not mention Chapter 9 Tables 8 or 9.
- I could not resolve which aluminum α (0.00330 vs. 0.00333) the current edition prints.

---

## 3. AC impedance method using Chapter 9, Table 9

### Takeaway
Table 9 gives AC values as ohms-to-neutral per 1,000 ft (and per km) for PVC, aluminum and steel raceway: XL (reactance), AC resistance (Cu uncoated and Al), and an "Effective Z at 0.85 PF" column. Effective Z = R·cos(theta) + X·sin(theta).
- Line-to-neutral VD = I × Zeff × L/1000.
- Multiply by 2 for single-phase line-to-line, or by 1.732 for three-phase line-to-line.
- Reactance becomes significant around 1/0 and larger. It roughly equals resistance at about 250 kcmil and dominates above that.

### Cited Findings
- **Note 2 formula.** Effective Z = R cos(theta) + X sin(theta), in ohms-to-neutral per 1,000 ft, where theta is the load power-factor angle. The 0.85 PF column comes from applying this formula to the table's own XL and AC R columns. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Table layout.** Values are ohms-to-neutral per km (top number) and per 1,000 ft (bottom number). Columns are XL for all wires, AC resistance for uncoated copper, AC resistance for aluminum, and effective Z at 0.85 PF. Each is given for PVC, aluminum and steel raceway. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **0.85 PF only.** The effective Z values are valid only at 0.85 PF. For any other PF, recalculate from the R and XL columns. — [Mike Holt Forum, VD calcs for PF other than 0.85](https://forums.mikeholt.com/threads/voltage-drop-calcs-for-power-factor-other-than-nec-85-standard.106611/latest). An unverified forum shortcut that scales the 0.85 value by 0.85/new PF is not supported by Note 2 and should not be used.
- **How R and X behave with size.** XL is much lower than R in small sizes, about equal at 250 kcmil, and larger than R above that. As PF rises, effective Z goes up for small conductors but down for large ones. Designers often use the 0.85 column because it is the worst case for larger conductors and close enough for many motor loads. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Conduit type.** Steel raceway gives higher reactance and AC resistance than PVC or aluminum. In an IAEI example (440 V single-phase, 180 A, 310 ft, aluminum RHW, 3% = 13.2 V), steel conduit needed 600 kcmil (12.3 V), while nonmagnetic conduit allowed 500 kcmil (11.9 V; 400 kcmil gave 13.8 V). — [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)
- **Approximate impedance formulas.**
  - Estimated VD (line-to-neutral) = I(R cos theta + X sin theta)
  - Single-phase = 2 × (IR cos theta + IX sin theta)
  - Three-phase = 1.732 × (IR cos theta + IX sin theta)
  - The "exact" IEEE formula adds a small error term from the IX cos theta − IR sin theta component, which grows with large conductors and high PF.
  — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Why 1.732 for three-phase.** In a balanced three-phase load there is no neutral current, so there is no return-path drop. The 1.732 converts the line-to-neutral drop to a line-to-line drop; it is not a "return conductor" factor. Example: a 0.5 V line-to-neutral drop is a 0.866 V line-to-line drop. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Worked example (single-phase, Table 9).** 12 A, 120 V, 12 AWG Cu in PVC, 100 ft, Zeff = 1.7 ohm/kft. VD = 2 × 12 × 1.7 × 0.1 = 4.08 V (3.4%). — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Worked example (three-phase, Table 9).** 50 hp, 480 V, 65 A, 4 AWG Cu in steel, 200 ft, Zeff = 0.3 ohm/kft. VD = 1.732 × 65 × 0.3 × 0.2 = 6.75 V (1.4%), compared with 6.96 V by the K method. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Table 9 age and accuracy.** Some users find that recomputing effective Z from the formula doesn't exactly match the printed values. One commenter notes Table 9 predates IEEE's revised voltage-drop formula. — [Mike Holt Forum, Ch. 9 tables & effective Z](https://xenforo.mikeholt.com/threads/voltage-drop-chapter-9-tables-effective-z.128069/)
- **The NEC has no voltage-drop formula.** The NEC itself contains no voltage-drop formulas (the NEC Handbook does). Its only formula here is Table 9's effective Z. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)

### Inferences
- sin(theta) at PF 0.85: theta = arccos(0.85) = 31.79°, so sin(theta) = **0.5268**. Effective Z at 0.85 = 0.85·R + 0.5268·X. I verified this; the course derives the same column from it.
- Arithmetic checks: 2 × 12 × 1.7 × 0.1 = 4.08 V; 1.732 × 65 × 0.3 × 0.2 = 6.755 V; K method 1.732 × 12.9 × 65 × 200 / 41,740 = 6.959 V. Both confirmed.
- **When to use Table 9:**
  - The exam or problem names a raceway type or power factor.
  - Conductors are about 1/0 and larger (Holt's K limit).
  - Feeders to large motor or inductive loads.
  - Otherwise K or Table 8 is accepted for exam work.
- Lower PF on small conductors lowers effective Z (resistance dominates). So using unity-PF DC resistance is conservative for small wire, but can be non-conservative for large wire in steel conduit at low PF.

### Gaps
- No primary-source Table 9 values were retrieved for large conductors (for example 250 or 500 kcmil per conduit type), so no large-conductor Table 9 example could be checked against code values. The report writer should take these from the code book.

---

## 4. Percent voltage drop, the 3%/5% targets, and sizing to meet them

### Takeaway
Percent VD = VD / source voltage × 100. The NEC recommends no more than 3% on a branch circuit or feeder and no more than 5% total (feeder plus branch) in informational notes: 210.19(A) and 215.2(A) in the 2023 NEC. These notes are not enforceable, except where a section makes voltage drop mandatory (647.4(D), 695.7) or where listing instructions under 110.3(B) set a minimum voltage. To size: allowed VD = % × system voltage, then CM = (2 or 1.732) × K × I × L / VD, then round up to the next Table 8 size.

### Cited Findings
- The 3% branch and 5% combined figures are informational notes in 210.19(A) and 215.2(A), not requirements. Article 647 is cited as a place where voltage-drop limits are mandatory, and 110.3(B) can make a manufacturer's voltage limit mandatory. — [search summary of Building Code Forum / IAEI sources](https://www.thebuildingcodeforum.com/forum/goto/post?id=303145); [IAEI Voltage Drop Formulas](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-formulas/)
- **NEC sections with voltage-drop references** (per IAEI 2019): 210.19(A) Informational Note 4; 215.2(A)(1) Informational Notes 2 and 3; 310.15(A)(1) Informational Note 1; 455.6(A) Informational Note; 647.4(D) and 695.7 (where a calculation is required); 110.3(B); 90.5(C) (informational notes are not mandatory). Permitted or required drop across these sections ranges from about 1.5% to 15%. — [IAEI Magazine](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/)
- **Percent depends on the voltage base.** A 6 V drop is 5% on 120 V but 2.5% on 240 V. A common trap is dividing by 277 V instead of 480 V for a 480 V load. — [Open Exam Prep](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup)
- **Which voltage goes with which multiplier.**
  - Use line-to-line voltage with the 1.732 formula.
  - For a line-to-neutral load, use 2 (hot plus neutral) or compute each conductor separately (multiplier 1) and handle the neutral on its own.
  — [Mike Holt Forum (search summary)](https://forums.mikeholt.com/threads/voltage-drop-calc.120724/)
  - Multiplier 1 for line-to-neutral drop, 2 for line-to-line single-phase loads. — [Industrial Monitor Direct (search summary)](https://industrialmonitordirect.com/blogs/knowledgebase/nec-table-9119-line-to-neutral-impedance-calculations-for-voltage-drop)
- **Wye systems.** The 1.732 relationship between line-to-line and line-to-neutral voltage holds for both 480Y/277 V and 208Y/120 V. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **120/240 V split-phase.** Single-phase two-wire formulas also apply to balanced single-phase three-wire (120/240 V) systems, because a balanced load has no neutral current. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **Why it matters.** A 480 V system motor is rated 460 V, so the design allows some drop. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **One-way vs. round-trip.** In the 2·K·I·L/CM formula, L is one-way (the 2 already accounts for the return path). In the Ohm's-law (I × R_total) method, you must use the round-trip wire length (for example, 100 ft away = 200 ft of wire). — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php); [IAEI](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/) (IAEI's example uses 620 ft round trip for a 310 ft run)

### Inferences
Verified worked comparisons:

| System | Base V | 3% VD | 5% VD | Multiplier |
|---|---|---|---|---|
| 120 V, 2-wire | 120 | 3.6 V | 6.0 V | 2 |
| 240 V, 1-phase | 240 | 7.2 V | 12.0 V | 2 |
| 208 V, 3-phase | 208 | 6.24 V | 10.4 V | 1.732 |
| 120 V L-N on 208Y/120 | 120 | 3.6 V | 6.0 V | 2 for a single 2-wire circuit |
| 480 V, 3-phase | 480 | 14.4 V | 24.0 V | 1.732 |
| 277 V L-N on 480Y/277 | 277 | 8.31 V | 13.85 V | 2 for a single 2-wire circuit |

- **Sizing procedure.**
  1. Find the load current at 100%.
  2. Find allowed VD = % × voltage, using the voltage that matches the multiplier.
  3. Compute CM = mult × K × I × L / VD.
  4. Choose the next larger Table 8 size.
  5. Check ampacity separately (Table 310.16, 125% for continuous loads, terminal rating). The larger of the two governs.
  - Worked examples: 1-C and 1-D in Section 1.
- **5% total split.** A common design split is 2% feeder plus 3% branch. This is my inference from the 3%/5% language; it is not an NEC requirement.

### Gaps
- **2026 NEC:** I could not confirm whether the 210.19/215.2 voltage-drop informational notes were renumbered or reworded in the 2026 edition. The 2026 change summaries found (Minnesota DLI adoption review, EC&M Top 25) did not mention them. Verify against the 2026 text.
- I found no reliable source for the exact 2026 informational-note numbers.

---

## 5. Special cases

### Takeaway
- **Parallel sets:** divide current by the number of sets, or add up the CM.
- **Balanced MWBC / 120/240:** calculate as a 240 V two-wire circuit (no neutral current).
- **DC (PV):** Table 8 with the multiplier 2.
- **Low-voltage landscape lighting:** the same wire gives 10 times the percent drop of a 120 V circuit.
- **Motor starting:** use locked-rotor current. The 15% limit is mandatory only for fire pumps (695.7).
- **EV chargers:** continuous load (125%) for ampacity, but voltage drop uses actual amps. Long runs often need upsizing.

### Cited Findings
- **Balanced 3-wire.** For balanced single-phase three-wire (120/240 V) loads, the two-wire formula applies on the 240 V base with no neutral drop. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf). In balanced three-phase there is no neutral current whether or not a neutral is present, but the load must be balanced for the 1.732 equation to be accurate. — [PDHonline E426](https://pdhonline.com/courses/e426/e426content.pdf)
- **DC circuits.** No source found addressed PV specifically. Table 8 is the DC-resistance table. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-calculations/); [ExpertCE](https://expertce.com/learn-articles/conductor-resistance-nec-chapter-9-table-8/). See Gaps.
- **Low-voltage lighting.**
  - Article 411 covers low-voltage lighting. With the same wire size and length, the voltage drop in a 12 V system is 10 times that of a 120 V system (as a percentage). — [IAEI, Low-voltage lighting systems ≤30 V](https://iaeimagazine.org/2004/november2004/low-voltage-lighting-systems-operating-at-30-volts-or-less/) (search summary)
  - Transformer taps of 12/13/14/15 V let you "pay back" drop on long runs. — [SiteOne, Managing voltage drop](https://www.siteone.com/en/articles/lighting-ca/managing-voltage-drop-in-large-installations) (search summary)
  - A vendor calculator example (12 AWG, 50 ft, 50 W at 12 V gives about 6.9% drop) and a "less than 2%" target are vendor guidance only. — [Bock Lighting calculator](https://bocklighting.com/tools/voltage-drop-calculator)
- **Motor starting.**
  - Starting current is typically about 6 × FLC and stays high until about 75% speed. — [EC&M Code Calculations](https://www.ecmweb.com/content/article/20891935/code-calculations) (search summary)
  - **Fire pumps (695.7):** controller terminal voltage must not drop more than 15% below controller rated voltage while the motor starts (locked-rotor current). The fire-pump sizing example uses CM = 1.732 × K × I × D / VD with LRC: 25 hp, 208 V, LRC 404 A, 150 ft, giving No. 3 Cu. — [EC&M Code Calculations](https://www.ecmweb.com/content/article/20891935/code-calculations) (search summary)
  - Outside fire pumps, starting-dip criteria vary: 20–30% is common for generator sizing, and a dip over 15% is "generally considered high." — [Kohler, Sizing Generators for Motor Starting](https://resources.kohler.com/power/kohler/industrial/pdf/Sizing_Generators_for_Motor_Starting_WP.pdf); [PetroWiki Electrical Systems](https://petrowiki.spe.org/PEH:Electrical_Systems) (search summaries)
- **EV chargers.**
  - EV charging loads are continuous (625.42 / 625.14 depending on edition) and sized at 125%. — [EC&M EV Charging Systems](https://www.ecmweb.com/national-electrical-code/code-basics/article/20897937/ev-charging-systems) (search summary)
  - A vendor claims a 240 V, 40 A load on 6 AWG Cu reaches 3% at about 183 ft one-way. — [wiresizecalc vendor guide](https://wiresizecalc.pages.dev/ev-charger-wire-size-guide). I verified this below; it checks out.
- **Load current for voltage drop.** Use the load at 100%, not 125%, for motors and continuous loads. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)

### Inferences
Worked examples, arithmetic verified (K method; the [T8-verify] note applies to the 10 AWG CM):
- **Parallel conductors.** 480 V three-phase, 400 A, 2 sets of 250 kcmil Cu, 300 ft.
  - Per set: VD = 1.732 × 12.9 × 200 × 300 / 250,000 = **5.36 V (1.12%)**.
  - Same answer using total CM (500,000) with 400 A.
  - **Do not** use 400 A on a single 250 kcmil set; that doubles the result.
  - Strictly, 250 kcmil exceeds Holt's 1/0 K limit, so Table 9 would be more accurate here. The K method is shown only to illustrate the parallel rule.
- **Balanced MWBC.** 120/240 V, 20 A per leg, 12 AWG Cu, 150 ft.
  - VD = 2 × 12.9 × 20 × 150 / 6,530 = 11.85 V = **4.94% of 240 V**. Each 120 V load sees about 5.93 V (4.94%).
  - The same 20 A load on a 120 V two-wire circuit gives 11.85 V = **9.88%**. A balanced MWBC halves the percent drop.
  - If the MWBC is unbalanced, the neutral carries the difference current. Calculate each hot plus the neutral separately (multiplier 1 each).
- **DC PV source circuit.** 10 A, 400 V DC, 10 AWG Cu (10,380 CM [T8-verify]), 150 ft.
  - VD = 2 × 12.9 × 10 × 150 / 10,380 = **3.73 V (0.93%)**.
  - DC always uses the 2-wire formula. The 1.732 factor and Table 9 never apply to DC.
- **Low-voltage landscape lighting.** 12 V, 60 W (5 A), 12 AWG, 50 ft.
  - VD = 2 × 12.9 × 5 × 50 / 6,530 = **0.99 V = 8.2%**.
  - The same wire at 120 V gives 0.82%, which shows the "10×" rule.
- **Motor starting (fire pump check).** Allowed 15% × 208 = 31.2 V.
  - CM = 1.732 × 12.9 × 404 × 150 / 31.2 = **43,397 CM**.
  - 4 AWG (41,740) is too small, so **3 AWG (52,620)**. This matches EC&M's "No. 3."
  - My simplification assumes the full 15% is available to the conductors. The real check is at the controller terminals, so upstream drop also counts.
- **EV charger.**
  - Minimum CM: 48 A EVSE (60 A circuit), 240 V, 150 ft, 3% (7.2 V). CM = 2 × 12.9 × 48 × 150 / 7.2 = **25,800**, so **6 AWG (26,240)** barely passes. Note that 6 AWG must also meet 60 A ampacity at its terminal rating.
  - Vendor check: max L for 40 A on 6 AWG at 3% = 26,240 × 7.2 / (2 × 12.9 × 40) = **183.1 ft**. Confirmed.

### Gaps
- I found no primary source on PV-specific voltage-drop guidance (Article 690 has no mandatory voltage-drop limit, as far as I recall, and industry often targets 1–3% DC). This is unverified in this session.
- I found no source on the exact 2026 section number for the EV continuous-load rule (625.42 vs. 625.40/625.41 renumbering).
- For parallel conductors, I found no dedicated source for the divide-current rule; it comes from basic circuit theory.
- For low-voltage lighting, the "10 times" claim comes from a search snippet of a 2004 IAEI article that I did not fetch in full.

---

## 6. Common exam mistakes and how voltage-drop questions appear

### Takeaway
Exam questions ask for:
- volts dropped
- percent drop
- voltage at the load
- minimum CM or AWG size
- maximum distance
- maximum current
- whether the drop is a code violation (usually it is not, since the 3%/5% notes are informational)

Most errors come from distance (one-way vs. round-trip), the multiplier (2 vs. 1.732), the voltage base, the K value (Cu vs. Al), and confusing ampacity with voltage drop.

### Cited Findings
- **Listed traps** — [Open Exam Prep, Journeyman 3.5](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup):
  - doubling the distance when the formula already has the 2
  - using 2 instead of 1.732 for three-phase
  - dividing by the wrong voltage (277 vs. 480)
  - using copper K for aluminum
  - reporting volts as a percent
  - treating voltage drop as proof of ampacity compliance
  - treating informational recommendations as mandatory
- **Question types** — [Open Exam Prep](https://open-exam-prep.com/study-guides/journeyman-electrician/electrical-theory-and-calculation-foundations/voltage-drop-and-practical-calculation-setup):
  - calculate volts or percent dropped
  - identify the correct distance
  - pick the three-phase factor
  - solve for minimum CM
  - decide recommendation vs. requirement
  - Worked: 120 V, 16 A, 75 ft, 12 AWG gives about 4.74 V (3.95%). 480 V, 80 A, 150 ft, 4 AWG gives about 6.42 V (1.34%).
- **Opposite distance error.** In Red Seal (Canadian) prep, the most common voltage-drop error is using one-way distance where round-trip is required (that is, with the I × R_total method). — [309A Common Mistakes](https://allforyou-bit.github.io/common-mistakes-309a-exam.html) (search summary; Canadian exam, CEC context)
- **Other traps:** using feet twice, mixing Cu and Al constants, and confusing percent with volts. — [VoltageLab (search summary)](https://www.voltagelab.com/?p=10492)
- **Load current.** Use 100% load current, not 125%. — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)
- **Code-violation framing.** A 5.3% drop "does not violate the NEC unless the load is rated above" the delivered voltage (via 110.3(B)). — [Mike Holt](https://www.mikeholt.com/technnical-voltage-drop-calculations-part-one.php)

### Inferences
Arithmetic checks of the Open Exam Prep examples:
- 2 × 12.9 × 16 × 75 / 6,530 = 4.74 V. Confirmed.
- 1.732 × 12.9 × 80 × 150 / 41,740 = 6.42 V. Confirmed.

Checklist for exam candidates:
1. Single-phase or three-phase? This sets the multiplier (2 or 1.732). DC always uses 2.
2. Is L one-way? The K formula wants one-way; the I × R_total method wants round-trip.
3. Cu (12.9) or Al (21.2)?
4. Use 100% load current; for parallel sets, use current per set.
5. Percent uses the voltage that matches the multiplier (line-to-line for 1.732).
6. Round the CM UP to the next Table 8 size, then also check ampacity.
7. If the question names conduit type or power factor, or the conductors are 1/0 or larger, expect Table 9 effective Z.
8. "Is this a violation?" is normally no (informational note), except fire pumps (695.7), Article 647, or a listing requirement under 110.3(B).

Master exams are more likely to include three-phase feeders, parallel sets, Table 9 or other power factors, and fire-pump starting drop. Journeyman exams favor single-phase K-method volts, percent and minimum-size questions. This is my inference from prep-site content; I found no source that states it directly.

### Gaps
- I found no authoritative statistics on how often voltage-drop questions appear on specific exams (PSI, Prometric, ICC), or on the journeyman vs. master split.
- ExamCraft and Ray Holder-style materials were not retrieved in this session.
