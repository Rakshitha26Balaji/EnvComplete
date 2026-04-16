//import ExamMainQuizSingle from "../../CommonComponents/CustomQuiz/ExamMainQuiz";
import FireForm from "../../CommonComponents/FireForm/FireForm";
import Dynamicblock from "../../CommonComponents/FlowDiagram/Dynamicblock";
import FileVideoUpload from "../../CommonComponents/FileVideoUpload/FileVideoUpload";
import PeriodicMaintenancePage from "../../Components/MaintenanceComponents/PeriodicMaintenance/PeriodicMaintenancePage";
import OBSpares from "../../Components/MaintenanceComponents/Spares/OBSpares";
import BandDSpares from "../../Components/MaintenanceComponents/Spares/B&DSpares";
// import CommonNodeDisplay from "../../Components/MaintenanceComponents/SBS/CommonNodeDisplay";
import OperationLauncherComponent from "../../Components/Operation/Operation/OperationLauncherComponent";

import MaintenanceLog from "../../Components/MaintenanceComponents/DefectLog/MaintenanceLog";
import FunctionalDefectPage from "../../Components/RepairComponents/FunctionalDefectPage/FunctionalDefectPage";
import BiteReportedDefectPage from "../../Components/RepairComponents/BiteReportedDefect/BiteReportedDefectPage";
import SBSMainNodeLayout from "../../Components/MaintenanceComponents/SSB/SBSMainNodeLayout";
import {ExamQuizHeaderSub} from "../../CommonComponents/CustomQuiz/ExamQuizHeader";

import FHSReports from "../../CommonComponents/Reports/FSHReports";
import UserProfileDetails from "../../CommonComponents/UserProfile/UserProfileDetails";
import ESIInterfaceImage from "../../Components/MaintenanceComponents/ESI/ESIInterfaceImage";
import StaticCoarseAlignmentParallaxMain from "../../Components/MaintenanceComponents/Alignment/Static_Coarse/StaticCoarseAlignmentParallaxMain";
import AlignementFineSensorTMXMain from "../../Components/MaintenanceComponents/Alignment/Dynamic_Fine/AlignementFineSensorTMXMain";
import EONSBSMainNodeLayoutMain from "../../Components/MaintenanceComponents/EONSSB/EONSBSMainNodeLayout";
import LYNXNGOPVSBSMainNodeLayoutMain from "../../Components/MaintenanceComponents/LYNXNGOPVSSB/LYNXNGOPVSBSMainNodeLayoutMain";
import HAMSASBSMainNodeLayoutMain from "../../Components/MaintenanceComponents/HAMSASSB/HAMSASBSMainNodeLayoutMain";

import LYNXNGOPVESIInterfaceImage from "../../Components/MaintenanceComponents/LYNX_NGOPV_ESI/ESIInterfaceImage";

import EONBiteFunctionalDefectPage from "../../Components/RepairComponents/EONBiteReportedDefectPage/EONBiteFunctionalDefectPage";

import HUMSABiteFunctionalDefectPage from "../../Components/RepairComponents/HUMSABiteReportedDefectPage/HUMSABiteFunctionalDefectPage";
import PractiseSSB from "../../Components/MaintenanceComponents/PRACTICESSB/PracticeSSb";
import HAMSAESIInterfaceImage from "../../Components/MaintenanceComponents/HAMSAESI/ESIInterfaceImage";
import BarcodeComponent from "../../MESComponents/Barcode/BarcodeComponent";






export const ComponentData=[
    {
        id:0,
        key:"FireForm",
        component:<FireForm/>
    },
    {
        id:1,
        key:"MCQ",
        component:<ExamQuizHeaderSub type={"1"}/>
    },
    {
        id:2,
        key:"MCQ1",
        component:<FireForm/>
    },
    {
        id:3,
        key:"TroubleShooting",
        component:<Dynamicblock/>
    },
    {
        id:4,
        key:"VideoUpload",
        component:<FileVideoUpload/>
    },
    {
        id:5,
        key:"PeriodicMaintenance",
        component:<PeriodicMaintenancePage/>
    },
    {
        id:6,
        key:"OBSpare",
        component:<OBSpares/>
    },
    {
        id:7,
        key:"BandDSpares",
        component:<BandDSpares/>
    },
    {
        id:8,
        key:"SSB",
        component:<SBSMainNodeLayout/>,
    },
    {
        id:9,
        key:"OperationLauncher",
        component:<OperationLauncherComponent/>
    },
    {
        id:10,
        key:"PeriodicMaintenanceLog",
        component:<MaintenanceLog/>
    },
    {
        id:11,
        key:"FunctionDefectPage",
        component:<FunctionalDefectPage/>
    },
    {
        id:12,
        key:"BiteReportedDefectPage",
        component:<BiteReportedDefectPage/>
    },
    {
        id:13,
        key:"HATSREPORT",
        component:<FHSReports type={"HATSREPORT"} Location={'HATS'}/>
    },
    {
        id:17,
        key:"SATSREPORT",
        component:<FHSReports type={"SATSREPORT"} Location={'SATS'}/>
    },
    {
        id:18,
        key:"UserProfileDetails",
        component:<UserProfileDetails/>
    },  
    {
        id:19,
        key:"ESI",
        component:<ESIInterfaceImage/>
    },
    {
        id:20,
        key:"StaticCoarse",
        component:<StaticCoarseAlignmentParallaxMain/>
    },
    {
        id:21,
        key:"DynamicFine",
        component:<AlignementFineSensorTMXMain/>
    },
    {
        id:22,
        key:"EONSSB",
        component:<EONSBSMainNodeLayoutMain />
    },
    {
        id:27,
        key:"EONBiteReportedDefectPage",
        component:<EONBiteFunctionalDefectPage/>
    },
    {
        id:28,
        key:"EONMCQ",
        component:<ExamQuizHeaderSub />
    },
    {
        id:29,
        key:"LYNXNGOPVSSB",
        component:<LYNXNGOPVSBSMainNodeLayoutMain/>
    },
    {
        id:30,
        key:"LYNXNGOPVESI",
        component:<LYNXNGOPVESIInterfaceImage/>
    },
    {
        id:31,
        key:"HAMSASSB",
        component:<HAMSASBSMainNodeLayoutMain/>
        
    },
    {
        id:32,
        key:"PractiseSSB",
        component:<PractiseSSB/>
    },
    {
        id:33,
        key:"HUMSABiteFunctionalDefectPage",
        component:<HUMSABiteFunctionalDefectPage/>

    },
    {
        id:34,
        key:"HAMSAESI",
        component:<HAMSAESIInterfaceImage/>
        
    },
    {
        id:35,
        key:"BARCODE",
        component:<BarcodeComponent/>

    }

    

]