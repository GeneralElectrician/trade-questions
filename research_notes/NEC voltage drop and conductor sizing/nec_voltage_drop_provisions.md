# NEC (NFPA 70) Voltage Drop Provisions, 2017 to 2026, and Energy-Code Requirements

Scope note: The primary evidence here is NFPA's own 2023-cycle and 2026-cycle committee reports (First Draft "PrelimFR" and Second Draft "SR" PDFs at docinfofiles.nfpa.org), which I downloaded and searched directly. Those are working drafts. I could not get the published 2026 NEC text (NFPA free-access and UpCodes need a login), so final 2026 numbering that depends on Correlating Committee renumbering is marked UNVERIFIED. Most 2017 and 2020 numbering comes from secondary sources and is flagged as such.

## Q1: Where are the 3% branch / 5% total voltage drop recommendations in each edition, and are they enforceable?

### Takeaway
In every edition from 2017 to 2026 the 3%/5% figures appear only in Informational Notes, so the NEC itself never makes them enforceable. Their location changed twice:
- **2017/2020:** 210.19(A)(1) Informational Note No. 4 (branch) and a 215.2(A)(1) Informational Note No. 2 (feeder).
- **2023:** an unnumbered Informational Note under the 210.19 parent text, plus 215.2(A)(2) Informational Note No. 2.
- **2026:** the 210.19 note is unchanged. Feeder sizing moved from 215.2 to 215.4 and kept its voltage drop note, with a new Informational Note No. 3 pointing to the 210.19 note.

### Cited Findings
- **2017/2020 numbering (secondary source).** Mike Holt sample material: "Informational Note 4 in 210.19(A)(1) recommends that the voltage drop of a circuit not exceed 3 percent. This isn't a requirement; it's just a recommendation." The material also calls Informational Notes advisory, not enforceable. The sample does not state its edition. — [Mike Holt sample PDF](https://www.mikeholt.com/instructor2/img/product/pdf/1284398024sample.pdf)
  - A forum post cites the pair as "210.19(A) Informational Note 4 and 215.2(A) Informational Note 2." — [Mike Holt Forum summary via search](https://forums.mikeholt.com/threads/voltage-drop.2586664/)
- **2023 change, from NFPA Second Revision SR-8042-NFPA 70-2021 (CMP-2) on 210.19, excluding subsections.** The revised parent text reads: "Branch-circuit conductors for circuits not exceeding 1000 volts ac or 1500 volts dc shall be sized in accordance with 210.19(A) through (D)." It is followed by a single unnumbered note:
  > "Informational Note: Conductors for branch circuits as defined in Article 100, sized to prevent a voltage drop exceeding 3 percent at the farthest outlet of power, heating, and lighting loads, or combinations of such loads, and where the maximum total voltage drop on both feeders and branch circuits to the farthest outlet does not exceed 5 percent, provide reasonable efficiency of operation. See Informational Note No. 2 of 215.2(A)(2) for information on voltage drop on feeder conductors."

  The committee statement was about the voltage-limit wording and the addition of 1500 V dc to match new Article 235. — [NFPA 70 A2022 CMP-2 Second Draft SR Statements](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2022_NEC_P02_SD_SRStatements.pdf)
- **2023 scope.** 210.19 covers branch circuits up to 1000 V ac / 1500 V dc. Requirements above that moved to new Article 235. — [NECA Top 20 2023 NEC Changes (Mark Earley)](https://www.necaconvention.org/wp-content/uploads/2023/10/NECA-2023_Top-20-2023-NEC-Changes-that-Impact-Electrical-Contractors_Mark-Earley.pdf)
- **2026 branch note, from First Revision FR-7573-NFPA 70-2024 (CMP-2, January 2024).** The 210.19 parent text drops "for circuits not exceeding 1000 volts ac or 1500 volts dc" because the article title and scope now cover it. The same unnumbered Informational Note is kept word for word, including "See 215.2(A)(2), Informational Note No. 2, for information on voltage drop on feeder conductors." — [NFPA 70 A2025 CMP-2 First Draft PrelimFR](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf)
  - The CMP-2 Second Draft refers throughout to "215.4," "215.4(A)," "215.4(A)(1) Exception No. 3" and "215.4(B)" for feeder sizing, which confirms the 215.2 to 215.4 move took effect. — [NFPA 70 A2025 CMP-2 Second Draft PrelimSR](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_SD_PrelimSR.pdf)
- **2026 feeder note, from FR-8995-NFPA 70-2024 (CMP-10).** The heading reads "215.2 215.4 Minimum Rating and Size. [Move 215.2 to 215.4]," renumbered under NEC Style Manual 2.2.1. The structure and notes in the draft are:
  - **215.4(A)(1)** "Continuous and Noncontinuous Loads," which keeps the 125% rule and Exceptions 1–3.
  - **215.4(A)(2)** "Ampacity Adjustment or Correction Factors."
  - Informational Note No. 1, which points to Annex D.
  - Informational Note No. 2: "Conductors for feeders, as defined in Article 100, sized to prevent a voltage drop exceeding 3 percent at the farthest outlet of power, heating, and lighting loads, or combinations of such loads, and where the maximum total voltage drop on both feeders and branch circuits to the farthest outlet does not exceed 5 percent, will provide reasonable efficiency of operation."
  - A new Informational Note No. 3: "See 210.19, Informational Note for voltage drop for branch circuits."

  Source: [NFPA 70 A2025 CMP-10 First Draft PrelimFR](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P10_FD_PrelimFR.pdf)
- **Feeder note wording.** The feeder note says "3 percent at the farthest outlet." It does not say "3 percent for the feeder." That is why some readers take it to mean 3% feeder plus 2% branch, or treat both figures as a 5% total. — [same CMP-10 FD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P10_FD_PrelimFR.pdf)
- **Local amendment example.** Douglas County, Colorado has an amendment document showing a locally modified 215.2(A) Informational Note No. 2 that sizes feeders "to prevent a voltage drop exceeding 3 percent at the furthest termination." This shows AHJs handle the topic by local amendment. — [Douglas County CO amendments to 2023 NEC](https://www.douglas.co.us/documents/building-codes-amendments-to-the-2023-national-electric-code-nec.pdf) (search snippet only; I did not read the full document)
- **Why the notes are not enforceable.** NEC 90.5(C) says explanatory material, such as Informational Notes, is for information only and is "not enforceable as requirements of this Code." Mike Holt states this directly: "Informational Notes are only advisory statements [90.5(C)]." — [EC&M Code Q&A (Holt)](https://www.ecmweb.com/national-electrical-code/qa/article/20901783/code-qa-sizing-branch-circuit-conductors); [Mike Holt sample](https://www.mikeholt.com/instructor2/img/product/pdf/1284398024sample.pdf)
- **Inspector view.** One forum poster said the 210.19 note "suggests" a maximum of 5% combined but "is not a code requirement." — [Building Code Forum thread](https://www.thebuildingcodeforum.com/forum/threads/the-nec-now-requires-compliance-with-maximum-voltage-drop.38102/post-303332) (search snippet; the page returned 403)

### Inferences
Edition-by-edition location:

| Edition | Branch-circuit note | Feeder note | Status |
|---|---|---|---|
| 2017 | 210.19(A)(1) IN No. 4 | 215.2(A)(1) IN No. 2 | Advisory |
| 2020 | 210.19(A)(1) IN No. 4 | 215.2(A)(1) IN No. 2 | Advisory |
| 2023 | 210.19 IN (unnumbered, parent text) | 215.2(A)(2) IN No. 2 | Advisory |
| 2026 | 210.19 IN (unnumbered, parent text) | 215.4(A)(2) IN No. 2 (likely); new IN No. 3 cross-references 210.19 | Advisory |

- In 2023 the branch note left the (A)(1) subsection and became a single unnumbered note on the 210.19 parent text. The other former 210.19(A)(1) notes were either dropped or stayed in (A).
- The 3%/5% wording itself has stayed essentially the same in every edition. Only its location changed.
- No edition from 2017 to 2026 makes the general 3%/5% values mandatory. Statements that "the NEC now requires voltage drop compliance" are not supported by any NFPA text I found.
- The feeder note's position in 2017 and 2020 is commonly cited as 215.2(A)(1) IN No. 2. Some sources write it as 215.2(A)(1)(b). The 2023 draft's reference to "215.2(A)(2)" suggests the 2023 edition split (A) into (1) continuous/noncontinuous and (2) adjustment/correction, with the notes placed after (A)(2).

### Gaps
- I could not see the 2017 or 2020 published text, so the 2017/2020 numbering (210.19(A)(1) IN No. 4; 215.2(A)(1) IN No. 2, or (A)(1)(b)) rests on secondary sources. UNVERIFIED against the book.
- 2026 final: I did not confirm whether the 210.19 note's cross-reference was updated from "215.2(A)(2)" to "215.4(A)(2)," or whether 215.4's internal (A)(1)/(A)(2) structure survived the Second Draft. Likely, but UNVERIFIED.
- 90.5(C) is confirmed for 2017–2023 through secondary sources. I did not confirm whether the 2026 Article 90 kept the 90.5(C) number.

## Q2: Which NEC sections make voltage drop mandatory, including anything new in 2026?

### Takeaway
Only two NEC provisions set enforceable voltage drop limits:
- **Article 647**, sensitive electronic equipment: 647.4(D), with tighter limits for cord-connected equipment.
- **Article 695**, fire pumps: 695.7, with 695.6(B)(2) requiring fire pump motor conductors to comply with it.

In the 2026 cycle, both articles were renumbered by the global "xxx.2 listing / xxx.3 reconditioned" restructuring, so the 2026 section numbers probably moved up by one. No new general mandatory voltage drop rule was found for 2026. The one new 2026 voltage drop item I found, in Article 480, is an advisory Informational Note.

### Cited Findings
- **647.4(D), sensitive electronic equipment.** Voltage drop on branch circuits is limited to 1.5% and combined feeder plus branch to 2.5%. These are mandatory requirements, not informational. — [codebookcity Article 647](https://codebookcity.com/codearticles/nec/necarticle647.htm); [EEPower NEC basics](https://eepower.com/technical-articles/national-electrical-code-basics-computing-voltage-drop-in-branch-circuits-and-feeders-part-1/)
  - For cord-connected equipment, 647.4(D)(2) is stricter: branch circuits supplying receptacles are limited to 1% and combined feeder plus branch to 2.0%. The stated aim is to stay within 1.5% where portable cords connect equipment. The 1.5%/2.5% limits apply to fixed equipment under (D)(1). — [solar365 Article 647 text](https://solar365.com/node/13175) (edition not stated)
  - Some secondary sources give only 1.5%/2.5% and miss the (D)(2) distinction. — [open-exam-prep](https://open-exam-prep.com/study-guides/mn-electrician/ch02-theory-calculations/voltage-drop-calculations)
- **2026 Article 647 renumbering.** FR-8585-NFPA 70-2024 renumbers 647.3 "General" as 647.4, "Renumbered Article to meet the requirements of 2.2.1 of the 2023 NEC Style Manual… Section xxx.3 is for reconditioned equipment." — [NFPA 70 A2025 CMP-12 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P12_FD_PrelimFR.pdf)
- **695.7, fire pumps (2017–2023).**
  - 695.7(A), starting: the voltage at the fire pump controller line terminals must not drop more than 15% below the controller's rated voltage when the motor starts (locked-rotor current).
  - 695.7(B), running: the voltage at the motor terminals must not drop more than 5% below the motor's rated voltage when the motor runs at 115% of its full-load current rating.
  - Sources: [Global Power blog](https://www.globalpwr.com/blog/nec-695-7-fire-pumps-voltage-drop-emergency-generators/); [EC&M NEC Requirements for Fire Pumps](https://ecmweb.com/national-electrical-code/code-basics/article/21278473/nec-requirements-for-fire-pumps)
  - The 15% starting exception for emergency standby generators (695.7(A) Exception) is from memory. UNVERIFIED.
- **695.6(B)(2) cross-reference, 2026 First Draft (FR-7636-NFPA 70-2024).** The text reads: "Conductors supplying only fire pump motors shall have a minimum ampacity in accordance with Article 430 Part II and shall comply with the voltage drop requirements in 695.7." The committee kept 125% sizing (rejecting 100%) and changed "motor" to "motors" because a site can have more than one fire pump. — [NFPA 70 A2025 CMP-13 First Draft](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf)
- **2026 Article 695 renumbering (FR-7589-NFPA 70-2024).** Listed equipment moves from 695.10 to 695.2, now titled "Listing Requirements." Reconditioned equipment moves to 695.3. The committee "increased the numbering for each section (695.2 to 695.7) by 1." — [same CMP-13 FD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf)
- **2026 new advisory note, 480.4(B) storage batteries (FR-7818-NFPA 70-2024).** New Informational Note No. 2: "Conductors sized to prevent a voltage drop exceeding 3 percent of maximum anticipated load, and where the maximum total voltage drop to the furthest point of connection does not exceed 5 percent, may not be appropriate for all battery applications. IEEE 1375-2003… provides guidance for overcurrent protection and associated cable sizing." This is advisory, not mandatory. — [CMP-13 FD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P13_FD_PrelimFR.pdf)
- **Secondary sources agree on the mandatory set.** Third-party summaries also say the NEC's general figures are recommendations and that 695.7 and 647.4 are the hard limits. — [voltagedropcalculator.net NEC 2026](https://voltagedropcalculator.net/blog/nec-2026-major-changes/); [Keentel NEC 2026 guide](https://keentelengineering.com/nec-2026-code-changes-field-guide)
  - One vendor page says 2026 "consolidates voltage drop requirements into dedicated sections." I found no NFPA draft text supporting this, so treat it as unreliable.
- **Searches of 2026-cycle drafts.**
  - I searched the CMP-4 First Draft (Article 690 PV and others), the CMP-11 First Draft (Article 430 motors), the CMP-12 Second Draft and the CMP-13 Second Draft for "voltage drop." CMP-11 had no hits.
  - The CMP-10 Second Draft (Article 230 services, 215 feeders) had no voltage-drop revisions. Its First Draft hits were only the 215.4 notes.
  - Caveat: these searches cover revisions only, not unchanged text.
  - Sources: [CMP-4 FD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P04_FD_PrelimFR.pdf); [CMP-11 FD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P11_FD_PrelimFR.pdf); [CMP-10 SD](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P10_SD_PrelimSR.pdf)

### Inferences
- **2026 fire pump numbering.** If the FR-7589 renumbering survived, the fire pump voltage drop section is 695.8 in 2026, and the conductor cross-reference in 695.7(B)(2) would point to 695.8. The 15%/5% values are unchanged. Final number UNVERIFIED.
- **2026 Article 647 numbering.** By the same logic, the 647 voltage drop section probably becomes 647.5(D) in 2026. UNVERIFIED.
- **Articles 690, 625, 430 and 230.** I found no evidence that any of these sets a numeric voltage drop limit in 2017–2026.
  - Voltage drop affects design under 430 (motor starting) and under 690 (inverter operating windows), but these are not code limits.
- **Where voltage drop becomes enforceable instead.**
  - The 2026 Article 480 note shows NFPA keeps treating 3%/5% as non-mandatory guidance and is even warning that it may be inappropriate for battery circuits.
  - Voltage drop can still become enforceable through manufacturer instructions, under 110.3(B), when equipment listings specify minimum terminal voltage. This is an inference, not a cited finding.

### Gaps
- I did not see the final published 2026 text for 695.x or 647.x numbering.
- I found no text on whether Article 625 (EVSE), Article 690 or Article 705 contain any voltage drop Informational Notes in 2023/2026. The search returned none, but that is not confirmed absence.
- The exact 2017/2020/2023 wording of 647.4(D)(1) and (D)(2) was not confirmed against NFPA text. The solar365 copy has no edition stated.
- The 695.7(A) exception text was not verified.

## Q3: How does voltage drop interact with Chapter 9 Tables 8 and 9?

### Takeaway
The NEC supplies conductor property data for voltage drop calculations but no mandatory calculation method:
- **Chapter 9 Table 8:** dc resistance, for VD = 2·K·I·L/CM or I·R calculations.
- **Chapter 9 Table 9:** ac resistance, reactance and "effective Z" at 75°C in conduit.

### Cited Findings
- Trade education sources (IAEI, Mike Holt, EC&M) teach two methods: VD = 2·K·I·D/CM, where K is about 12.9 for copper and 21.2 for aluminum, derived from Table 8, and VD = I·R using Table 8 or Table 9 ohms per 1000 ft. — [IAEI Voltage Drop Formulas](https://iaeimagazine.org/electrical-fundamentals/voltage-drop-formulas/); [IAEI Voltage Drop Calculations (2019)](https://iaeimagazine.org/magazine/2019/2019september/voltage-drop-calculations); [Mike Holt Voltage Drop Calculations](https://www.mikeholt.com/technical-voltage-drop-calculations-part-one.php); [EC&M Calculating Voltage Drop](https://www.ecmweb.com/content/article/20890701/calculating-voltage-drop-in-power-distribution-systems)
- Exam and training guides pair "voltage drop calculations" with "Chapter 9 conductor properties" (Tables 8 and 9). — [open-exam-prep](https://open-exam-prep.com/study-guides/mn-electrician/ch02-theory-calculations/voltage-drop-calculations)

### Inferences
- Table 9's notes (from memory, UNVERIFIED in this session) say:
  - Values are for 600 V, 3-phase, 60 Hz, 75°C conductors, 3 single conductors in conduit.
  - Effective Z = R·cosθ + X_L·sinθ, so effective Z at 0.85 PF is tabulated.
  - At other power factors, users should compute it themselves.
- Neither table makes voltage drop mandatory. They are data tables. The calculation becomes binding only through 647/695, or through energy codes and specifications that reference a limit.

### Gaps
- I did not fetch the Chapter 9 Table 8/9 notes text, and did not check whether 2023/2026 revised those tables or notes.

## Q4: Which energy codes make voltage drop mandatory, and how do inspectors and AHJs enforce it?

### Takeaway
ASHRAE 90.1 §8.4.1 is a mandatory provision, which every compliance path must meet. Its limits changed over time:
- **90.1-2010 and 90.1-2013 as published:** 2% for feeders and 3% for branch circuits at design load.
- **Addendum c to 90.1-2013, carried into 2016, 2019 and later:** a combined maximum of 5% for feeders plus branch circuits.

The IECC's own commercial chapter has historically carried a 2%/3% voltage drop rule in some state versions (for example Florida C405.7.3). Whether the current IECC model text (2021/2024) contains a voltage drop section was not confirmed.

### Cited Findings
- **ASHRAE 90.1-2010 §8.4.1.** 8.4.1.1 sets feeders at a 2% maximum at design load. 8.4.1.2 sets branch circuits at a 3% maximum at design load. — [Florida Building Commission DS2015-125 staff analysis](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)
- **Florida Building Code, Energy Conservation, 5th Ed. (2014), C405.7.3.**
  - C405.7.3.1: "Feeder and customer owned service conductors shall be sized for a maximum voltage drop of 2 percent at design load."
  - C405.7.3.2: "Branch circuit conductors shall be sized for a maximum voltage drop of 3 percent at design load."

  The section was adopted from ASHRAE 90.1-2010 §8.4.1. — [FBC DS2015-125](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)
- **Addendum c to 90.1-2013.** It revised 8.4.1 to: "The conductors for feeders and branch circuits combined shall be sized for a maximum of 5% voltage drop total." The stated reason was "reduced first costs in certain projects while remaining neutral on energy costs." Before the addendum, the 90.1-2013 User's Manual said a 5% total "may not be used to demonstrate compliance" in place of the separate allowances. — [FBC DS2015-125](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)
- **ASHRAE 90.1-2019 §8.4.1.** The text reads: "Feeder conductors and branch circuits combined to be sized for a maximum of 5% voltage drop total." — [Oregon BCD 90.1-2019 training](https://www.oregon.gov/bcd/codes-stand/Documents/90.1-2019-Lighting-training.pdf)
  - A forum quote of 90.1-2016 8.4.1 gives the same combined-5% text. — [Mike Holt Forum](https://forums.mikeholt.com/threads/voltage-drop-for-new-feeder-in-an-existing-building.142167/)
  - An Energy Code Ace reference on 90.1-2013 Section 8.4 says the 3% branch limit exempts emergency power circuits, and that losses are cumulative (2% + 3% = 5%). — [Energy Code Ace 8.4](https://energycodeace.com/site/custom/public/reference-ace-2013/Documents/84voltagedrop.htm) (via search snippet)
- **Enforcement precedent in Florida.** Staff finding DCA09-DEC-269 (2007 FBC with the 2005 NEC) held that the FBC's 2% feeder limit controls over the NEC's more permissive fine-print note. In DS2015-125, staff answered "No" to relaxing the limit because C405.7.3.1 still required 2% on feeders. — [FBC DS2015-125](http://www.floridabuilding.org/fbc/commission/FBC_1215/DEC_Statements/Staff_Analysis_DS2015_125.htm)
- **Other ways the 3% figure becomes binding.** Many jurisdictions, energy codes, utility programs and project specifications turn the 3% figure into a hard requirement. — [orbitaljump blog via search](https://www.orbitaljump.com/electrical-calculations/blog/voltage-drop-acceptable-limit-nec-210) (low-authority source)
- **Conflicting claim.** One blog says 90.1-2025 §8.4.1 reverts to a 2%/3% split. This could not be verified and conflicts with the 2016/2019 text above. — search result, unreliable.

### Inferences
- **The "2% feeders, 3% branch, 5% total" figures in the research brief** match 90.1-2010 and pre-addendum 90.1-2013, plus state codes derived from them such as Florida. Since 90.1-2013 Addendum c, and in 2016 and 2019, the mandatory 90.1 rule is a single 5% combined limit.
  - Because the IECC commercial provisions allow 90.1 as an alternative compliance path (C401.2), projects using 90.1 must meet 8.4.1.
  - This makes the energy code, not the NEC, the main source of enforceable general voltage drop limits in commercial buildings.
- **Enforcement by AHJs.** It is typically handled at plan review through energy compliance documentation, such as COMcheck mandatory-requirements checklists, or by local amendment to the NEC, as in the Douglas County example. Field inspectors under the NEC alone cannot cite the 210.19/215.x Informational Notes.

### Gaps
- I did not confirm whether IECC 2018/2021/2024 model text (C405) contains a voltage drop section. The Florida C405.7.3 may be a Florida-specific carry-over.
- I did not confirm the text of 90.1-2022 or 90.1-2025 §8.4.1.
- I found no IAEI, Electrical Contractor or NFPA article quantifying how often AHJs enforce voltage drop.

## Q5: Brief Canadian/UK comparison

### Takeaway
Unlike the NEC, the Canadian (CEC) and UK (BS 7671) codes impose mandatory voltage drop limits. These are recalled from memory, not researched here.

### Cited Findings
- No sources were fetched in this session.

### Inferences
- **CEC Rule 8-102** (from memory, UNVERIFIED): a 3% branch / 5% total mandatory limit, with the drop calculated on the circuit's calculated demand or 80% of the overcurrent device rating.
- **BS 7671 Appendix 4** (from memory, UNVERIFIED): 3% lighting / 5% other uses for public-supply installations, deemed to satisfy Regulation 525.

### Gaps
- Both items need source verification before use.
