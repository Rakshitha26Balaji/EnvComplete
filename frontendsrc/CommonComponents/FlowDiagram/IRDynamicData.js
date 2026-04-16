export const IRCdynamicData=[
    {
        id:0,
        text:"Is IR Camera powered ON?",
        endText:"No",
        continueText:"Yes",
        endContent:[{
            text:"Switch ON IRC from TID"
        } 
        ],
        children:[
           {
            id:1,
            text:"Is IRC video available at console?",
            endText:"No",
            continueText:"Yes",
            endContent:[{
                text:"Troble Shooting to be carried out for the video signal path from IRC to TCC as per the given connection details"
            }
            ],
            children:[
                {
                    id:2,
                    text:"Is VTM input IRC?",
                    endText:"No",
                    continueText:"Yes",
                    endContent:[{
                        text:"Select VTM video input as TV from TCC-TID"
                    }],
                    children:[


                        {
                            id:3,
                            text:"Is track Inhibit command activated at TCC-TID?",
                            endText:"Yes",
                            continueText:"No",
                            endContent:[{
                                text:"Inactivate the Track Inhibit command on TCC-TID"
                            }],
                            children:[



                                {
                                    id:4,
                                    text:"Is Tracker main mode Maintennace ?",
                                    endText:"Yes",
                                    continueText:"No",
                                    endContent:[{
                                        text:"Exit maintenance mode using MOP by connecting to TPC"
                                    }],
                                    children:[
                                        {
                                            id:5,
                                            text:"Is tracker sub mode SIM?",
                                            endText:"Yes",
                                            continueText:"No",
                                            endContent:[{
                                                text:"select NO SIM under DESIG:SIM"
                                            }],
                                            children:[

                                                {
                                                    id:6,
                                                    text:"Is PAC Simulation Active?",
                                                    endText:"Yes",
                                                    continueText:"No",
                                                    endContent:[{
                                                        text:"Inactivate PAC Simulation [F3:Desig->PAC-> command & Select the Option NONE.]"
                                                    }],
                                                    children:[
                                                        
                                                        {
                                                            id:7,
                                                            text:"Is TVC responds to operator command?",
                                                            endText:"No",
                                                            continueText:"Yes",
                                                            endContent:[{
                                                                text:"Trouble shooting on RS422 serial link between TVC & TPC to be carried out as per given connection details"
                                                            }],
                                                            children:[


                                                                {
                                                                    id:8,
                                                                    text:"Is Tracking possible with only TV sensor?[Disable radar by using Radar Silence in TCC-TID and attempt Tracking]",
                                                                    endText:"Yes",
                                                                    continueText:"No",
                                                                    endContent:[{
                                                                        text:"Cross check the LOST values of XBR and TVC using MOP"
                                                                    }],
                                                                    children:[

                                                                        {
                                                                            id:9,
                                                                            text:"Perform the Detailed OPT Diagonosis using MOP at TPC?",
                                                                            endText:"over",
                                                                            continueText:"over",
                                                                            endContent:[{
                                                                                text:""
                                                                            }],
                                                                            children:[
                                                                                
                                                                            ]
                                                                        }    
                                                                        
                                                                    ]
                                                                }    
                                                                
                                                            ]
                                                        }    
                                                    ]
                                                }    
                                                
                                            ]
                                        }    
                                        
                                    ]
                                }    
                                
                            ]
                        }    
                        
                    ]
                }        
            ]



           }
        ]

    },
    
]

