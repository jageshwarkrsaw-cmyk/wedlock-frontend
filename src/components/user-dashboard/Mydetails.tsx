import { useState, useEffect } from "react";
import PhotoGallery from "../photos/PhotoGallery";
import ManagePhotosModal from "../photos/ManagePhotosModal";
import { Gauge, gaugeClasses } from "@mui/x-charts/Gauge";
import { FaEdit } from "react-icons/fa";
// import { Link } from "react-router-dom";
import { Switch } from "antd";
// import { Modal, Select } from "antd"; // needed for the gender edit (currently disabled)
import { CiMap } from "react-icons/ci";
import { IoLanguage } from "react-icons/io5";
// import {setNotificationData} from "../../Redux/Reducers/user.reducer";
import { FaSmoking } from "react-icons/fa";
// import { useDispatch } from "react-redux";
import { FaWineGlassAlt } from "react-icons/fa";
import Loading from "../Loading";
import { FaUserGraduate } from "react-icons/fa";
import { useMyDetailsQuery, useGetProfilePercentageQuery, useRemoveSensitiveInformationMutation } from "../../Redux/Api/profile.api";
import { useDispatch } from "react-redux";
import "../../font.css";
import ReligiouModel from "../user-dashboard-model/ReligiousModel";
import FamilyModel from "../user-dashboard-model/FamilyModel";
import PersonalBagroundModal from "../user-dashboard-model/PersonalBagroundModal";
import EducationFinancialModal from "../user-dashboard-model/EducationFinancialModal";
import LocationBackgroundModal from "../user-dashboard-model/LocationBackgroundModal";
import { RootState } from "./../../Redux/store";
import { useToggleMutation } from "../../Redux/Api/toggle.api"
import { toast } from "sonner";
// import { RiUserSharedLine } from "react-icons/ri";
import { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { useSelector } from "react-redux";
import { setMyDetails } from "../../Redux/Reducers/user.reducer";
import { updateProfile } from "firebase/auth";
import { auth } from "../../../utils/firebaseConfig";
import ContactNumberView from "./ContactNumberView";
import { useGetPreferencesQuery } from "../../Redux/Api/preferences.api";
import PartnerPreferenceModal from "../user-dashboard-model/PartnerPreferenceModal";
import InterestHobbiesModal from "../user-dashboard-model/InterestHobbiesModal";
import { useGetMyConnectionsQuery, useGetSentConnectionRequestsQuery } from "../../Redux/Api/connection.api";
import MyConnectionsModal from "../user-dashboard-model/MyConnectionsModal";
import SentRequestsModal from "../user-dashboard-model/SentRequestsModal";
import { useGetBillingInfoQuery } from "../../Redux/Api/billing.api";
import { Button } from "@mui/material";
const MyDetails = () => {
const dispatch = useDispatch();
const [toggle, { isLoading: isToggleLoading }] = useToggleMutation();
const [removeSensitiveInfo, { isLoading: isRemovingSensitive }] = useRemoveSensitiveInformationMutation();
const { user, myDetails } = useSelector((state: RootState) => state.userReducer);
console.log("my details are", myDetails)
const [isPersonalDetails, setIsPersonalDetails] = useState(false);
const [isReligiousDetails, setIsReligiousDetails] = useState(false);
const [isFamilyDetails, setIsFamilyDetails] = useState(false);
const [isEducationFinancial, setIsEducationFinancial] = useState(false);
const [isLocationBackground, setIsLocationBackground] = useState(false);
const [isConnectionsModalVisible, setIsConnectionsModalVisible] = useState(false);
const [isSentRequestsModalVisible, setIsSentRequestsModalVisible] = useState(false);
const [advertisingConsent, setAdvertisingConsent] = useState(() => {
  return localStorage.getItem("wedlock_advertising_consent") === "true";
});

const handleAdvertisingToggle = (checked: boolean) => {
  setAdvertisingConsent(checked);
  localStorage.setItem("wedlock_advertising_consent", checked ? "true" : "false");
  toast.success(
    checked
      ? "Permission granted: Wedlock may use your profile photo and story in advertising."
      : "Permission withdrawn: Wedlock will not use your profile photo or story in advertising."
  );
};
console.log(myDetails?.toggleStatus);
useEffect(() => {
if (myDetails?.toggleStatus) {
setIsPersonalDetails(myDetails.toggleStatus.personal_details);
setIsReligiousDetails(myDetails.toggleStatus.religious_details);
setIsFamilyDetails(myDetails.toggleStatus.family_details);
setIsEducationFinancial(myDetails.toggleStatus.education_and_financial_details);
setIsLocationBackground(myDetails.toggleStatus.location_details);
}
}, [myDetails]); // Runs whenever `myDetails` updates
const [Percentage, setProfilePercentage] = useState(0);
const [managePhotosOpen, setManagePhotosOpen] = useState(false);
const [hobbiesModalOpen, setHobbiesModalOpen] = useState(false);
// const [genderModalOpen, setGenderModalOpen] = useState(false);
// const [newGender, setNewGender] = useState<string>("Man");
// const [updateGender, { isLoading: isGenderSaving }] = useUpdateGenderMutation();
const { data: myDetailsData, isLoading: isLoading, refetch: refetchMyDetails } = useMyDetailsQuery
<any>
();
useEffect(() => {
if (myDetailsData) {
dispatch(setMyDetails(myDetailsData?.data[0]));
}
}, [myDetailsData, dispatch]);
const [isExclusive, setIsExclusive] = useState(false);
useEffect(() => {
const isExclusive = localStorage.getItem("isExclusive");
if (isExclusive === "true" || user?.usertype === "Exclusive") {
setIsExclusive(true);
}
[];
});
const TogglePersonalDetails = async () => {
const newStatus = !isPersonalDetails; // Determine new status
setIsPersonalDetails(newStatus);
try {
const response = await toggle({
section: "personal_details",
status: newStatus,
});
if (response.error) {
const errorData = response.error as FetchBaseQueryError & { data: { message: string } };
toast.error(errorData.data.message);
return;
}
toast.success(
newStatus ? " Personal Background is now visible." : "Personal Background is now hidden."
);
} catch (error) {
toast.error("Failed to update Personal Background visibility.");
}
};
const ToggleReligiousDetails = async () => {
const newStatus = !isReligiousDetails; // Determine new status
setIsReligiousDetails(newStatus);
try {
const response = await toggle({
section: "religious_details",
status: newStatus,
});
if (response.error) {
const errorData = response.error as FetchBaseQueryError & { data: { message: string } };
toast.error(errorData.data.message);
return;
}
toast.success(
newStatus ? "Religious Background is now visible." : "Religious Background is now hidden."
);
} catch (error) {
toast.error("Failed to update Religious Background visibility.");
}
};
const ToggleFamilyDetails = async () => {
const newStatus = !isFamilyDetails; // Determine new status
setIsFamilyDetails(newStatus);
try {
const response = await toggle({
section: "family_details",
status: newStatus,
});
if (response.error) {
const errorData = response.error as FetchBaseQueryError & { data: { message: string } };
toast.error(errorData.data.message);
return;
}
toast.success(
newStatus ? "Family Background is now visible." : "Family Background is now hidden."
);
} catch (error) {
toast.error("Failed to update Family Background visibility.");
}
};
const ToggleEducationFinancial = async () => {
const newStatus = !isEducationFinancial; // Determine new status
setIsEducationFinancial(newStatus);
try {
const response = await toggle({
section: "education_and_financial_details",
status: newStatus,
});
if (response.error) {
const errorData = response.error as FetchBaseQueryError & { data: { message: string } };
toast.error(errorData.data.message);
return;
}
toast.success(
newStatus ? "Education Financial Background is now visible." : "Education Financial Background is now hidden."
);
} catch (error) {
toast.error("Failed to update Education Financial Background visibility.");
}
};
const ToggleLocationBackground = async () => {
const newStatus = !isLocationBackground; // Determine new status
setIsLocationBackground(newStatus);
try {
const response = await toggle({
section: "location_details",
status: newStatus,
});
if (response.error) {
const errorData = response.error as FetchBaseQueryError & { data: { message: string } };
toast.error(errorData.data.message);
return;
}
toast.success(
newStatus ? " Location Background is now visible. " : "Location Background is now hidden."
);
} catch (error) {
toast.error(
"Failed to update Location Background visibility."
)
}
};
const { data: profileData, isLoading: isprofileDataLoading, refetch } = useGetProfilePercentageQuery();
useEffect(() => {
const notificationData = {
userId: user?.userId,
profileImage: myDetails?.profileImage[0],
name: `${myDetails?.basic_and_lifestyle?.firstName} ${myDetails?.basic_and_lifestyle?.lastName}`,
fcmToken: myDetails?.fcmToken,
};
if (myDetails) {
localStorage.setItem("notificationData", JSON.stringify(notificationData));
}
}, [myDetails]);
const [religiousModelOpen, setReligiousModelOpen] = useState(false);
const [familyModelOpen, setFamilyModelOpen] = useState(false);
const [personalBagroundModalOpen, setPersonalBagroundModalOpen] =
useState(false);
const [educationFinancialModalOpen, setEducationFinancialModalOpen] =
useState(false);
const [locationBackgroundModalOpen, setLocationBackgroundModalOpen] =
useState(false);
const [partnerPreferenceModalOpen, setPartnerPreferenceModalOpen] = useState(false);
const openReligiousModel = () => {
setReligiousModelOpen(true);
refetch();
};
const closeReligiousModel = () => {
setReligiousModelOpen(false);
refetch();
};
const openFamilyModel = () => {
setFamilyModelOpen(true);
refetch();
};
const closeFamilyModel = () => {
setFamilyModelOpen(false);
refetch();
};
const openPersonalBagroundModal = () => {
setPersonalBagroundModalOpen(true);
refetch();
};
const closePersonalBagroundModal = () => {
setPersonalBagroundModalOpen(false);
refetch();
};
const openEducationFinancialModal = () => {
setEducationFinancialModalOpen(true);
refetch();
};
const closeEducationFinancialModal = () => {
setEducationFinancialModalOpen(false);
refetch();
};
const openLocationBackgroundModal = () => {
setLocationBackgroundModalOpen(true);
refetch();
};
const closeLocationBackgroundModal = () => {
setLocationBackgroundModalOpen(false);
refetch();
};
const openPartnerPreferenceModal = () => {
setPartnerPreferenceModalOpen(true);
};
const closePartnerPreferenceModal = () => {
setPartnerPreferenceModalOpen(false);
};
// const openInterestHobbiesModal = () => {
//   setInterestHobbiesModalOpen(true);
// };
// const closeInterestHobbiesModal = () => {
//   setInterestHobbiesModalOpen(false);
// };
// const openLifestyleModel = () => {
//   setLifestyleModelOpen(true);
//   refetch();
// };
// const closeLifestyleModel = () => {
//   setLifestyleModelOpen(false);
//   refetch();
// };
useEffect(() => {
if (profileData && profileData.percentage) {
setProfilePercentage(profileData.percentage);
}
}, [profileData, refetch]);
const capitalize = (str: string | undefined) =>
str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : "";
// After user signs up or logs in
if (auth.currentUser) {
updateProfile(auth.currentUser, {
displayName: myDetails?.basic_and_lifestyle?.firstName,  // set user name
photoURL: myDetails?.profileImage[0],// set profile pic
});
// console.log("name and photoUrl are", myDetails?.basic_and_lifestyle?.firstName, myDetails?.profileImage[0]);
}
const { data: preferencesData, isLoading: isPreferencesLoading } = useGetPreferencesQuery();
const { data: connectionsData } = useGetMyConnectionsQuery(undefined);
const { data: sentData } = useGetSentConnectionRequestsQuery(undefined);
// @ts-ignore
const connectionsCount = connectionsData?.data?.length || 0;
// @ts-ignore
const sentRequestsCount = sentData?.data?.length || 0;
console.log("preferencesData in Mydetails:", preferencesData);
//Plan detailsk
const { data: billingData } = useGetBillingInfoQuery
<any>
();
console.log("billingData in Mydetails:", billingData);
return (
<div>
   {isLoading || isprofileDataLoading || isPreferencesLoading ? (
   <div className="flex items-center justify-center">
      <Loading />
   </div>
   ) : (
   <div className="min-w-screen flex min-h-screen flex-col gap-4 md:gap-10 lg:flex-row">
      <div className="mb-4 md:mb-0">
         <PhotoGallery images={myDetails?.profileImage} />
         <button
            type="button"
            onClick={() => setManagePhotosOpen(true)}
            className="mt-3 w-full rounded-lg border border-[#007EAF] py-2 font-semibold text-[#007EAF] hover:bg-[#007EAF] hover:text-white"
            >
         Manage photos
         </button>
         <ManagePhotosModal
            isOpen={managePhotosOpen}
            onClose={() => setManagePhotosOpen(false)}
            images={Array.isArray(myDetails?.profileImage) ? myDetails.profileImage : []}
            onSaved={() => { refetchMyDetails(); refetch(); }}
            />
      </div>
      <div className="col-span-1 xl:grid w-full md:col-span-2 gap-10">
         <div className="col-span-1 mb-4 xl:mb-0 rounded-xl bg-white p-6 md:col-span-2   md:w-auto  xl:min-h-[30rem]">
            <div className="flex w-full flex-col  items-center justify-between gap-10 xl:flex-row">
               <div className=" xl:w-[70%] w-full ">
                  <div className="w-full justify-center border-b border-solid border-zinc-300 py-2 text-lg leading-6 tracking-wide text-[#007EAF] max-md:max-w-full max-md:px-5 md:text-xl" style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}>
                     <div>Basic & Lifestyle</div>
                     <div className="flex gap-4 text-cyan-600">
                        {/* 
                        <button
                           className="w-2 text-2xl"
                           onClick={openLifestyleModel}
                           >
                           <FaEdit />
                        </button>
                        */}
                        {/* 
                        <LifestyleModel
                           isVisible={lifestyleModelOpen}
                           onClose={closeLifestyleModel}
                           />
                        <div>
                           <Switch defaultChecked />
                        </div>
                        */}
                     </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap py-6 items-center gap-2.5 self-start text-base font-medium  leading-4 text-slate-900">
                     <div className={`self-stretch text-xl font-bold leading-10 bg ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} lg:text-3xl`}>
                     {`${capitalize(myDetails?.basic_and_lifestyle?.firstName)} ${capitalize(myDetails?.basic_and_lifestyle?.lastName)}`}
                  </div>
                  <div className="my-auto justify-center self-stretch whitespace-nowrap rounded-[100px] bg-orange-100 px-3 py-1.5 text-center capitalize tracking-normal">
                     {myDetails?.basic_and_lifestyle?.gender}
                  </div>
                  {/* Gender edit (disabled for now)
                  <button
                     type="button"
                     aria-label="Change gender"
                     className="text-lg text-[#007EAF]"
                     onClick={() => {
                        const g = String(myDetails?.basic_and_lifestyle?.gender || "").toLowerCase();
                        setNewGender(g === "woman" || g === "female" ? "Woman" : "Man");
                        setGenderModalOpen(true);
                     }}
                     >
                     <FaEdit />
                  </button>
                  <Modal
                     open={genderModalOpen}
                     title="Change gender"
                     okText="Save"
                     confirmLoading={isGenderSaving}
                     onCancel={() => setGenderModalOpen(false)}
                     onOk={async () => {
                        try {
                           await updateGender({ gender: newGender }).unwrap();
                           toast.success("Gender updated successfully");
                           setGenderModalOpen(false);
                           refetchMyDetails();
                        } catch (err: any) {
                           toast.error(err?.data?.message || "Failed to update gender");
                        }
                     }}
                     centered
                     >
                     <Select
                        value={newGender}
                        onChange={setNewGender}
                        style={{ width: "100%" }}
                        options={[
                           { value: "Man", label: "Male" },
                           { value: "Woman", label: "Female" },
                        ]}
                        />
                  </Modal>
                  */}
                  <div className="my-auto justify-center self-stretch whitespace-nowrap rounded-[100px] bg-orange-100 px-3 py-1.5 text-center capitalize tracking-normal">
                     {myDetails?.basic_and_lifestyle?.age}
                  </div>
                  {(() => {
                  const isExpired = Number(billingData?.data?.remainingDays) <= 0 && billingData?.data?.expirationDate !== "N/A";
                  const displayPlan = isExpired ? "Standard" : (billingData?.data?.currentPlan || "Standard");
                  const planColor = displayPlan === "Exclusive" ? "#60457E" : (displayPlan === "Premium" ? "#007eaf" : "#8c8c8c");
                  return (
                  <Button
                  variant="contained"
                  sx={{
                  backgroundColor: planColor,
                  ":hover": { backgroundColor: planColor },
                  borderRadius: "100px",
                  textTransform: "capitalize",
                  boxShadow: "none",
                  fontWeight: "bold",
                  height: "30px",
                  padding: "4px 12px",
                  }}
                  className="my-auto justify-center self-stretch whitespace-nowrap px-3 py-1.5 text-center tracking-normal"
                  >
                  {displayPlan}
                  </Button>
                  );
                  })()}
                  {/* 
                  <div 
                     onClick={() =>
                     setIsConnectionsModalVisible(true)}
                     className="flex items-center gap-1 my-auto justify-center self-stretch cursor-pointer whitespace-nowrap rounded-[100px] bg-blue-100 px-3 py-1.5 text-center capitalize tracking-normal hover:bg-blue-200 transition-colors"
                     >
                     <RiUserSharedLine className="text-blue-600" />
                     <span className="text-blue-600 font-bold">Connections: {connectionsCount}</span>
                  </div>
                  <div 
                     onClick={() =>
                     setIsSentRequestsModalVisible(true)}
                     className="flex items-center gap-1 my-auto justify-center self-stretch cursor-pointer whitespace-nowrap rounded-[100px] bg-purple-100 px-3 py-1.5 text-center capitalize tracking-normal hover:bg-purple-200 transition-colors"
                     >
                     <RiUserSharedLine className="text-purple-600 font-bold" />
                     <span className="text-purple-600 font-bold">Sent Requests: {sentRequestsCount}</span>
                  </div>
                  */}
               </div>
               <div className="flex flex-col rounded-xl bg-cyan-600 bg-opacity-20 px-6 py-3 max-md:max-w-full max-md:px-5">
                  <div className="text-base font-bold leading-6 tracking-wide text-gray-900 text-opacity-90 max-md:max-w-full">
                     About{" "}
                     {capitalize(myDetails?.basic_and_lifestyle?.firstName) +
                     " " +
                     capitalize(myDetails?.basic_and_lifestyle?.lastName)}
                  </div>
                  <div className="mt-4 text-sm leading-7 tracking-wide text-slate-600 max-md:max-w-full md:text-lg">
                     {myDetails?.basic_and_lifestyle?.about}
                  </div>
               </div>
               <div className="mt-4 flex flex-col px-2 max-md:max-w-full max-md:px-5 gap-3">
                  <div className="flex justify-between gap-0 max-md:flex-wrap">
                     <div className="flex-1 text-lg leading-8 tracking-wide text-gray-900 text-opacity-90 max-md:max-w-full">
                        Religion
                     </div>
                     <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-blue-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-blue-600">
                        {myDetails?.basic_and_lifestyle?.religion}
                     </div>
                  </div>
                  <div className="mt-2 flex justify-between gap-0 max-md:flex-wrap">
                     <div className="flex-1 text-lg leading-8 tracking-wide text-gray-900 text-opacity-90 max-md:max-w-full">
                        Marital status
                     </div>
                     <div className="justify-center self-start rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-slate-900">
                        {myDetails?.basic_and_lifestyle?.maritalStatus}
                     </div>
                  </div>
                  <div className="mt-2 flex justify-between gap-0 max-md:flex-wrap">
                     <div className="flex-1 text-lg leading-8 tracking-wide text-gray-900 text-opacity-90 max-md:max-w-full">
                        Posted by{" "}
                     </div>
                     <div className="justify-center self-start rounded-[100px] bg-purple-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
                        {myDetails?.basic_and_lifestyle?.postedBy}
                     </div>
                  </div>
                  <div className="mt-2 flex justify-between gap-0 max-md:flex-wrap">
                     <div className="flex-1 text-lg leading-8 tracking-wide text-slate-900 text-opacity-90 max-md:max-w-full">
                        Phone {" "}
                     </div>
                     <div className="justify-center self-start rounded-[100px] bg-blue-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
                        <ContactNumberView userId={user?.userId} />
                     </div>
                  </div>
               </div>
            </div>
            <div className="min-h-[26rem] h-auto xl:w-[30%] w-auto rounded-lg bg-[#FEE7BD] p-4 pb-6 md:p-5">
               {/* Height grows with the text (a fixed height let the tip overflow the box) */}
               <h2 className="font-[Proxima-Nova-Semibold] text-center mt-2 text-[17px]">Profile Completion Percentage</h2>
               <div className="flex flex-col items-center justify-center p-1">
                  <Gauge
                  width={230}
                  height={150}
                  value={Percentage}
                  startAngle={-90}
                  endAngle={90}
                  text={({ valueMax }) =>
                  `Your profile is ${(Math.round((Percentage / valueMax) * 100)).toFixed(0)}%\n complete`
                  }
                  sx={(theme) => ({
                  [`& .${gaugeClasses.valueText}`]: {
                  fontSize: 16,
                  fontWeight: 'bold',
                  },
                  [`& .${gaugeClasses.valueArc}`]: {
                  fill: `${isExclusive ? '#007eaf' : '#007EAF'}`,
                  },
                  [`& .${gaugeClasses.referenceArc}`]: {
                  fill: theme.palette.text.disabled,
                  },
                  })}
                  />
               </div>
               {/* 
               <p className="text-lg font-[Proxima-Nova-Regular] text-center">
                  Complete at least 50% of your profile to unlock messaging. Our
                  tip: Answer more profile questions.
               </p>
               */}
               <p className="text-base xl:text-lg font-[Proxima-Nova-Regular] text-center mt-6">
                  Complete your profile to improve match quality, increase visibility, and connect with people who share your values, interests, and relationship goals.
               </p>
               {/* 
               <div className="mt-2 text-center text-lg text-[#007EAF] underline">
                  <Link to={"/questions"}>
                  Click to complete profile</Link>
               </div>
               */}
            </div>
         </div>
      </div>
      {/* Family Details */}
      <div className="w-75% mb-4  xl:mb-0 flex flex-col rounded-xl bg-white md:w-auto h-[17rem]">
         {/* 
         <div className="flex flex-col pb-6 bg-white rounded-xl shadow-sm max-md:max-w-full">
            */}
            <div
            className={`w-full justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:max-w-full max-md:px-5 md:text-xl`}
            style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
            >
            <div className="flex items-center justify-between">
               Family Details
               <div className="flex gap-4">
                  <button className="w-2 text-2xl" onClick={openFamilyModel}>
                     <FaEdit />
                  </button>
                  <FamilyModel
                     isVisible={familyModelOpen}
                     onClose={closeFamilyModel}
                     />
                  <div>
                     <Switch checked={isFamilyDetails} onChange={ToggleFamilyDetails} disabled={isToggleLoading} />
                  </div>
               </div>
            </div>
         </div>
         <div className="mb-6  mt-6 flex flex-col px-6 max-md:max-w-full max-md:px-5  md:mb-0">
            <div className="flex  justify-between gap-0 max-md:flex-wrap">
               <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
                  Father occupation
               </div>
               <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-blue-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-blue-600">
                  {myDetails?.family_details?.fatherOccupation}
               </div>
            </div>
            <div className="mt-4 flex justify-between gap-0 max-md:flex-wrap">
               <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
                  Mother occupation
               </div>
               <div className="justify-center self-start rounded-[100px] bg-gray-200 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-slate-900">
                  {myDetails?.family_details?.motherOccupation}
               </div>
            </div>
            <div className="mt-4 flex justify-between gap-0 max-md:flex-wrap">
               <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
                  Number of siblings
               </div>
               <div className="justify-center self-start rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-slate-900">
                  {myDetails?.family_details?.numberOfSiblings}
               </div>
            </div>
            <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
               <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
                  Living with family
               </div>
               <div className="justify-center self-start rounded-[100px] bg-purple-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
                  {myDetails?.family_details?.livingWithFamily}
               </div>
            </div>
            {/* 
         </div>
         */}
      </div>
   </div>
   {/* Personal Background */}
   <div className="row-span-3 lg:row-span-3 mb-4  xl:mb-0 rounded-xl bg-white ">
      <div className="flex flex-col rounded-xl bg-white pb-6 shadow-sm">
         <div
         className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:px-5 md:text-xl`}
         style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
         >
         <div className="flex items-center justify-between">
            Personal Background
            <div className="flex gap-4">
               <button
                  className="w-2 text-2xl"
                  onClick={openPersonalBagroundModal}
                  >
                  <FaEdit />
               </button>
               <PersonalBagroundModal
                  isVisible={personalBagroundModalOpen}
                  onClose={closePersonalBagroundModal}
                  />
               <div>
                  <Switch checked={isPersonalDetails} onChange={TogglePersonalDetails} disabled={isToggleLoading} />
               </div>
            </div>
         </div>
      </div>
      <div className="mt-6 flex flex-col px-6 max-md:px-5 xl:gap-3 ">
         <div className="flex items-center gap-1 whitespace-nowrap">
            <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
            <CiMap />
         </div>
         <div className="text-lg leading-8 text-slate-600 md:text-xl">
            Height
         </div>
      </div>
      <div className={`text-md ml-8 mt-2 justify-center self-start rounded-[100px] bg-blue-50 px-3 py-1.5 text-center font-medium capitalize leading-7 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:ml-2.5 md:text-md`}>
      {myDetails?.personal_background?.height}
   </div>
   <div className="mt-6 flex items-center gap-1 whitespace-nowrap">
      <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
      <CiMap />
   </div>
   <div className="text-lg leading-8 tracking-wide text-slate-600 md:text-xl">
      Weight
   </div>
</div>
<div className={`text-md ml-8 mt-2 justify-center self-start rounded-[100px] bg-blue-50 px-3 py-1.5 text-center font-medium capitalize leading-7 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:ml-2.5 md:text-md`}>
{myDetails?.personal_background?.weight}
</div>
<div className="mt-6 flex items-center gap-1">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   <CiMap />
</div>
<div className="text-lg leading-8 tracking-wide text-slate-600 md:text-xl">
   Body type
</div>
</div>
<div className={`text-md ml-8 mt-2 justify-center self-start rounded-[100px] bg-blue-50 px-3 py-1.5 text-center font-medium capitalize leading-7 text-[#007EAF] max-md:ml-2.5 md:text-md`}>
{myDetails?.personal_background?.bodyType}
</div>
<div className="mt-6 flex items-center gap-1 whitespace-nowrap text-xl leading-8 tracking-wide text-slate-600">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   <IoLanguage />
</div>
<div className="text-lg leading-8 text-slate-600 md:text-xl">
   Language
</div>
</div>
<div className="text-md ml-8 mt-2 justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center font-medium capitalize leading-7 text-pink-400 max-md:ml-2.5 md:text-md">
   {myDetails?.personal_background?.language}
</div>
<div className="mt-6 flex items-center gap-1 text-xl leading-8 tracking-wide text-slate-600">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   {" "}
   <FaSmoking />
</div>
<div className="text-lg leading-8 text-slate-600 md:text-xl">
   Smoking status
</div>
</div>
<div className="text-md ml-9 mt-2 justify-center self-start rounded-[100px] bg-green-100 px-3 py-1.5 text-center font-medium capitalize leading-7 text-green-700 max-md:ml-2.5 md:text-md">
   {myDetails?.personal_background?.smokingHabbit}
</div>
<div className="mt-6 flex items-center gap-1 text-xl leading-8 tracking-wide text-slate-600">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   {" "}
   <FaWineGlassAlt />
   {" "}
</div>
<div className="text-lg leading-8 text-slate-600 md:text-xl">
   {" "}
   Drinking status
</div>
</div>

<div className="text-md ml-8 mt-2 justify-center self-start whitespace-nowrap rounded-[100px] bg-gray-200 px-3 py-1.5 text-center font-medium capitalize leading-7 text-slate-900 max-md:ml-2.5 md:text-md">
   {myDetails?.personal_background?.drinkingHabbit}
</div>

<div className="mt-6 flex items-center gap-1 whitespace-nowrap">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   <CiMap />
</div>

<div className="text-lg leading-8 tracking-wide text-slate-600 md:text-xl">
   Diet
</div>
</div>
<div className="text-md ml-8 mt-2 justify-center self-start whitespace-nowrap rounded-[100px] bg-gray-200 px-3 py-1.5 text-center font-medium capitalize leading-7 text-slate-900 max-md:ml-2.5 md:text-md">
   {myDetails?.personal_background?.diet}
</div>
<div className="mt-6 flex items-center gap-2 whitespace-nowrap">
   <div className={`text-xl leading-8 ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} md:text-3xl`}>
   <CiMap />
</div>
<div className="text-lg leading-8 tracking-wide text-slate-600 md:text-xl">
   Complexion
</div>
</div>
<div className="text-md ml-8 mt-2 justify-center self-start rounded-[100px] bg-gray-200 px-3 py-1.5 text-center font-medium capitalize leading-7 text-slate-900 max-md:ml-2.5 md:text-md">
   {myDetails?.personal_background?.complexion}
</div>
</div>
</div>
</div>
{/* Religious Background */}
<div className="h-auto mb-4 xl:mb-0 rounded-xl bg-white">
   <div className="flex h-auto flex-col rounded-xl bg-white pb-6 shadow-sm max-md:max-w-full">
      <div
      className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:max-w-full max-md:px-5 md:text-xl`}
      style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
      >
      <div className="flex items-center justify-between">
         Religious Background
         <div className="flex gap-4">
            <button
               className="w-2 text-2xl"
               onClick={openReligiousModel}
               >
               <FaEdit />
            </button>
            <ReligiouModel
               isVisible={religiousModelOpen}
               onClose={closeReligiousModel}
               />
            <div>
               <Switch checked={isReligiousDetails} onChange={ToggleReligiousDetails} disabled={isToggleLoading} />
            </div>
         </div>
      </div>
   </div>
   <div className="mt-6 flex flex-col px-6 max-md:max-w-full max-md:px-5">
      <div className="flex justify-between gap-0 max-md:flex-wrap">
         <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Religion
         </div>
         <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-blue-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-blue-600">
            {myDetails?.religious_background?.religion}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-0 max-md:flex-wrap">
         <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Sub community
         </div>
         <div className="justify-center self-start rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-slate-900">
            {myDetails?.religious_background?.subCommunity}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-0 font-normal max-md:flex-wrap">
         <div className="text-md flex-1 leading-8 tracking-wide text-slate-600 md:text-xl">
            Community
         </div>
         <div className="justify-center self-start rounded-[100px] bg-purple-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
            {myDetails?.religious_background?.community}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-0 font-normal max-md:flex-wrap">
         <div className="text-sm font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Gothra/Gothram 
         </div>
         <div className="justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-pink-400 ">
            {myDetails?.religious_background?.gotra}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
         <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Time of Birth
         </div>
         <div className="justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-pink-400">
            {myDetails?.religious_background?.timeOfBirth}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
         <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Date of Birth
         </div>
         <div className="justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-pink-400">
            {myDetails?.religious_background?.dateOfBirth}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
         <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Place of Birth
         </div>
         <div className="justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-pink-400">
            {myDetails?.religious_background?.placeOfBirth}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap mb-4">
         <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
            Mother Tongue
         </div>
         <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-green-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-green-700">
            {myDetails?.religious_background?.motherTongue}
         </div>
      </div>
      {/* Remove Sensitive Information Section */}
      <div className="mt-6 p-4 rounded-xl border border-red-200 bg-red-50/80 shadow-sm">
        <div className="text-sm font-semibold text-red-900 mb-1">
          Sensitive Information
        </div>
        <p className="text-xs text-red-700 mb-3 leading-relaxed">
          Clears your Religion, Community, Ethnicity, Nationality & Mother Tongue from your profile.
        </p>
        <button
          type="button"
          disabled={isRemovingSensitive}
          onClick={async () => {
            if (window.confirm("Are you sure you want to remove your sensitive information (Religion, Community, Ethnicity, Nationality, Mother Tongue)? This action cannot be undone.")) {
              try {
                await removeSensitiveInfo({ fields: ['religion', 'community', 'ethnicity', 'nationality', 'motherTongue'] }).unwrap();
                toast.success("Sensitive information removed successfully.");
                window.location.reload();
              } catch (err) {
                toast.error("Failed to remove sensitive information.");
              }
            }
          }}
          className="w-full text-sm py-2.5 px-4 rounded-lg bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium transition shadow-sm cursor-pointer disabled:opacity-50"
        >
          {isRemovingSensitive ? "Removing..." : "Remove Sensitive Information"}
        </button>
      </div>
      {/* Advertising & Story Permission (Point 20) */}
      <div className="mt-6 p-4 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="text-sm font-semibold text-gray-900 mb-1 font-Proxima-Nova-SemiBold">
          Advertising & Marketing
        </div>
        <p className="text-xs text-gray-500 mb-3 leading-relaxed font-Proxima-Nova-Regular">
          Separate from terms. You can change or withdraw this permission at any time.
        </p>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={advertisingConsent}
            onChange={(e) => handleAdvertisingToggle(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#007EAF] focus:ring-[#007EAF] cursor-pointer"
          />
          <span className="text-xs md:text-sm text-gray-800 leading-snug font-Proxima-Nova-Regular">
            Wedlock may use my profile photo and story in its own advertising. I can withdraw this at any time.
          </span>
        </label>
      </div>
   </div>
</div>
</div>
{/* Location Background */}
<div className="h-auto py-4  rounded-xl mb-4 xl:mb-0 bg-white">
   <div
   className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:max-w-full max-md:px-5 md:text-xl`}
   style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
   >
   <div className="flex items-center justify-between">
      Location Details
      <div className="flex gap-4">
         <button
            className="w-2 text-2xl"
            onClick={openLocationBackgroundModal}
            >
            <FaEdit />
         </button>
         <LocationBackgroundModal
            isVisible={locationBackgroundModalOpen}
            onClose={closeLocationBackgroundModal}
            />
         <div>
            <Switch checked={isLocationBackground} onChange={ToggleLocationBackground} disabled={isToggleLoading} />
         </div>
      </div>
   </div>
</div>
<div className="mt-6 flex flex-col px-6 max-md:max-w-full max-md:px-5">
   <div className="flex justify-between gap-0 max-md:flex-wrap">
      <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         Country
      </div>
      <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-blue-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-blue-600">
         {myDetails?.location_background?.country}
      </div>
   </div>
   <div className="mt-4 mb-4 flex justify-between gap-0 max-md:flex-wrap">
      <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         State
      </div>
      <div className="justify-center self-start rounded-[100px] bg-purple-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
         {myDetails?.location_background?.state ||
         "Not Specified"}
      </div>
   </div>
   <div className="flex justify-between gap-0 max-md:flex-wrap">
      <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         Current location
      </div>
      <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-blue-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-blue-600">
         {myDetails?.location_background?.currentLocation}
      </div>
   </div>
   <div className="mt-4 flex justify-between gap-0 max-md:flex-wrap">
      <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         City of residence
      </div>
      <div className="justify-center self-start rounded-[100px] bg-purple-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-violet-600">
         {myDetails?.location_background?.cityOfResidence ||
         "Not Specified"}
      </div>
   </div>
   <div className="mt-4 flex justify-between gap-0 max-md:flex-wrap">
      <div className="text-md flex-1 font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         Nationality
      </div>
      <div className="justify-center self-start rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-slate-900">
         {myDetails?.location_background?.nationality}
      </div>
   </div>
   <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
      <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         Citizenship
      </div>
      <div className="justify-center self-start rounded-[100px] bg-pink-50 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-pink-400">
         {myDetails?.location_background?.citizenShip}
      </div>
   </div>
   <div className="mt-4 flex justify-between gap-4 max-md:max-w-full max-md:flex-wrap">
      <div className="text-md font-normal leading-8 tracking-wide text-slate-600 md:text-xl">
         Residency visa status
      </div>
      <div className="justify-center self-start whitespace-nowrap rounded-[100px] bg-green-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-4 tracking-normal text-green-700">
         {myDetails?.location_background?.residencyVisaStatus}
      </div>
   </div>
</div>
</div>
{/* Partner Preferences */}
<div className="h-auto rounded-xl mb-10 overflow-hidden">
   <div className="flex flex-col rounded-xl border border-solid border-gray-200 bg-white pb-6 shadow-sm">
      <div
      className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:px-5 md:text-xl`}
      style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
      >
      <div className="flex items-center justify-between">
         Partner Preferences
         <div className="flex gap-4">
            <button
               className="w-2 text-2xl"
               onClick={openPartnerPreferenceModal}
               >
               <FaEdit />
            </button>
            <PartnerPreferenceModal
               isVisible={partnerPreferenceModalOpen}
               onClose={closePartnerPreferenceModal}
               initialValues={preferencesData?.preferences}
               />
         </div>
      </div>
   </div>

   <div className="mt-6 px-6 max-md:px-5">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-4 xl:gap-x-12 gap-y-6">
{/* Row 1 */}
<div className="border-b border-gray-50 pb-2">
   <div className="text-slate-600 font-medium">Looking For</div>
   <div className="mt-2 justify-center">
      <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.lookingFor || "Not Specified"}
      </span>
   </div>
</div>

<div className="border-b border-gray-50 pb-2">
   <div className="text-slate-600 font-medium">Age Range</div>
   <div className="mt-2 justify-center">
      <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.lookingPartnerAge ? `${preferencesData?.preferences?.lookingPartnerAge} Years` : "Not Specified"}
      </span>
   </div>
</div>
<div className="border-b border-gray-50 pb-2">
   <div className="text-slate-600 font-medium">Wedding Goals</div>
   <div className="mt-2 justify-center">
      <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.weddingGoals || "Not Specified"}
      </span>
   </div>
</div>
{/* Row 2 */}
<div className="border-b border-gray-50 pb-2">
   <div className="text-slate-600 font-medium">Gender</div>
   <div className="mt-2 justify-center">
      <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.gender || "Not Specified"}
      </span>
   </div>
</div>
<div className="border-b border-gray-50 pb-2">
   <div className="text-slate-600 font-medium">Age</div>
   <div className="mt-2 justify-center">
      <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.age ? `${preferencesData?.preferences?.age} Years` : "Not Specified"}
      </span>
   </div>
</div>
         <div className="border-b border-gray-50 pb-2">
            <div className="text-slate-600 font-medium">Living in Australia?</div>
<div className="mt-2 justify-center">
    <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.livingInAustralia || "Not Specified"}
    </span>
  </div>

            
         </div>
         {/* Row 3 */}
         <div className="border-b border-gray-50 pb-2">
            <div className="text-slate-600 font-medium">Horoscope Match</div>
<div className="mt-2 justify-center">
    <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.horoscopeMatch || "Not Specified"}
    </span>
  </div>

            
         </div>
         <div className="border-b border-gray-50 pb-2">
            <div className="text-slate-600 font-medium">Caste/Religion Matter?</div>
<div className="mt-2 justify-center">
    <span className="inline-block max-w-full break-words rounded-2xl bg-gray-200 px-3 py-1.5 text-md">
      {preferencesData?.preferences?.castReligionMatterOrNot || "Not Specified"}
    </span>
  </div>

         </div>
      </div>
   </div>
</div>
</div>

{/* Education & Financial Details */}
<div className="h-auto  rounded-xl">
   <div className="flex flex-col rounded-xl bg-white border border-solid border-gray-200 bg-white pb-6 shadow-sm">
      <div
      className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:px-5 md:text-xl`}
      style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
      >
      <div className="flex items-center justify-between">
         Education & Financial Details
         <div className="flex gap-4">
            <button
               className="w-2 text-2xl"
               onClick={openEducationFinancialModal}
               >
               <FaEdit />
            </button>
            <EducationFinancialModal
               isVisible={educationFinancialModalOpen}
               onClose={closeEducationFinancialModal}
               />
            <div>
               <Switch checked={isEducationFinancial} onChange={ToggleEducationFinancial} disabled={isToggleLoading} />
            </div>
         </div>
      </div>
   </div>
   <div className="mt-6 flex flex-col px-6 max-md:px-5">
      <div className="flex justify-between gap-2 whitespace-nowrap pr-8 max-md:pr-5">
         <div className="text-md flex items-center justify-between gap-2 self-start leading-8 tracking-wide text-slate-600 md:text-xl">
            <span className={`${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'}`}>
            <FaUserGraduate />
            </span>
            <div>Qualification</div>
         </div>
         <div className="justify-center rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-7 text-slate-900 md:text-md">
            {myDetails?.education_and_financial?.qualification}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-2 whitespace-nowrap pr-8 max-md:pr-5">
         <div className="text-md flex items-center justify-between gap-2 self-start leading-8 tracking-wide text-slate-600 md:text-xl">
            <span className={`${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'}`}>
            <FaUserGraduate />
            </span>
            <div>Occupation</div>
         </div>
         <div className="justify-center rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-7 text-slate-900 md:text-md">
            {myDetails?.education_and_financial?.occupation}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-2 whitespace-nowrap pr-8 max-md:pr-5">
         <div className="text-md flex items-center justify-between gap-2 self-start leading-8 tracking-wide text-slate-600 md:text-xl">
            <span className={`${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'}`}>
            <FaUserGraduate />
            </span>
            <div>Working Status</div>
         </div>
         <div className="justify-center rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-7 text-slate-900 md:text-md">
            {({
              selfEmployed: "Self Employed",
              working: "Working",
              unemployed: "Unemployed",
              retired: "Retired",
              others: "Others",
            } as Record<string, string>)[myDetails?.education_and_financial?.workingStatus ?? ""] ||
              myDetails?.education_and_financial?.workingStatus}
         </div>
      </div>
      <div className="mt-4 flex justify-between gap-2 pr-8 max-md:pr-5">
         <div className="text-md flex items-center justify-around gap-2 self-start whitespace-nowrap leading-8 tracking-wide text-slate-600 md:text-xl">
            <span className={`${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'}`}>
            <FaUserGraduate />
            </span>
            <div>Income</div>
         </div>
         <div className="justify-center rounded-[100px] bg-orange-100 px-3 py-1.5 text-center text-base font-medium capitalize leading-7 text-slate-900 md:text-md">
            <span className="">
            {myDetails?.education_and_financial?.income}
            </span>
         </div>
      </div>
   </div>
</div>

{/* Interests & Hobbies section */}
<div className="h-auto rounded-xl mt-10">
   <div className="flex flex-col rounded-xl bg-white border border-solid border-gray-200 bg-white pb-6 shadow-sm">
      <div
      className={`justify-center border-b border-solid border-zinc-300 px-6 py-4 text-lg leading-6 tracking-wide ${isExclusive ? 'text-[#007eaf]' : 'text-[#007EAF]'} max-md:px-5 md:text-xl`}
      style={{ fontFamily: "Proxima-Nova-Bold, sans-serif" }}
      >
      <div className="flex items-center justify-between">
         Interests & Hobbies
         <button
            type="button"
            aria-label="Edit interests and hobbies"
            className="text-xl text-[#007EAF]"
            onClick={() => setHobbiesModalOpen(true)}
            >
            <FaEdit />
         </button>
         <InterestHobbiesModal
            isVisible={hobbiesModalOpen}
            onClose={() => setHobbiesModalOpen(false)}
            initialHobbies={Array.isArray(myDetails?.interest_and_hobbies) ? myDetails.interest_and_hobbies : []}
            onSaved={() => { refetchMyDetails(); }}
            />
      </div>
   </div>
   <div className="flex flex-col px-6 max-md:px-5">
      <div className="mt-4 flex  gap-2.5 whitespace-nowrap  capitalize tracking-wide max-md:pr-5 flex-wrap">
         {myDetails?.interest_and_hobbies?.map(
         (interest: string) => (
         <div
            key={interest}
            className="justify-center rounded-[100px] bg-gray-200 px-3 py-1.5"
            >
            {interest}
         </div>
         )
         )}
      </div>
   </div>
</div>
</div>
</div>


</div>
</div>
)}
<MyConnectionsModal isVisible={isConnectionsModalVisible} onClose={() =>
setIsConnectionsModalVisible(false)} />
<SentRequestsModal isVisible={isSentRequestsModalVisible} onClose={() =>
setIsSentRequestsModalVisible(false)} />
</div>
);
};
export default MyDetails;