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
        question: `1.	EOGFCS FULLFORM IS`,
        options: [`ELECTRO-OPTICAL GUN FIRE CONTROL SYSTEM`, `ELECTRONIC-OPTICAL GUN FIRE CONTROL SYSTEM`, `ELECTRO-OPTICAL FIRE CONTROL SYSTEM`, `ELECTRO-OPTRONIC GUN FIRE CONTROL SYSTEM`],
        answer: `ELECTRO-OPTICAL GUN FIRE CONTROL SYSTEM`
      },
      {
        id: 1,
        question: `2.	AK630 gun reference supplies are generated in which sub-assembly module ?`,
        options: [`ECU`, `GCU`, `PCU`, `EOD`],
        answer: `GCU`
      },
      {
        id: 2,
        question: `3. Which PCB/Module in ECU is used for target tracking?`,
        options: [`VIDEO GRAPHICS MODULE`, `VIDEO TRACKING MODULE`, `SYSTEM CONTROLLER PCB`, `SDI-VI MODULE`],
        answer: `VIDEO TRACKING MODULE`
      },
      {
        id: 3,
        question: `4.	How many Servo Drives are used in Pedestal Control Unit? Name them.`,
        options: [`2 DRIVES, AZIMUTH SERVO DRIVE & ELEVATION SERVO DRIVE`, `2 DRIVES, ELEVATION DRIVE & GYRO DRIVE`, `1 DRIVE, AZIMUTH SERVO DRIVE`, `2 DRIVES, ELEVATION SERVO DRIVE AND PARALLEL AXIS DRIVE `],
        answer: `2 DRIVES, AZIMUTH SERVO DRIVE & ELEVATION SERVO DRIVE`
      },
      {
        id: 4,
        question: `5.	Which PCBs in ECU are used for controlling the SRGM76 Gun Mounts?`,
        options: [`SYSTEM CONTROLLER PCB`, `EXT-ANGLE I/F 76 PCB`, `SRGM76 CNTL U1 PCB`, `SRGM76 DRVR U1 PCB`],
        answer: `SRGM76 CNTL U1 PCB`
      },
      {
        id: 5,
        question: `6.	Name any TWO functions available on Joystick/Hand grip.`,
        options: [`FOCUS & ZOOM`, `TVC/IRC`, `LOCK`, `ALL OF THE ABOVE`],
        answer: `ALL OF THE ABOVE`
      },
      {
        id: 6,
        question: `7.	Which PCB/Module in Gun Control Unit (GCU) is used for interfacing Target Designator Sight (TDS)?`,
        options: [`EXT DISCRETE I/F 630`, `TDS CONTROLLER PCB`, `TDS INTERFACE PCB`, `RELAY CARD`],
        answer: `TDS INTERFACE PCB`
      },
      {
        id: 7,
        question: `8.	What are the gun signal switching cards between EON51 and GCU/ODS systems called?`,
        options: [`EXT DISCRETE I/F`, `SUSTEM CONTROLLER`, `AK630 DRVR`, `EXT ANGLE I/F -630`],
        answer: `EXT ANGLE I/F -630`
      },
      {
        id: 8,
        question: `9. What is the main function of Filter Unit in ECU & GCU?`,
        options: [`Accept and filter input from ECU & GCU cabinet `, `Reject the faulty input and high currents`, `Accept and filter the three i/p powersupply and provide it to xfmr contactor assy`, `Filter and controlling the input  from ship supply`],
        answer: `Accept and filter the three i/p powersupply and provide it to xfmr contactor assy`
      },
      {
        id: 9,
        question: `10. How many power supply units are there in ECU? Name them.`,
        options: [`2 power supply units, PSU1& PSU2 `, `3 power supply units, PSU1,PSU2 & PSU3`, `3 power supply units, PSU1, PCU2 & PCU4`, `2 power supply units, PS1 & PS2`],
        answer: `3 power supply units, PSU1,PSU2 & PSU3`
      },
    ]



  },



  {

    id: 1,
    topicName: "Test 2",
    QuizData: [
      {
        id: 0,
        question: `1.	EOD stands for ----? `,
        options: [`ELECTRO OPTICAL DIRECTOR`, `ELECTRONICS OPTICS DOCUMENT`, `ELEVATION OPTICAL DEVICE`, `ELEVATED OCTAL DIRECTOR`],
        answer: `ELECTRO OPTICAL DIRECTOR`
      },
      {
        id: 1,
        question: `2.	What is the waveband for thermal imager?`,
        options: [`2µm-6µm`, `3µm-5µm`, `5µm-7µm`, `2µm-5µm`],
        answer: `3µm-5µm`
      },
      {
        id: 2,
        question: `3. What is the elevation travel limit of EOD?`,
        options: [`+60° to -25°`, `+70° to -30°`, `+85° to -30°`, `+65° to -20°`],
        answer: `+85° to -30°`
      },
      {
        id: 3,
        question: `4.	Motor supply gets cut off when MAS is in _______________________ position.`,
        options: [`OFF`, `ON`, `ON/OFF`, `NEUTRAL`],
        answer: `OFF`
      },
      {
        id: 4,
        question: `5. Camera connection box is used for….? OR the function of Camera connection box.`,
        options: [`Provides continuity  to video cable and powersupply of Thermal Imager`, `Provides connectivity to video cable and powersupply of ATVC`, `Gives connectivity to data cable and ethernet of ATVC`, `Provides connectivity to ECU and GCU POWER SUPPLY`],
        answer: `Provides connectivity to video cable and powersupply of ATVC`
      },
      {
        id: 5,
        question: `6.	What is the operating system used in XVR15-Graphics Controller Card?`,
        options: [`LINUX OS`, `WINDOWS 10 OS`, `WINDOWS XP`, `IOS`],
        answer: `LINUX OS`
      },
      {
        id: 6,
        question: `7.	Name all the sensors housed inside EOD?`,
        options: [`THERMAL IMAGER-TV CAMERA-LASER RANGE FINDER`, `IHEO-TDS-TV CAMERA`, `LASER RANGE FINDER-HOOTER`, `THERMAL IMAGER-TV CAMERA-IHEO`],
        answer: `THERMAL IMAGER-TV CAMERA-LASER RANGE FINDER`
      },
      {
        id: 7,
        question: `8.	Gun Maintenance from GCU is done in which mode of operation? `,
        options: [`Operative Mode`, `Emergency mode`, `Regenerative mode`, `Maintenance mode`],
        answer: `Maintenance mode`
      },
      {
        id: 8,
        question: `9. Name Any THREE external interfaces connected to ECU?`,
        options: [`ESI I/F, GCU I/F & SWITCHING UNIT`, `LADOGA I/F, WSDI I/F & POSI I/F`, `AK 630 I/F, LADOGA I/F &  ETHERNET I/F`, `WSDI I/F,ETHERNET I/F & HOOTER I/F`],
        answer: `LADOGA I/F, WSDI I/F & POSI I/F`
      },
      {
        id: 9,
        question: `10. Name the different MODES of operation available in ECU MMI?.`,
        options: [`2 MODES-SURVEILANCE MODE & TRACKING MODE`, `3 MODES-MAINTENANCE MODE, TRACKING MODE & OPERATIVE MODE`, `2 MODES - SURVEILANCE MODE & CASUALTY MODE`, `3 MODES- OPERATIVE MODE, CASUALTY MODE & SURVEILANCE MODE`],
        answer: `2 MODES-SURVEILANCE MODE & TRACKING MODE`
      },
    ]



  }
  
 
];

export const NewquizDataEON_TEG_TALWAR = [

  {

    id: 0,
    topicName: "Test 1",
    QuizData: [
      {
        id: 0,
        question: `1.	EOGFCS FULLFORM IS`,
        options: [`ELECTRO-OPTICAL GUN FIRE CONTROL SYSTEM`, `ELECTRONIC-OPTICAL GUN FIRE CONTROL SYSTEM`, `ELECTRO-OPTICAL FIRE CONTROL SYSTEM`, `ELECTRO-OPTRONIC GUN FIRE CONTROL SYSTEM`],
        answer: `ELECTRO-OPTICAL GUN FIRE CONTROL SYSTEM`
      },
      {
        id: 1,
        question: `2.	AK630 gun reference supplies are generated in which sub-assembly module ?`,
        options: [`ECU & GCU`, `TU`, `PCU`, `EOD`],
        answer: `ECU & GCU`
      },
      {
        id: 2,
        question: `3. Which PCB/Module in ECU is used for target tracking?`,
        options: [`VIDEO GRAPHICS MODULE`, `VIDEO TRACKING MODULE`, `SYSTEM CONTROLLER PCB`, `SDI-VI MODULE`],
        answer: `VIDEO TRACKING MODULE`
      },
      {
        id: 3,
        question: `4.	How many Servo Drives are used in Pedestal Control Unit? Name them.`,
        options: [`2 DRIVES, AZIMUTH SERVO DRIVE & ELEVATION SERVO DRIVE`, `2 DRIVES, ELEVATION DRIVE & GYRO DRIVE`, `1 DRIVE, AZIMUTH SERVO DRIVE`, `2 DRIVES, ELEVATION SERVO DRIVE AND PARALLEL AXIS DRIVE `],
        answer: `2 DRIVES, AZIMUTH SERVO DRIVE & ELEVATION SERVO DRIVE`
      },
      {
        id: 4,
        question: `5.	Which PCBs in ECU are used for controlling the AK630 Gun Mounts?`,
        options: [`SYSTEM CONTROLLER PCB`, `EXT-ANGLE I/F 76 PCB`, `AK630 CNTL U1 PCB & AK630 DRVR U1 PCB`,`SDI/VIA PCB`],
        answer: `AK630 CNTL U1 PCB & AK630 DRVR U1 PCB`
      },
      {
        id: 5,
        question: `6.	Name any TWO functions available on Joystick/Hand grip.`,
        options: [`FOCUS & ZOOM`, `TVC/IRC`, `LOCK`, `ALL OF THE ABOVE`],
        answer: `ALL OF THE ABOVE`
      },
      {
        id: 6,
        question: `7.	Which PCB/Module in Gun Control Unit (GCU) is used for interfacing Target Designator Sight (TDS)?`,
        options: [`EXT DISCRETE I/F 630`, `TDS CONTROLLER PCB`, `TDS INTERFACE PCB`, `RELAY CARD`],
        answer: `TDS INTERFACE PCB`
      },
      {
        id: 7,
        question: `8.	What are the gun signal switching cards between ECU and GCU systems called?`,
        options: [`RELAY CARD`, `SYSTEM CONTROLLER-ECU`, `AK-630 DRVR U1`, `EXT ANGLE I/F-630 & EXT DISCRETE I/F-630`],
        answer: `EXT ANGLE I/F-630 & EXT DISCRETE I/F-630`
      },
      {
        id: 8,
        question: `9. What is the main function of Filter Unit in ECU & GCU?`,
        options: [`Accept and filter input from ECU & GCU cabinet `, `Reject the faulty input and high currents`, `Accept and filter the three I/P powersupply and provide it to XFMR contactor assy`, `Filter and controlling the input  from ship supply`],
        answer: `Accept and filter the three I/P powersupply and provide it to XFMR contactor assy`
      },
      {
        id: 9,
        question: `10. How many power supply units are there in ECU? Name them.`,
        options: [`2 power supply units, PSU1& PSU2 `, `3 power supply units, PSU1,PSU2 & PSU3`, `3 power supply units, PSU1, PCU2 & PCU4`, `2 power supply units, PS1 & PS2`],
        answer: `3 power supply units, PSU1,PSU2 & PSU3`
      },
    ]



  },
  {

    id: 1,
    topicName: "Test 2",
    QuizData: [
      {
        id: 0,
        question: `1.	EOD stands for ----? `,
        options: [`ELECTRO OPTICAL DIRECTOR`, `ELECTRONICS OPTICS DOCUMENT`, `ELEVATION OPTICAL DEVICE`, `ELEVATED OCTAL DIRECTOR`],
        answer: `ELECTRO OPTICAL DIRECTOR`
      },
      {
        id: 1,
        question: `2.	What is the waveband for thermal imager?`,
        options: [`2µm-6µm`, `3µm-5µm`, `5µm-7µm`, `2µm-5µm`],
        answer: `3µm-5µm`
      },
      {
        id: 2,
        question: `3. What is the elevation travel limit of EOD?`,
        options: [`+60° to -25°`, `+70° to -30°`, `+85° to -30°`, `+65° to -20°`],
        answer: `+85° to -30°`
      },
      {
        id: 3,
        question: `4.	Motor supply gets cut off when MAS is in _______________________ position.`,
        options: [`SAFE`, `ON`, `ON/OFF`, `NEUTRAL`],
        answer: `SAFE`
      },
      {
        id: 4,
        question: `5. Camera connection box is used for….? OR the function of Camera connection box.`,
        options: [`Provides continuity  to video cable and powersupply of Thermal Imager`, `Provides connectivity to video cable and powersupply of ATVC`, `Gives connectivity to data cable and ethernet of ATVC`, `Provides connectivity to ECU and GCU POWER SUPPLY`],
        answer: `Provides connectivity to video cable and powersupply of ATVC`
      },
      {
        id: 5,
        question: `6.	What is the operating system used in Video Graphics Module ?`,
        options: [`LINUX OS`, `WINDOWS 10 OS`, `WINDOWS XP`, `IOS`],
        answer: `LINUX OS`
      },
      {
        id: 6,
        question: `7.	Name all the sensors housed inside EOD?`,
        options: [`THERMAL IMAGER-TV CAMERA-LASER RANGE FINDER`, `IHEO-TDS-TV CAMERA`, `LASER RANGE FINDER-HOOTER`, `THERMAL IMAGER-TV CAMERA-IHEO`],
        answer: `THERMAL IMAGER-TV CAMERA-LASER RANGE FINDER`
      },
      {
        id: 7,
        question: `8.	Gun Maintenance from GCU is done in which mode of operation? `,
        options: [`Operative Mode`, `Emergency mode`, `Regenerative mode`, `Maintenance mode`],
        answer: `Maintenance mode`
      },
      {
        id: 8,
        question: `9. Name Any THREE external interfaces connected to ECU?`,
        options: [`ESI I/F, GCU I/F & SWITCHING UNIT`, `LADOGA I/F, WSDI I/F & POSI I/F`, `AK 630 I/F, LADOGA I/F &  ETHERNET I/F`, `WSDI I/F,ETHERNET I/F & HOOTER I/F`],
        answer: `LADOGA I/F, WSDI I/F & POSI I/F`
      },
      {
        id: 9,
        question: `10. Name the different MODES of operation available in ECU MMI?.`,
        options: [`2 MODES-COMBAT MODE & MAINTENANCE MODE`, `3 MODES-MAINTENANCE MODE, TRACKING MODE & OPERATIVE MODE`, `2 MODES - SURVEILANCE MODE & CASUALTY MODE`, `3 MODES- OPERATIVE MODE, CASUALTY MODE & SURVEILANCE MODE`],
        answer: `2 MODES-COMBAT MODE & MAINTENANCE MODE`
      },
    ]



  }
  
 
];

export const NewquizDataLynxNGOPV = [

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
        question: `9. The following weapons can be controlled by the LYNX U2 GFCS - NGOPV Class:`,
        options: [`AK176, AK100, AK630`, `AK100, AK176, SRGM`, `SRGM, AK176, AK630`, `SRGM UG, AK630`],
        answer: `SRGM UG, AK630`
      },
      {
        id: 9,
        question: `10. TPC, CWCMs and CMU with FCC are connected to each on`,
        options: [`Ethernet`,`Scramnet`,`Fibre`,`Serial channel`],
        answer: `Ethernet`
      },
      {
        id: 10,
        question: `1. The Chiller unit uses …………………………. for cooling`,
        options: [`Water`, `Distilled water`, `Water-glycol mixture`, `none of the above`],
        answer: `Water-glycol mixture`
      },
    ]



  },
  {

    id: 1,
    topicName: "Test 2",
    QuizData: [
      {
        id: 0,
        question: `1. The TID of the TCC and WCC can be replicated as a fallback option when the TID Ethernet link fails with the system controller`,
        options: [`True`, `False`, `Both `, `None of the above`],
        answer: `True`
      },
      {
        id: 1,
        question: `2. The cabinets can be switched on in local mode for maintenance purposes`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 2,
        question: `3. The CWCMs will be involved in the Advanced Casualty mode for SRGM UG`,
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
        question: `9. The COOLING indication provided on the TCC display refers to the status of`,
        options: [`X-Band Radar`, `Tracker mount`, `TCC`, `Tracker Servo`],
        answer: `X-Band Radar`
      },
      {
        id: 8,
        question: `10. The TX PWR indication provided on the TCC Engagement display indicates`,
        options: [`both SSPAs are working`, `one SSPA is working`, `both SSPAs are faulty`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 9,
        question: `9. ‘FDFL’ stands for `,
        options: [`Fault Diagnostics & Fault Localization`, `Field detection and fault localization`, `Fault Diagnostics & Field Localization`, `None of the above`],
        answer: `Fault Diagnostics & Fault Localization`
      },
      {
        id: 10,
        question: `2. The NOT NORMAL (NN) indication on the TPC, CWCMs  indicates`,
        options: [`Power supply not ok`, `Ethernet link not ok`, `Booting not ok`, `None of these`],
        answer: `Booting not ok`
      },
    ]


  },
  {

    id: 2,
    topicName: "Test 3",
    QuizData: [
      {
        id: 0,
        question: `3. The function of the zero lock of the tracker mount is to :`,
        options: [`Arrest tracker in during transportation`, `Safety for personnel working in tracker mount`, `To know zero position of the axis`,`None of these`],
        answer: `To know zero position of the axis`
      },
      {
        id: 1,
        question: `4. The Man Aloft switch kept at SAFE position prevents`,
        options: [`Movement of the tracker mount`, `Transmission of radar`, `Transmission of LRF`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 2,
        question: `5. OLS refers to`,
        options: [`Off-line status`, `On-line status`, `Operator level status`, `Online system`],
        answer: `On-line status`
      },
      {
        id: 3,
        question: `6. MOP is a tool that can be used for`,
        options: [`Diagnostic checks`, `Operability Test`, `On-line Test`, `All of the above`],
        answer: `All of the above`
      },
      {
        id: 4,
        question: `7. Some of the OB spares supplied need to be programmed before use`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 5,
        question: `8. PMS can be used to simulate external systems like COTs, Wind, etc.`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 6,
        question: `9. The switch for Remote/Local switching on/off of cabinets is provided on its PDU`,
        options: [`True`, `False`, `Both`, `None of the above`],
        answer: `True`
      },
      {
        id: 7,
        question: `10. The following PCB of CMU helps in switching the external system data or the simulated data`,
        options: [`CMU- System Controller`, `Switching I/O`, `CMU-DFC`, `VIA`],
        answer: `CMU-DFC`
      },
      {
        id: 8,
        question: `1. When the WCC operator issues "CAS REQ", the TDS operator has to acknowledge by pressing which button in TDS?`,
        options: [`CAS REQ`, `ON TARGET`, `LRF Fire`, `GUN Fire`],
        answer: `ON TARGET`
      }, 
      {
        id: 9,
        question: `2. Software versions applicable for the LRUs are available in this document`,
        options: [`User Handbook`, `Installation Manual`, `Configuration Baseline document`, `Software User Manual`],
        answer: `Configuration Baseline document`
      },
      {
        id: 10,
        question: `8. When wind simulator is started from PMS, from which console acceptance has to be given?`,
        options: [`TCC`, `WCC`, `PMS`, `None of the above`],
        answer: `WCC`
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
        question: `3. The Alignment Camera for the SRGM UG/AK630  is fitted__________________ , during Fine alignment`,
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
      {
        id: 10,
        question: `3. What is “IHEO “`,
        options: [`Interface Handheld Electro Optic`, `Integrated Handheld Electro Optic`, `Integrated Handbook Electro Optic` ,`None of the above`],
        answer: `Integrated Handheld Electro Optic`
      },
    ]


  },
  {

    id: 4,
    topicName: "Test 5  ",
    QuizData: [
      {
        id: 0,
        question: `4. What does “Z” indicate (out of the X, Y, Z), during parallax measurements/entry?`,
        options: [`Forward distance`, `Sideward distance`, `Height`, `Cross roll`],
        answer: `Height`
      },
      {
        id: 1,
        question: `5. What does yellow colour indicate for the tell backs available on PMS`,
        options: [`OK`, `NOT OK`, `NO INFO`, `Partially Available`],
        answer: `Partially Available`
      },
      {
        id: 2,
        question: `6. “SUM” indicates`,
        options: [`Sort User manual`, `Software User Manual`, `Standardise User Manual`, `None of the above`],
        answer: `Software User Manual`
      },
      {
        id: 3,
        question: `7. In case of CWCMs ‘ZERO MODE’ means`,
        options: [`with ballistics`, `without ballistics`, `Zero commanded angle`, `None of the above`],
        answer: `without ballistics`
      },


    ]
  },

 
];