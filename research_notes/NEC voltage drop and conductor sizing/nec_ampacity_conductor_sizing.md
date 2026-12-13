# NEC (NFPA 70) Step-by-Step Conductor Sizing by Ampacity, Combined with Voltage-Drop Upsizing (2023 and 2026 NEC)

> Scope: US NEC, 2023 and 2026 editions, as of Dec 2026. Section numbers are labeled by edition. I could not get the NFPA code text itself (it is paywalled). Table values used in the worked examples (Table 310.16, Table 310.15(B)(1)(1), Table 250.122, Chapter 9 Tables 4, 5 and 8) come from the researcher's working knowledge of the tables, not from a fetched source. They are flagged where used and must be checked against the code book.

## 1. Overall procedure and the "two checks" (termination vs. conditions of use)

### Takeaway
Size a conductor through two independent chains and use the lower result. (1) Termination check: the required ampacity is 125% of the continuous load plus 100% of the noncontinuous load, read from the 110.14(C) terminal-temperature column with **no** correction factors applied. (2) Conditions-of-use check: start from the conductor's insulation-rated ampacity (often 90°C), multiply by the ambient correction and the bundling adjustment factors, and require the result to be at least the actual load (no 125%). Then confirm the OCPD protects the derated ampacity under 240.4. IAEI's 2026-based article confirms that 110.14(C), 310.15, 210.19 and 215.2 have the same numbering in 2023 and 2026.

### Cited Findings
- IAEI's verification sequence (written to the 2026 NEC):
  1. Find the termination rating at both ends. Use equipment marking first; if unmarked, use 110.14(C)(1): 60°C for circuits of 100 A or less or equipment marked for 14 through 1 AWG, 75°C above that. 110.14(C)(2) caps ampacity at the rating of a separately installed pressure connector.
  2. Read the insulation rating, which sets the starting column under 310.15(A). Wet locations need a wet-rated type under 310.10(C), e.g. THWN-2 or XHHW-2.
  3. Count current-carrying conductors (CCCs) at the fullest section. Neutrals follow 310.15(E). Grounding and bonding conductors are excluded under 310.15(F). Include spares, count each conductor of a parallel set, and exclude conductors that cannot be energized at the same time. No adjustment is needed for a raceway of 600 mm (24 in.) or less.
  4. Set the design ambient at the worst point on the route, adding the rooftop adder under 310.15(B)(2) where it applies.
  5. Corrected and adjusted ampacity = insulation-column value × Table 310.15(B)(1)(1) factor × Table 310.15(C)(1) factor.
  6. Termination-limited ampacity = the same size read from the step 1 column, with no factors.
  7. Take the lower of steps 5 and 6. Then check 210.19(A)/215.2(A) minimum sizing, 240.4(D) small-conductor limits, and cable caps: 334.80 (NM, 60°C) and 340.80 (UF, 60°C). — [IAEI, "The Fourth Conductor"](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- Key quotes from the same article: "It is two chains ending in two answers, and the lower of them governs." "Cite 310.15(A) for where the multiplication starts and 110.14(C) for where it stops." "A 90°C conductor landed on a 75°C terminal is not a 75°C conductor for all purposes." — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- IAEI says section numbering and the correction, adjustment and termination values are identical in the 2023 and 2026 editions, and that the numbering changed in the 2020 edition. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- Mike Holt / EC&M: when correcting or adjusting ampacity, use the conductor's insulation temperature rating as listed in Table 310.16, not the terminal rating. The higher 90°C ampacity gives more room for derating, but the conductor is still sized from the terminal column. — [EC&M, Conductor Sizing Part 2](https://www.ecmweb.com/national-electrical-code/code-basics/article/20904664/conductor-sizing-part-2-of-2); [Mike Holt NEC conductor sizing](https://www.mikeholt.com/technical-nec-conductor-sizing.php)
- EC&M workflow: first pick a conductor that satisfies the continuous-load and termination requirements, then check whether its ampacity after correction and adjustment still equals or exceeds the load. If it does not, go to the next larger size. — [EC&M, Basics of Conductor Sizing Part 1](https://www.ecmweb.com/national-electrical-code/code-basics/article/20900130/the-basics-of-conductor-sizing-part-1)
- Sources disagree on method. A Holt forum post says 110.14(C) itself says nothing about the 125% factor, which comes from 210.19(A)(1). Another EC&M article uses a division method: divide the load by the correction and adjustment factors. — [Mike Holt Forum](https://forums.mikeholt.com/threads/sizing-conductors.97665/post-1560032); [EC&M Code Q&A](https://www.ecmweb.com/national-electrical-code/qa/article/20891848/code-qa)
- IAEI worked case: a 100 A feeder with six CCCs of 3 AWG Cu THHN at 40°C. The contractor used the 75°C value (100 A). The inspector computed 115 × 0.91 × 0.80 = 83.72 A, and under 240.4(B) and Table 240.6(A) the largest permitted OCPD is 90 A, so the 100 A breaker fails. "The termination limit has not moved. It is still 100 amperes. Now 83.72 amperes governs." — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- More IAEI data points:
  - 3 AWG with 3 CCCs at 30°C: 115 A corrected vs. a 100 A termination limit, so the termination governs.
  - 3 AWG at 41–45°C: 115 × 0.87 = 100.05 A, so the termination still governs.
  - 3 AWG at 46–50°C: 94.3 A.
  - 10 AWG with 4–6 CCCs at 31–35°C: 40 × 0.96 × 0.80 = 30.72 A.
  - 1 AWG THW (a 75°C conductor) at 46–50°C: 130 × 0.75 = 97.5 A.
  - Below 30°C (11–15°C, factor 1.12), the termination ceiling still governs.
  
  — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- A Holt-authored Q&A example: the conductor must have an ampacity of at least 56 A (45 A × 125%). — [EC&M Code Q&A](https://www.ecmweb.com/national-electrical-code/qa/article/20891848/code-qa)

### Inferences
- Condensed procedure with section references. The numbering is the same in 2023 and 2026 unless noted.
  1. **Load:** Calculate the load (Article 220 in 2023, which becomes Article 120 in 2026). Separate continuous loads (3 hours or more) from noncontinuous loads.
  2. **OCPD:** Size the OCPD at 125% of continuous plus 100% of noncontinuous, then go to the next standard size. References: 210.20(A), 215.3, 230.90, Table 240.6(A).
  3. **Minimum conductor ampacity at the terminations:** Use 125% of continuous plus 100% of noncontinuous, read from the 110.14(C) column. References: 210.19(A)(1)(a), 215.2(A)(1)(a), 230.42(A)(1).
  4. **Conditions of use:** Start from the insulation column (310.15(A)) and apply the ambient correction (310.15(B), Table 310.15(B)(1)(1) [2023 numbering per IAEI]; rooftop 310.15(B)(2)) and the CCC adjustment (310.15(C)(1)). The result must be at least the load with no 125% factor (210.19(A)(1)(b), 215.2(A)(1)(b)).
  5. **OCPD protection of the final ampacity:** Check 240.4, including the next-size-up allowance in 240.4(B) and the small-conductor limits in 240.4(D).
  6. **Special rules:** 310.12 for dwelling services and feeders, 430.22 for motors, 310.10(G) for parallel conductors.
  7. **Voltage drop:** If voltage drop requires a larger conductor, also check:
     - 250.122(B) in 2023, (D) in 2026: increase the EGC proportionally.
     - Chapter 9 conduit fill.
     - Whether the lugs accept the larger size (110.14, 110.3(B)).
- The 125% factor accounts for the heat and OCPD behavior at the **terminations**, so it belongs in the 75°C-column check. Correction and adjustment account for heat along the **run**, so they are applied to the real load. Mixing the two (125% × load ÷ factors) is conservative but not required. This is inferred from the parallel (a)/(b) structure of 210.19(A)(1) and 215.2(A)(1) as the sources describe them.

### Gaps
- I could not verify the exact 2023 or 2026 sub-lettering of 210.19(A)(1)(a)/(b) and 215.2(A)(1)(a)/(b) from primary text. Forum and NFPA draft documents use 210.19(A)(1) and 215.2(A)(1) Exception No. 1, and IAEI (2026) cites "210.19(A)" and "215.2(A)" generically.
- I did not verify whether the 2026 edition renumbered the ambient table (IAEI says correction and adjustment numbering is unchanged).

## 2. Load determination: 125% of continuous load and OCPD sizing

### Takeaway
Branch circuits (210.19(A)(1)), feeders (215.2(A)(1)) and services (230.42(A)) all require conductor ampacity of at least 100% of noncontinuous plus 125% of continuous load before derating. The OCPD is sized the same way (210.20(A), 215.3). If the whole assembly, including the OCPD, is listed for 100% continuous operation, the exceptions let both drop to 100% of continuous.

### Cited Findings
- The 100%-rated exception, per the 2026-cycle NFPA first-draft text: where the assembly, including its overcurrent devices, is listed for operation at 100% of its rating, the ampacity may be the noncontinuous load plus the continuous load, rather than the noncontinuous load plus 125% of the continuous load "in accordance with 310.14." — [NFPA 70 A2025 P02 First Draft (via search excerpt)](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf); [Mike Holt Forum](https://forums.mikeholt.com/goto/post?id=2937334)
- 215.2(A)(1) Exception No. 1 mirrors the 210.19 exception for feeders. — [Mike Holt Forum](https://forums.mikeholt.com/threads/215-2-a-1-a-125-ampacity-for-continuous-loads-why.2560831/)
- Forum commentary (opinion, not an official interpretation): the 125% factor in 210.19(A)(1) is tied to the 210.20(A) requirement to upsize non-100%-rated OCPDs for continuous loads. "The 125% is only about the OCPD behavior. Which is why there are exceptions when the OCPD is 100% rated." — [Mike Holt Forum](https://forums.mikeholt.com/threads/reason-for-sizing-ocpd-125-for-continuous-load.2585383/post-2971646)
- Illustration (forum): a 100 A load on a 100%-rated breaker can use 3 AWG; with a standard breaker it needs 1 AWG on a 125 A breaker. 100%-rated assemblies are generally not available at small ratings. — [Mike Holt Forum](https://forums.mikeholt.com/goto/post?id=2937334); [IAEI 100 vs 80](https://iaeimagazine.org/magazine/2016/may2016/100-vs-80-choosing-the-right-ocpd-solution)
- 2026 NEC: Article 220 (load calculations) was renumbered as Article 120, "Branch-Circuit, Feeder, and Service Load Calculations." — [IAEI, NEC 2026 Significant Code Changes](https://iaeimagazine.org/standards/nec-2026-significant-code-changes/); [EC&M Top 25 Changes 2026](https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code)
- 2026 load-calculation changes:
  - New 120.7(B): with a power control system (PCS), the control setting may not exceed 80% of the OCPD rating.
  - 120.82(B)(1): in the dwelling optional method, general lighting drops from 3 VA to 2 VA per sq ft.
  - New 120.82(D): use 100% of the EVSE nameplate rating.
  - "Overcurrent protective device" is replaced globally by "OCPD."
  
  — [EC&M Top 25 Changes 2026](https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code)

### Inferences
- OCPD sizing and conductor sizing are separate steps that use the same 125% math. The OCPD is picked first (next standard size up from 1.25 × continuous + noncontinuous), and the conductor then has to satisfy both the termination check and 240.4 protection at that OCPD rating.
- For services, 230.42(A) follows the same 125%/100% structure as 215.2. Its exact sub-lettering in 2023/2026 is not verified here.

### Gaps
- No primary text for 230.42 in either edition, and no confirmation of whether 230.42 changed in 2026.
- The 2026 Article 210 is described as "heavily modified" (EC&M), but I found no source saying 210.19 or 210.20 changed in substance.

## 3. Ampacity tables (310.16/310.17), renumbering history, and the 110.14(C) column choice

### Takeaway
Table 310.16 (raceway, cable or earth; 30°C ambient; up to 3 CCCs) and Table 310.17 (free air) have carried those numbers since the **2020** NEC. Before 2020 they were 310.15(B)(16) and (B)(17). The prompt's "2023 table renumbering" is therefore off by one edition. The terminal column follows 110.14(C)(1): 60°C for circuits of 100 A or less or 14–1 AWG, 75°C above 100 A or for conductors larger than 1 AWG, unless the equipment is marked otherwise. The 2026 change to Table 310.16 is the addition of small-conductor rows (16 AWG Cu, 14 AWG CCA) to go with the new 10 A branch circuits.

### Cited Findings
- IAEI: numbering changed with the 2020 edition and is identical in 2023 and 2026. Article 310's ampacity tables are titled Table 310.16 through Table 310.21. — [IAEI "Fourth Conductor"](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/); [IAEI, Reorganization of NEC Article 310](https://iaeimagazine.org/standards/the-reorganization-of-nec-article-310/)
- One reference site claims the table was "renumbered to Table 310.16" in the 2026 cycle. This conflicts with IAEI and is treated as an error. — [aboutdarwin.com](https://aboutdarwin.com/nec-310-16-table-ampacity-chart/)
- 2026: ampacity values for 16 AWG copper and 14 AWG copper-clad aluminum were added to Table 310.16 so that adjustment and correction factors can be applied properly. — [ElectricalLicenseRenewal (2026 NEC content)](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1911)
- IAEI: the 2026 edition restructures the small-conductor rows of Table 310.16 and includes a fuller 16 AWG Cu row. The 2023 edition listed only a 90°C value for that size. Table 310.16 was updated to include ampacities for the 10 A branch-circuit conductors in the 60°C, 75°C and 90°C columns. — [IAEI "Fourth Conductor"](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/); [IAEI, Evolution of the 10-ampere Branch Circuit](https://iaeimagazine.org/electrical-fundamentals/the-evolution-of-the-10-ampere-branch-circuit/)
- 2026: the former 310.3 is now 310.5, "Conductors, Minimum Size and Material." 16 AWG Cu or 14 AWG CCA is now permitted on the 10 A branch circuits in Part II of Article 210, with an Informational Note pointing to 210.23. Earlier minimums were 14 AWG Cu and 12 AWG CCA. — [EC&M, Key Revisions to Chapter 3 of the 2026 NEC](https://www.ecmweb.com/national-electrical-code/code-basics/article/55406560/key-revisions-to-chapter-3-of-the-2026-nec)
- 110.14(C)(1): 60°C for circuits rated 100 A or less or equipment marked for 14 through 1 AWG; 75°C above that. 110.14(C)(2): separately installed pressure connectors limit ampacity to their listed rating. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- Size the conductor to the lowest temperature rating of any terminal, device or conductor in the circuit. A 90°C lug on equipment rated 60°C or 75°C does not permit use of 90°C ampacity. — [EC&M Code Q&A: Equipment Terminal Ratings](https://www.ecmweb.com/qa/code-qa-equipment-terminal-ratings); [IAEI, wire temperature ratings & terminations](https://iaeimagazine.org/features/where-a-successful-installation-begins-and-ends-understanding-nec-rules-about-wire-temperature-ratings-terminations)

### Inferences
- In practice, almost all circuit breakers and panelboards are listed and marked 60/75°C or 75°C, so the 75°C column usually applies even at 100 A or less, provided the conductor insulation is also rated at least 75°C. This is common practice and should be checked against equipment marking. NM cable is always limited to the 60°C ampacity (334.80) whatever the terminal rating.

### Gaps
- I did not obtain the exact 2026 wording of 110.14(C). IAEI reports no numbering change.

## 4. Ambient correction (310.15(B)), more than 3 CCCs (310.15(C)(1)), rooftops, and use of the 90°C column

### Takeaway
Correction for ambients other than 30°C uses Table 310.15(B)(1)(1). Rooftop raceways or cables less than 3/4 in. above the roof get a 33°C (60°F) adder under 310.15(B)(2). More than three CCCs in a raceway or cable longer than 24 in. use the Table 310.15(C)(1) percentages. Both factors are applied to the insulation-rated column (90°C for THHN/THWN-2/XHHW-2), and the result is capped at the 110.14(C) terminal value. The 2026 edition reorganized 310.15(E) (neutral counting) without changing practice.

### Cited Findings
- 310.15(B)(1)(1) is the 30°C-based correction table used with Tables 310.16 and 310.17. 310.15(B)(1)(2) is the 40°C-based table for 310.18–310.21. 310.15(B)(2) is the rooftop adder of 33°C (60°F) where the clearance is under 19 mm (3/4 in.). — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- Rooftop example: a 30°C outdoor ambient becomes 63°C, and 3 AWG THWN-2 becomes 115 × 0.65 = 74.75 A. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- Adjustment does not apply to raceways of 24 in. or less. Grounding and bonding conductors are not counted (310.15(F)). Each conductor of a parallel set counts. Spares count. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 2026: 310.15(E) is reorganized into lists of current-carrying and non-current-carrying neutrals. A 2-wire circuit (one ungrounded conductor plus a neutral) is now explicitly listed as current-carrying. "Field practice is unchanged." — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 4–6 CCCs = 80% (as used in IAEI's examples: × 0.80). 36–40°C for a 90°C conductor = 0.91. 41–45°C = 0.87. 46–50°C = 0.82. 61–65°C = 0.65. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 250.122(B) increase is not triggered by upsizing for high ambient or for the number of CCCs. — [2021 summary via search (issuu, Dowski)](https://issuu.com/greggdowski/docs/2021_september_re/s/13259438); consistent with [NEC Mastery 2026 250.122 article](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/)

### Inferences
- The other Table 310.15(C)(1) steps (7–9 = 70%, 10–20 = 50%, 21–30 = 45%, 31–40 = 40%, 41+ = 35%) are from working knowledge and are not verified here.
- A neutral counts as a CCC when it carries unbalanced current that is not cancelled, e.g. a 3-wire circuit from a 4-wire wye, or when the major part of the load is nonlinear on a 4-wire wye (310.15(E) in 2023/2026). Section reference per IAEI; the sub-items are from working knowledge.

### Gaps
- I did not verify the full Table 310.15(C)(1) or the complete ambient table from a fetched source.

## 5. Small-conductor rule 240.4(D), next-size-up rule 240.4(B), and dwelling 310.12 (83% rule)

### Takeaway
240.4(D) caps the OCPD at 15/20/30 A for 14/12/10 AWG Cu (plus 18 and 16 AWG limits) regardless of table ampacity, except as permitted by 240.4(E)/(G) (e.g. motors, AC equipment). 240.4(B) allows the next higher standard OCPD when the conductor's final ampacity does not match a standard rating, for 800 A or less and not on multioutlet branch circuits for cord-and-plug loads. 310.12 (formerly 310.15(B)(7) before 2020) lets dwelling service and main feeder conductors be 83% of the service or feeder rating. In 2026 it is limited to conductors rated 75°C or higher.

### Cited Findings
- 240.4(B) with Table 240.6(A): next standard device rating. 240.4(D): small-conductor overcurrent limits for 18 through 10 AWG. In IAEI's example, an 83.72 A conductor allows at most a 90 A OCPD. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 310.12 lets conductors for services or feeders that carry the entire load of an individual dwelling unit be sized at not less than 83% of the OCPD rating. It does not apply to a garage subpanel fed from a main panel that still serves other loads, e.g. a 200 A feeder to a garage subpanel supplied by a 400 A service. — [Daily Reporter (via search excerpt)](https://dailyreporter.com/2026/06/22/nec-83-percent-rule-single-family-dwelling-conductors/); [ElectricalLicenseRenewal 2026 310.12](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1908)
- 2026 change: a sentence was added at the end of 310.12(A) (services) and 310.12(B) (feeders) limiting the rule to conductors rated 75°C or higher, so 60°C conductors cannot use the reduction. — [Daily Reporter (search excerpt)](https://dailyreporter.com/2026/06/22/nec-83-percent-rule-single-family-dwelling-conductors/); [aboutdarwin 310.12 2026](https://www.aboutdarwin.com/nec-table-310-12/)
- Mike Holt's 2026 changes textbook lists 310.12 "Dwelling Services and Feeders," 310.15 "Ampacity Tables," 310.16, 310.5, 240.6 and 250.122 among changed sections. — [Mike Holt 2026 Changes TOC (PDF)](https://www.mikeholt.com/instructor2/img/product/pdf/1758136674.pdf)
- Subsection lettering conflict: one blog cites a 310.12(C) limiting downstream sizing, while the ElectricalLicenseRenewal text lists (D) for grounded conductors. Unresolved. — [Daily Reporter](https://dailyreporter.com/2026/06/22/nec-83-percent-rule-single-family-dwelling-conductors/); [ElectricalLicenseRenewal](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1908)

### Inferences
- History (working knowledge, verify): 310.15(B)(7) became 310.12 plus Table 310.12 in 2020. The 2023 edition deleted Table 310.12 and left only the 83% calculation.
- Worked 83% example (table values from working knowledge): a 200 A dwelling service needs 0.83 × 200 = 166 A. That gives 2/0 Cu (175 A at 75°C) or 4/0 Al (180 A at 75°C). Correction and adjustment still apply, and the 2026 edition requires 75°C or higher insulation and terminations.
- 240.4(B) is what usually forces upsizing after derating. In Example 1 below, 3/0 derated to 163.8 A only permits a 175 A OCPD, not the 200 A the continuous load requires.

### Gaps
- I did not obtain the 2026 primary text for 240.4(B)/(D). The Holt TOC suggests 240.6 changed in 2026, but I don't know how.

## 6. Upsizing for voltage drop: EGC (250.122), conduit fill, terminals, splicing

### Takeaway
Voltage drop is recommended, not mandatory, for general circuits. Informational notes cite about 3% for a feeder or branch circuit and 5% total; certain articles such as 647.4(D) and 695.7 do make it mandatory. When ungrounded conductors are upsized beyond the minimum needed for ampacity, the wire-type EGC must grow by the same circular-mil ratio. That rule is 250.122(B) in 2023 and moves to **250.122(D)** in the reorganized 2026 section (secondary sources, unconfirmed against primary text). Measure the ratio from the size needed **before** correction and adjustment, so upsizing for derating does not trigger it. Larger conductors can push you to a larger raceway (Chapter 9 Table 1: 40% fill for more than 2 conductors; Table 4 raceway areas; Table 5 conductor areas) and may exceed the lug range. That calls for a listed reducing or splicing connector or a larger lug.

### Cited Findings
- 2014-era text of 250.122(B): "Where ungrounded conductors are increased in size from the minimum size that has sufficient ampacity for the intended installation, wire-type equipment grounding conductors, where installed, shall be increased in size proportionately according to the circular mil area of the ungrounded conductors." — [ElectricalLicenseRenewal (2014 NEC text)](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=51)
- EC&M 2023-based quiz: yes, if feeder hot and neutral conductors are increased for voltage drop, the EGC must be "increased in size proportionately to the increase in circular mil area." — [EC&M Code Quiz](https://www.ecmweb.com/national-electrical-code/quizzes/article/55272612/code-quiz-sizing-requirements-in-the-nec)
- EC&M worked example (older-edition table names):
  - A 50 A OCPD normally needs 8 AWG Cu, and the EGC per Table 250.122 is 10 AWG.
  - The phase conductors are upsized to 2 AWG for voltage drop: ratio 66,360 ÷ 16,510 = 4.02.
  - EGC: 10,380 × 4.02 ≈ 41,7xx cmil, so 4 AWG Cu is the minimum.
  - A standard 2 AWG multiconductor cable has a 6 AWG EGC, which does not comply.
  - The author notes the rule "typically isn't currently being adhered to" and the issue was referred to the NFPA Electrical Safety Research Advisory Committee.
  
  — [EC&M, EGCs and Voltage Drop](https://www.ecmweb.com/nec/equipment-grounding-conductors-and-voltage-drop)
- A contrary view, also in EC&M, says the increase is "sometimes true" and "not universally required," and that there are cases with no EGC increase even when phase conductors were upsized. — [EC&M, Practically Speaking: Sizing up the EGC](https://ecmweb.com/national-electrical-code/article/21237262/practically-speaking-sizing-up-the-equipment-grounding-conductor)
- Forum report (unofficial): a CMP-5 member said 250.122(B) applies to any upsizing, not just voltage drop. — [Mike Holt Forum, 2023 NEC 250.122(B) edge cases](https://forums.mikeholt.com/threads/2023-nec-250-122-b-edge-cases.2573095)
- 2026 reorganization of 250.122, per a secondary source:
  - (A): the EGC is not required to be larger than the circuit conductor ("conductor," now singular).
  - (C): sectioned EGCs in multiconductor cables.
  - **(D): proportional upsizing, unchanged in substance, applies when conductors are increased for reasons other than the 310.15(B) or (C) factors.**
  - (E): multiple circuits.
  - (F)(1)/(F)(2): motor circuits.
  - (H)(1)/(H)(2): parallel conductors. New (H)(2) says "The EGC in each raceway is not required to be larger than the largest ungrounded conductor in that raceway."
  - (I): feeder taps.
  
  — [NEC Mastery, 2026 NEC Change to 250.122](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/)
- Corroboration that the section was rewritten: "Section 250.122 got a substantial rewrite in the 2026 edition," reorganized by CMP-5 for readability. One vendor chart cites 250.122(D) for 2026 and (B) for 2020/2023, with table sizes unchanged. Other sources still put the parallel rule at 250.122(F), so the lettering is **not confirmed**. — [FastTrax 2026 250.122](https://fasttraxsystem.com/codechanges250122/); [voltflow 2026 chart](https://www.voltflow.net/blog/ground-wire-size-chart-nec-2026); [Mike Holt 2026 Changes TOC](https://www.mikeholt.com/instructor2/img/product/pdf/1758136674.pdf)
- Terminals:
  - A terminal rated for 10 AWG cannot accept 8 AWG (110.14(A)). — [EC&M/ECmag General Installation Requirements Part VI](https://www.ecmag.com/section/codes-standards/general-installation-requirements-part-vi)
  - A 750 kcmil conductor should not be landed on a lug limited to 500 kcmil. — [ECN forum](https://www.electrical-contractor.net/forums/ubbthreads.php/topics/83675/size-of-terminal-limitations.html)
  - UL 486A-B tests lugs with the largest conductor in their range. — [Mike Holt Forum](https://forums.mikeholt.com/goto/post?id=2975177)
  - Cu and Al must not touch in a splice unless the connector is listed for it. — [EC&M, Splices and Terminations](https://www.ecmweb.com/code-basics/splices-and-terminations-conductors)
- Square D/Schneider publishes lug ranges for switches, which are the place to check whether an upsized conductor fits. — [Schneider Terminal Lug Data](https://productinfo.se.com/nadigest/5c51d645347bdf0001f1f280/Master/17703_MAIN%20(bookmap)_0000060130.xml/$/Terminal-Lug-Data-For-Heavy-Duty-Switches)
- NEC Mastery describes voltage drop as good engineering practice rather than a general code mandate. — [NEC Mastery](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/)

### Inferences
- The "before the application of any adjustment or correction factor(s)" wording in 250.122(B) (added around 2017; not verified from primary text) means the ratio baseline is the size that satisfies the 125%/terminal check, not the derated size. NEC Mastery's description of 2026 (D), "other than 310.15(B) or (C) factors," is consistent with this.
- Field remedies when the upsized conductor won't fit the equipment lug:
  - Fit a larger listed lug kit or a pin adapter / reducing terminal if the manufacturer allows it.
  - Splice near the equipment with a listed reducing splice (e.g. an insulated multi-tap block), transitioning to the size that satisfies ampacity, keeping in mind 110.14(B) splices and 312.8 enclosure-space rules.
  - Upsize the equipment.
  
  These are working-knowledge practices and none were verified from a fetched primary source.
- The neutral is also usually upsized for voltage drop because the drop occurs over the full circuit loop. Single-phase VD uses 2 × L, and balanced 3-phase uses √3 × L.

### Gaps
- No fetched source for the Chapter 9 Table 1 percentages (1 conductor 53%, 2 conductors 31%, more than 2 conductors 40%) or for Table 4 and 5 values. These are from working knowledge.
- The 2026 lettering of the proportional rule (D vs. B) rests only on secondary blogs and a vendor chart. Verify against NFPA 70-2026.
- I did not verify the exact text of the 2023 Exception to 250.122(B) (qualified-person EGC sizing to ensure OCPD operation). It is believed to have existed since 2017/2020.
- I did not verify whether the 2026 edition kept the voltage-drop Informational Notes in 210.19 and 215.2, or their exact numbering.

## 7. Copper vs. aluminum, parallel conductors (310.10(G)), and motor circuits (430.22, 430.250)

### Takeaway
Aluminum (AA-8000 series) uses the aluminum and CCA columns of Table 310.16. It needs roughly two AWG sizes larger for the same ampacity, terminals rated AL/CU, and gives a larger voltage drop for the same size, but costs less for feeders. Parallel conductors are allowed at 1/0 AWG and larger, all the same length, material, size, insulation and termination method (310.10(G), same number in 2023). Each parallel raceway needs its own EGC, and the 2026 edition no longer requires an EGC larger than the phase conductors in that raceway. Motor branch-circuit conductors are sized at 125% of the Table 430.250 (3-phase) or 430.248 (single-phase) FLC, not the nameplate (430.6(A)(1), 430.22).

### Cited Findings
- Each parallel raceway must have an EGC (250.122(F) in 2023). — [electricityforum NEC 250.122](https://electricityforum.com/iep/power-quality/nec-250-122)
- 2026: the EGC in each raceway of a parallel set "is not required to be larger than the largest ungrounded conductor in that raceway." Reported as 250.122(H)(2); some sources say (F). — [NEC Mastery](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/); [FastTrax](https://fasttraxsystem.com/codechanges250122/)
- IAEI: count each conductor of a paralleled set as a CCC for adjustment. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 2026 change summaries list motor-circuit EGC sizing as 250.122(F)(1)/(F)(2) (formerly 250.122(D)(1)/(D)(2) in 2023, per working knowledge). — [NEC Mastery](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/)

### Inferences
- Note the letter collision: in **2023**, 250.122(D) was the motor-circuit rule and (B) was the increased-size rule. In **2026**, (D) appears to be the increased-size rule and (F) covers motors. Readers comparing editions should be careful.
- Motor example (Table 430.250 values from working knowledge, verify):
  - A 10 hp, 460 V, 3-phase motor has an FLC of 14 A, so the conductor needs 125% × 14 = 17.5 A.
  - At 60°C terminals (circuit of 100 A or less), 14 AWG Cu is 15 A, which is not enough. 12 AWG Cu is 20 A, which works.
  - 240.4(D) does not limit the motor OCPD (240.4(G) refers to Article 430), so the short-circuit/ground-fault device is sized per 430.52.
  - For the EGC, use Table 250.122 based on the motor short-circuit protection rating (2023 250.122(D)(1)).
- Aluminum note (working knowledge): 4/0 Al is 180 A at 75°C vs. 3/0 Cu at 200 A. Al resistance is about 1.6 times Cu for the same size, which affects voltage drop. Termination torque values and AL-rated lugs are required.

### Gaps
- I found no source on whether 310.10(G), 430.22 or 430.250 changed in 2026. The Holt 2026 TOC lists only 430.1 and 430.132 under Article 430, which suggests no change to 430.22.
- I did not verify the 1/0 minimum and the exceptions (e.g. 310.10(G)(1) Exceptions for control/instrument conductors) from primary text in this session.

## 8. Worked examples

### Takeaway
Example 1 is a 208Y/120 V feeder with continuous load, 40°C ambient and 4 CCCs. The termination check gives 3/0 Cu. Derating plus 240.4(B) forces 4/0 Cu on a 200 A OCPD. A voltage-drop target of 3% then forces 250 kcmil Cu. The EGC goes from 6 AWG to 4 AWG, and the EMT size goes from 2-1/2 in. (already marginal for 2 in.) to 2-1/2 in. confirmed. Example 2 (the 83% rule) and Example 3 (motor) are summarized in sections 5 and 7.

### Cited Findings
- Method structure: termination check, then correction and adjustment with the 90°C column, then 240.4(B). — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/); [EC&M Conductor Sizing Part 2](https://www.ecmweb.com/national-electrical-code/code-basics/article/20904664/conductor-sizing-part-2-of-2)
- EGC proportional method (cmil ratio × Table 250.122 size). — [EC&M EGCs and Voltage Drop](https://www.ecmweb.com/nec/equipment-grounding-conductors-and-voltage-drop)
- Factors 0.91 (36–40°C, 90°C column) and 0.80 (4–6 CCCs). — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)

### Inferences

**Example 1: commercial feeder, numbers computed by the researcher. Table values are from working knowledge and must be verified.**

Given:
- 208Y/120 V, 3-phase, 4-wire feeder.
- 120 A continuous plus 40 A noncontinuous (load 160 A).
- Copper THHN/THWN-2 (90°C) in EMT through a 40°C mechanical space.
- Equipment terminals rated 75°C.
- Mostly nonlinear (LED/IT) load, so the neutral counts under 310.15(E): 4 CCCs.
- 400 ft one-way. Target: 3% or less on the feeder (informational-note guidance).

| Step | Rule (2023 = 2026 numbering unless noted) | Calculation | Result |
|---|---|---|---|
| 1 | Load (Art. 220 in 2023 / Art. 120 in 2026) | 120 A cont + 40 A noncont | 160 A actual |
| 2 | OCPD: 215.3 | 1.25×120 + 40 = 190 A, next standard size (240.6(A)) | **200 A** |
| 3 | Termination check: 215.2(A)(1)(a) + 110.14(C)(1)(b) 75°C | need ≥190 A in 75°C column: 2/0 = 175 (no), 3/0 = 200 (yes) | 3/0 Cu |
| 4 | Conditions of use: 310.15(B), (C)(1), 215.2(A)(1)(b) | 3/0 at 90°C = 225 × 0.91 × 0.80 = **163.8 A**, which is at least 160 A | passes load check |
| 5 | OCPD protection: 240.4 / 240.4(B) | 163.8 A is not a standard size, and the next standard size up is 175 A, which is less than 200 A | **3/0 fails** |
| 6 | Upsize | 4/0 at 90°C = 260 × 0.91 × 0.80 = **189.28 A**; the next standard size up is 200 A, so 240.4(B) is OK (≤800 A); 75°C value 230 A ≥ 190 A | **4/0 Cu, 200 A OCPD** |
| 7 | Voltage drop (Ch. 9 Table 8 DC R, uncoated Cu Ω/kft: 4/0 = 0.0608, 250 = 0.0515, 300 = 0.0429) | VD = √3 × I × R × L/1000 = 1.732 × 160 × 0.0608 × 0.4 = 6.74 V = **3.24%** | exceeds 3% |
| 8 | Upsize for VD | 250 kcmil: 5.71 V = **2.74%** (300 kcmil: 4.76 V = 2.29%; 350 kcmil: 4.07 V = 1.96% for a 2% design target) | **250 kcmil Cu** |
| 9 | EGC: Table 250.122, 200 A → 6 AWG Cu (26,240 cmil); 250.122(B) [2023] / (D) [2026, unverified] | Baseline is the minimum size before correction or adjustment, which is **3/0** (167,800 cmil). Ratio 250,000/167,800 = 1.490, so 26,240 × 1.490 = 39,094 cmil, which means **4 AWG Cu** (41,740 cmil) | 4 AWG Cu EGC |
| 10 | Neutral | Counts as a CCC and carries harmonic current; keep it full-size at 250 kcmil | 250 kcmil |
| 11 | Conduit fill: Ch. 9 Table 1 (40%), Table 5 THHN areas (4/0 = 0.3237, 250 = 0.3970, 6 AWG = 0.0507, 4 AWG = 0.0824 in²), Table 4 EMT 40% (2 in. = 1.342; 2-1/2 in. = 2.343 in²) | Before VD: 4 × 0.3237 + 0.0507 = 1.3455 in², just over 2 in. EMT. After VD: 4 × 0.3970 + 0.0824 = 1.6704 in² | **2-1/2 in. EMT** either way |
| 12 | Terminations: 110.14(A), 110.3(B) | Confirm the 200 A breaker and panel lugs accept 250 kcmil (many 225 A-frame lugs are #4–300 kcmil, but check the label). If they don't, use a listed reducing splice to 4/0 near the equipment, or a listed lug kit | verify |
| 13 | Recheck the derating of the new size | 250 kcmil at 90°C = 290 × 0.91 × 0.8 = 211 A, which is at least 200 A | OK |

Notes on Example 1:
- If the designer instead upsized because of derating (3/0 to 4/0) and **not** for voltage drop, the EGC stays 6 AWG. The proportional rule excludes increases due to 310.15(B)/(C) factors.
- A strict reading that measures the ratio from 4/0 gives 250,000/211,600 = 1.18, so 31,003 cmil, which is still 4 AWG. Same answer here.
- The resistance-only VD formula ignores reactance and power factor. The Chapter 9 Table 9 effective-Z method is more accurate for large AC conductors.

**Example 2: dwelling service, the 83% rule (310.12).**
- A 200 A single-family service needs 0.83 × 200 = 166 A. Use 2/0 Cu (75°C, 175 A) or 4/0 Al (75°C, 180 A).
- 2026: conductors must be rated 75°C or higher.
- Correction and adjustment still apply. A long service lateral may still need upsizing for voltage drop. Upsized service conductors do not have a 250.122 EGC; the grounding electrode conductor and service bonding follow Table 250.102(C)(1)/250.66 instead (working knowledge).

**Example 3: motor branch circuit (430.22).**
- A 10 hp, 460 V, 3-phase motor has an FLC of 14 A (Table 430.250), so the conductor needs 17.5 A. Use 12 AWG Cu (60°C column, 20 A).
- If the run is long and is upsized to 10 AWG for voltage drop, the EGC rule applies: the Table 250.122 size from the motor OCPD, scaled by the cmil ratio 10,380/6,530 = 1.59. This is the 2023 250.122(D)(1) motor rule combined with (B).

### Gaps
- All table values in these examples (Table 310.16 ampacities, Chapter 9 Tables 4/5/8, Table 250.122, Table 430.250) come from working knowledge and were not fetched in this session. Check every number against the NEC edition in force.

## 9. What changed in the 2026 NEC that affects conductor sizing

### Takeaway
The core ampacity method is unchanged in 2026: 110.14(C), 310.15 correction and adjustment, 310.16 values for 14 AWG and larger, 210.19, 215.2 and 240.4(B). The relevant changes are:
- Article 220 became Article 120.
- 310.3 became 310.5, and 16 AWG Cu / 14 AWG CCA are allowed on new 10 A branch circuits, with new Table 310.16 rows.
- 310.12 (83% rule) is now limited to 75°C-rated conductors.
- 310.15(E) neutral counting was reorganized.
- 250.122 was rewritten and relettered, apparently moving the voltage-drop proportional rule to (D) and parallel rules to (H), with a new cap on parallel EGC size.
- Over-1000 V branch circuits, feeders and services moved from Article 235 to new Articles 265–268.
- OCPD is now a global acronym.
- New PCS rules apply to load calculations (120.7).

### Cited Findings
- Article 220 became Article 120; Article 235 was deleted and its content moved to new Articles 265–268; listing requirements now consistently appear in section ".2" of articles. — [IAEI, NEC 2026 Significant Code Changes](https://iaeimagazine.org/standards/nec-2026-significant-code-changes/)
- 310.5 (formerly 310.3) and the 16 AWG Cu / 14 AWG CCA allowance for 10 A branch circuits. — [EC&M Chapter 3 2026](https://www.ecmweb.com/national-electrical-code/code-basics/article/55406560/key-revisions-to-chapter-3-of-the-2026-nec)
- New Table 310.16 small-conductor values. — [ElectricalLicenseRenewal](https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1911); [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 310.15(E) was reorganized and practice is unchanged. — [IAEI](https://iaeimagazine.org/electrical-fundamentals/the-fourth-conductor-where-the-termination-limit-stops-governing-and-derating-takes-over/)
- 310.12 now has a 75°C minimum. — [Daily Reporter](https://dailyreporter.com/2026/06/22/nec-83-percent-rule-single-family-dwelling-conductors/)
- 250.122 was rewritten: (D) for proportional increase, (H)(2) for the parallel EGC cap. — [NEC Mastery](https://www.necmastery.com/blog/2026-nec-change-about-250122-for-egcs/); [FastTrax](https://fasttraxsystem.com/codechanges250122/)
- 120.7(B) power control systems (80% cap), the 2 VA/sq ft optional dwelling method, 100% EVSE in 120.82(D), global "OCPD," and 300.4(C) replacement of damaged conductors. — [EC&M Top 25](https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code)
- Mike Holt's 2026 changes book lists changes in 210.22, 215 (scope, 215.12, 215.18), 230.46, 240.6, 240.24, 250.122, 310.5, 310.12, 310.15, 310.16. — [Mike Holt 2026 TOC PDF](https://www.mikeholt.com/instructor2/img/product/pdf/1758136674.pdf)
- TIA 70-26-12 (August 2026) revises headings in Table 270.122(B), which covers medium-voltage EGCs, not 250.122. — [NFPA TIA 70-26-12](https://docinfofiles.nfpa.org/files/AboutTheCodes/70/TIA_70_26_12.pdf)

### Inferences
- **Edition crosswalk** (✓ = sourced, ? = unverified):

| Topic | 2017 and earlier | 2020 | 2023 | 2026 |
|---|---|---|---|---|
| Ampacity table (raceway) | 310.15(B)(16) | 310.16 ✓ | 310.16 ✓ | 310.16, with new 16 AWG Cu / 14 AWG CCA rows ✓ |
| Free-air table | 310.15(B)(17) | 310.17 ✓ | 310.17 | 310.17 ? |
| Ambient correction | 310.15(B)(2)(a) | 310.15(B)(1) | Table 310.15(B)(1)(1) ✓ | same ✓ (IAEI) |
| Rooftop | 310.15(B)(3)(c) | 310.15(B)(2) | 310.15(B)(2) ✓ | same ✓ |
| >3 CCC | 310.15(B)(3)(a) | 310.15(C)(1) | 310.15(C)(1) ✓ | same ✓ |
| Dwelling 83% | 310.15(B)(7) | 310.12 + Table 310.12 | 310.12 (table deleted ?) | 310.12, 75°C min ✓ |
| Min. conductor size | 310.106 | 310.3 | 310.3 | 310.5 ✓ |
| Load calcs | Art. 220 | Art. 220 | Art. 220 | Art. 120 ✓ |
| EGC increase for VD | 250.122(B) | 250.122(B) | 250.122(B) ✓ | 250.122(D) ? (secondary sources) |
| EGC parallel | 250.122(F) | 250.122(F) | 250.122(F) ✓ | 250.122(H) ? |
| EGC motor | 250.122(D) | 250.122(D) | 250.122(D) | 250.122(F) ? |
| Terminations | 110.14(C) | 110.14(C) | 110.14(C) ✓ | 110.14(C) ✓ |
| Branch/feeder/service ampacity | 210.19(A)(1), 215.2(A)(1), 230.42(A) | same | same ✓ | same ✓ (IAEI cites 210.19(A), 215.2(A)) |

### Gaps
- I could not confirm the final 2026 lettering of 250.122 from NFPA primary text (blogs conflict: (F) vs. (H) for parallel).
- I found no source on whether 2026 changed 240.4(B)/(D), 310.10(G), 430.22, 230.42, or the voltage-drop informational notes.
- The Minnesota DLI 2026 change summary PDF returned a 404 and could not be checked.
- The Holt textbook lists 240.6 and 310.15 as changed, but the substance of those changes was not found.
