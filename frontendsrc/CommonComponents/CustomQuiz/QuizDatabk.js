import { fontSize } from "@mui/system";




export const NewquizData = [

  {

    id: 0,
    topicName: "Test 1",
    QuizData: [
      {
        id: 0,
        question: `1.	The LYNX U2 system is configured into ………… Functional Blocks`,
        options: [`1`, `2`, `4`, `5`],
        answer: `5`
      },
      {
        id: 1,
        question: `2.	The Tracker Mount is a ……… axis tracker mount`,
        options: [`2`, `3`, `1`, `4`],
        answer: `3`
      },
      {
        id: 2,
        question: `3. The radar works in the  ……….. band`,
        options: [`S`, `X`, `Ka`, `Ku`],
        answer: `X`
      },
      {
        id: 3,
        question: `4.	The radar operates with   ………..  frequencies`,
        options: [`10`, `24`, `42`, `30`],
        answer: `42`
      },
      {
        id: 4,
        question: `5.	There are …………… motors provided for each axis of the tracker mount`,
        options: [`1`, `2`, `4`, `6`],
        answer: `2`
      },
      {
        id: 5,
        question: `6.	The 115V, Mains power supply is provided by`,
        options: [`Transformer Unit`, `Voltage Converter`, `Transformer Unit 400Hz`, `PDP`],
        answer: `Voltage Converter`
      },
      {
        id: 6,
        question: `7.	The Local Reference System (LRS) helps in providing`,
        options: [`Range of the target`, `Stabilization`, `Local/remote operation`, `Video distribution`],
        answer: `Stabilization`
      },
      {
        id: 7,
        question: `8.	The Combat Management Unit is a part of the ………………………. Functional block`,
        options: [`Tracker`, `ECS`, `Weapon control`, `Sight Control`],
        answer: `ECS`
      },
      {
        id: 8,
        question: `9. The following weapons can be controlled by the LYNX U2 GFCS - TALWAR, TEG & NOPV Class:`,
        options: [`AK176, AK100, AK630`, `AK100, AK176, SRGM`, `SRGM, AK176, AK630`, `SRGM, AK630, A190`],
        answer: `SRGM, AK630, A190`
      },
      {
        id: 9,
        question: `10. TPC, CWCMs and CMU with FCC are connected to each on`,
        options: [`Ethernet`, `Scramnet`, `Fibre`, `Serial channel`],
        answer: `Ethernet`
      },
    ]



  },
  {

    id: 1,
    topicName: "Test 2",
    QuizData: [
      {
        id: 0,
        question: `1. The Chiller unit uses …………………………. for cooling`,
        options: [`Water`, `Distilled water`, `Water-glycol mixture`, `none of the above`],
        answer: `Water-glycol mixture`
      },
      {
        id: 1,
        question: `2. The cabinets can be switched on in local mode for maintenance purposes`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 2,
        question: `3. The CWCMs will be involved in the Advanced Casualty mode for A190`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 3,
        question: `4. The Firing arc or safety arc for the AK630 gun mount can be set from`,
        options: [`MOP`, `WCC`, `CWCM`, `PMS`],
        answer: `MOP`
      },
      {
        id: 4,
        question: `5. The LRS requires the following to be connected for normal operation`,
        options: [`GPS and LOG`, `GPS`, `LOG`, `None of the above`],
        answer: `GPS and LOG`
      },
      {
        id: 5,
        question: `6. All voltages coming from the Transformer unit, voltage converter can be measured on the front panel`,
        options: [`TRUE`, `FALSE`, `Both`, `None of the above`],
        answer: `TRUE`
      },
      {
        id: 6,
        question: `7. AMBER color for the gun tell backs on the WCC indicates`,
        options: [`NOT OK status`, `OK status`, `Not available status`, `None of the above`],
        answer: `Not available status`
      },
      {
        id: 7,
        question: `8. AMBER color for the gun tell backs on the WCC indicates`,
        options: [`NOT OK status`, `OK status`, `Not available status`, `None of the above`],
        answer: `Not available status`
      },
      {
        id: 8,
        question: `9. The COOLING indication provided on the TCC display refers to the status of`,
        options: [`X-Band Radar`, `Tracker mount`, `TCC`, `Tracker Servo`],
        answer: `X-Band Radar`
      },
      {
        id: 9,
        question: `10. The TX PWR indication provided on the TCC Engagement display indicates`,
        options: [`both SSPAs are working`, `one SSPA is working`, `both SSPAs are faulty`, `All of the above`],
        answer: `All of the above`
      },
    ]


  },
  {

    id: 2,
    topicName: "Test 3",
    QuizData: [

      {
        id: 0,
        question: `1. The TID of the TCC and WCC can be replicated as a fallback option when the TID Ethernet link fails with the system controller`,
        options: [`True`, `False`, `Both `, `None of the above`],
        answer: `True`
      },
      {
        id: 1,
        question: `2. The NOT NORMAL (NN) indication on the TPC, CWCMs  indicates`,
        options: [`Power supply not ok`, `Ethernet link not ok`, `Booting not ok`, `None of these`],
        answer: `Booting not ok`
      },
      {
        id: 2,
        question: `3. The function of the zero lock of the tracker mount is to :`,
        options: [`Arrest tracker in during transportation`, `Safety for personnel working in tracker mount`, `To know zero position of the axis`,`None of these`],
        answer: `To know zero position of the axis`
      },
      {
        id: 3,
        question: `4. The Man Aloft switch kept at SAFE position prevents`,
        options: [`Movement of the tracker mount`, `Transmission of radar`, `Transmission of LRF`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 4,
        question: `5. OLS refers to`,
        options: [`Off-line status`, `On-line status`, `Operator level status`, `Online system`],
        answer: `On-line status`
      },
      {
        id: 5,
        question: `6. MOP is a tool that can be used for`,
        options: [`Diagnostic checks`, `Operability Test`, `On-line Test`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 6,
        question: `7. Some of the OB spares supplied need to be programmed before use`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 7,
        question: `8. PMS can be used to simulate external systems like COTs, Wind, etc.`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 8,
        question: `9. The switch for Remote/Local switching on/off of cabinets is provided on its PDU`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 9,
        question: `10. The following PCB of CMU helps in switching the external system data or the simulated data`,
        options: [`CMU- System Controller`, `Switching I/O`, `CMU-DFC`, `VIA`],
        answer: `CMU-DFC`
      }, 
    ]



  },
  {

    id: 3,
    topicName: "Test 4  ",
    QuizData: [

      {
        id: 0,
        question: `1. The following PCB of CMU helps in switching the cabinets in remote/local mode from the PDP`,
        options: [`VIA`, `Switching I/O`, `Sync Timer Interface`, `RVI`],
        answer: `Switching I/O`
      },
      {
        id: 1,
        question: `2. The following PCB of CMU helps in routing the required camera videos to the two consoles (TCC, WCC)`,
        options: [`VIA`, `Switching I/O`, `Sync Timer Interface`, `RVI`],
        answer: `VIA`
      },
      {
        id: 2,
        question: `3. The Alignment Camera for the SRGM/A190/AK630  is fitted , during Fine alignment`,
        options: [`Outside gun barrel`, `Inside gun barrel`, `on TDS`, `on Tracker mount`],
        answer: `Inside gun barrel`
      },
      {
        id: 3,
        question: `4.	Personality parameters can be stored in the system with the help of`,
        options: [`PMS`, `TCC`, `WCC`, `MOP`],
        answer: `MOP`
      },
      {
        id: 4,
        question: `5. The desiccant is to be changed when the color of the desiccant turns`,
        options: [`Red`, `blue`,`Yellow`,`Pink` ],
        answer: `Pink`
      },
      {
        id: 5,
        question: `6. The desiccant needs to be checked periodically and replaced in`,
        options: [`LRF`, `TI`, `IHEO`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 6,
        question: `7. Target Data for Casualty Mode of Operation is generated from?`,
        options: [`TPC`, `TCC`, `TDS`, `CMU`],
        answer: `TDS`
      },
      {
        id: 7,
        question: `8. Firing Command during Casualty Mode is issued from?`,
        options: [`WCC`, `TCC`, `TDS`, `TPC`],
        answer: `TDS`
      },
      {
        id: 8,
        question: `9. Wash & wipe water tank has to be checked for the water level for cleaning in`,
        options: [`Thermal Imager`, `TV Camera`, `Laser Range Finder`, `IHEO`],
        answer: `TV Camera`
      },
      {
        id: 9,
        question: `10. In the Advanced Casualty Mode, Range of Target is obtained from?`,
        options: [`JIM LR LRF`, `WCC Operator Entry for Range`, `A & B`, `TMX`],
        answer: `A & B`
      },
    ]


  },
  {

    id: 4,
    topicName: "Test 5  ",
    QuizData: [

      {
        id: 0,
        question: `1. When the WCC operator issues "CAS REQ", the TDS operator has to acknowledge by pressing which button in TDS?`,
        options: [`CAS REQ`, `ON TARGET`, `LRF Fire`, `GUN Fire`],
        answer: `ON TARGET`
      },
      {
        id: 1,
        question: `2. Software versions applicable for the LRUs are available in this document`,
        options: [`User Handbook`, `Installation Manual`, `Configuration Baseline document`, `Software User Manual`],
        answer: `Configuration Baseline document`
      },
      {
        id: 2,
        question: `3. What is “IHEO “`,
        options: [`Interface Handheld Electro Optic`, `Integrated Handheld Electro Optic`, `Integrated Handbook Electro Optic` ,`None of the above`],
        answer: `Integrated Handheld Electro Optic`
      },
      {
        id: 3,
        question: `4. What does “Z” indicate (out of the X, Y, Z), during parallax measurements/entry?`,
        options: [`Forward distance`, `Sideward distance`, `Height`, `Cross roll`],
        answer: `Height`
      },
      {
        id: 4,
        question: `5. What does yellow colour indicate for the tell backs available on PMS`,
        options: [`OK`, `NOT OK`, `NO INFO`, `Partially Available`],
        answer: `Partially Available`
      },
      {
        id: 5,
        question: `6. “SUM” indicates`,
        options: [`Sort User manual`, `Software User Manual`, `Standardise User Manual`, `None of the above`],
        answer: `Software User Manual`
      },
      {
        id: 6,
        question: `7. In case of CWCMs ‘ZERO MODE’ means`,
        options: [`with ballistics`, `without ballistics`, `Zero commanded angle`, `None of the above`],
        answer: `without ballistics`
      },
      {
        id: 7,
        question: `8. When wind simulator is started from PMS, from which console acceptance has to be given?`,
        options: [`TCC`, `WCC`, `PMS`, `None of the above`],
        answer: `WCC`
      },
      {
        id: 8,
        question: `9. ‘FDFL’ stands for `,
        options: [`Fault Diagnostics & Fault Localization`, `Field detection and fault localization`, `Fault Diagnostics & Field Localization`, `None of the above`],
        answer: `Fault Diagnostics & Fault Localization`
      },
    ]
  },
  {

    id: 4,
    topicName: "Test 6  ",
    QuizData: [

      {
        id: 0,
        question: `1.	The LYNX U2 system is configured into ………… Functional Blocks`,
        options: [`1`, `2`, `4`, `5`],
        answer: `5`
      },
      {
        id: 1,
        question: `2.	The Tracker Mount is a ……… axis tracker mount`,
        options: [`2`, `3`, `1`, `4`],
        answer: `3`
      },
      {
        id: 2,
        question: `3. The radar works in the  ……….. band`,
        options: [`S`, `X`, `Ka`, `Ku`],
        answer: `X`
      },
      {
        id: 3,
        question: `4.	The radar operates with   ………..  frequencies`,
        options: [`10`, `24`, `42`, `30`],
        answer: `42`
      },
      {
        id: 4,
        question: `5.	There are …………… motors provided for each axis of the tracker mount`,
        options: [`1`, `2`, `4`, `6`],
        answer: `2`
      },
      {
        id: 5,
        question: `6.	The 115V, Mains power supply is provided by`,
        options: [`Transformer Unit`, `Voltage Converter`, `Transformer Unit 400Hz`, `PDP`],
        answer: `Voltage Converter`
      },
      {
        id: 6,
        question: `7.	The Local Reference System (LRS) helps in providing`,
        options: [`Range of the target`, `Stabilization`, `Local/remote operation`, `Video distribution`],
        answer: `Stabilization`
      },
      {
        id: 7,
        question: `8.	The Combat Management Unit is a part of the ………………………. Functional block`,
        options: [`Tracker`, `ECS`, `Weapon control`, `Sight Control`],
        answer: `ECS`
      },
      {
        id: 8,
        question: `9. The following weapons can be controlled by the LYNX U2 GFCS - TALWAR, TEG & NOPV Class:`,
        options: [`AK176, AK100, AK630`, `AK100, AK176, SRGM`, `SRGM, AK176, AK630`, `SRGM, AK630, A190`],
        answer: `SRGM, AK630, A190`
      },
      {
        id: 9,
        question: `10. TPC, CWCMs and CMU with FCC are connected to each on`,
        options: [`Ethernet`, `Scramnet`, `Fibre`, `Serial channel`],
        answer: `Ethernet`
      },
      {
        id: 10,
        question: `11. The Chiller unit uses …………………………. for cooling`,
        options: [`Water`, `Distilled water`, `Water-glycol mixture`, `none of the above`],
        answer: `Water-glycol mixture`
      },
      {
        id: 11,
        question: `12. The cabinets can be switched on in local mode for maintenance purposes`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 12,
        question: `13. The CWCMs will be involved in the Advanced Casualty mode for A190`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 13,
        question: `14. The Firing arc or safety arc for the AK630 gun mount can be set from`,
        options: [`MOP`, `WCC`, `CWCM`, `PMS`],
        answer: `MOP`
      },
      {
        id: 14,
        question: `15. The LRS requires the following to be connected for normal operation`,
        options: [`GPS and LOG`, `GPS`, `LOG`, `None of the above`],
        answer: `GPS and LOG`
      },
      {
        id: 15,
        question: `16. All voltages coming from the Transformer unit, voltage converter can be measured on the front panel`,
        options: [`TRUE`, `FALSE`, `Both`, `None of the above`],
        answer: `TRUE`
      },
      {
        id: 16,
        question: `17. AMBER color for the gun tell backs on the WCC indicates`,
        options: [`NOT OK status`, `OK status`, `Not available status`, `None of the above`],
        answer: `Not available status`
      },
      {
        id: 17,
        question: `18. AMBER color for the gun tell backs on the WCC indicates`,
        options: [`NOT OK status`, `OK status`, `Not available status`, `None of the above`],
        answer: `Not available status`
      },
      {
        id: 18,
        question: `19. The COOLING indication provided on the TCC display refers to the status of`,
        options: [`X-Band Radar`, `Tracker mount`, `TCC`, `Tracker Servo`],
        answer: `X-Band Radar`
      },
      {
        id: 19,
        question: `20. The TX PWR indication provided on the TCC Engagement display indicates`,
        options: [`both SSPAs are working`, `one SSPA is working`, `both SSPAs are faulty`, `All of the above`],
        answer: `All of the above`
      },

      
    ]
  },
 
];


export const NewquizDataEON = [

  {

    id: 0,
    topicName: "Test 1",
    QuizData: [
      {
        id: 0,
        question: `1.	The LYNX U2 system is configured into ………… Functional Blocks`,
        options: [`1`, `2`, `4`, `5`],
        answer: `5`
      },
      {
        id: 1,
        question: `2.	The Tracker Mount is a ……… axis tracker mount`,
        options: [`2`, `3`, `1`, `4`],
        answer: `3`
      },
      {
        id: 2,
        question: `3. The radar works in the  ……….. band`,
        options: [`S`, `X`, `Ka`, `Ku`],
        answer: `X`
      },
      {
        id: 3,
        question: `4.	The radar operates with   ………..  frequencies`,
        options: [`10`, `24`, `42`, `30`],
        answer: `42`
      },
      {
        id: 4,
        question: `5.	There are …………… motors provided for each axis of the tracker mount`,
        options: [`1`, `2`, `4`, `6`],
        answer: `2`
      },
      {
        id: 5,
        question: `6.	The 115V, Mains power supply is provided by`,
        options: [`Transformer Unit`, `Voltage Converter`, `Transformer Unit 400Hz`, `PDP`],
        answer: `Voltage Converter`
      },
      {
        id: 6,
        question: `7.	The Local Reference System (LRS) helps in providing`,
        options: [`Range of the target`, `Stabilization`, `Local/remote operation`, `Video distribution`],
        answer: `Stabilization`
      },
      {
        id: 7,
        question: `8.	The Combat Management Unit is a part of the ………………………. Functional block`,
        options: [`Tracker`, `ECS`, `Weapon control`, `Sight Control`],
        answer: `ECS`
      },
      {
        id: 8,
        question: `9. The following weapons can be controlled by the LYNX U2 GFCS - TALWAR, TEG & NOPV Class:`,
        options: [`AK176, AK100, AK630`, `AK100, AK176, SRGM`, `SRGM, AK176, AK630`, `SRGM, AK630, A190`],
        answer: `SRGM, AK630, A190`
      },
      {
        id: 9,
        question: `10. TPC, CWCMs and CMU with FCC are connected to each on`,
        options: [`Ethernet`, `Scramnet`, `Fibre`, `Serial channel`],
        answer: `Ethernet`
      },
    ]



  }
  
 
];