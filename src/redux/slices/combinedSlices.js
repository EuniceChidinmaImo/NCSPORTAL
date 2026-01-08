import { combineReducers } from "redux";
import authSlice from "./authSlice";
import usersSlice from "./usersSlice";
import modalSlice from "./modalSlice";
import userMgtUsersSlice from "./userMgtUsersSlice";
import userMgtRoleSlice from "./userMgtRoleSlice";
import toast from "./toastSlice";
import feeMgtSlice from "./feeMgtSlice";
import eventSlice from "./eventSlice";
import examDietPeriodSlice from "./examDietPeriodSlice";
import examCategorySubjectSlice from "./examCategorySubjectSlice";
import examCentreSlice from "./examCentreSlice";
import examResultSlice from "./examResultSlice";
import examTimeTableSlice from "./examTimeTableSlice";
import approvalSettingsSlice from "./approvalSettingsSlice";
import approvalWorkFlowSlice from "./approvalWorkFlowSlice";
import authPermissionsSlice from "./authPermissionsSlice";
import announcementSlice from "./announcementSlice";
import searchFilterSlice from "./searchFilterSlice";
import departmentMgtSlice from "./departmentMgtSlice";
import MyDuesSlice from "./myDuesSlice";
import membershipSlice from "./membershipSlice";
import mailNotificationSlice from "./mailNotificationSlice";
import studentApplicationApprovalSlice from "./studentApplicationApprovalSlice";
import NYSCApplicationApprovalSlice from "./NYSCApplicationApprovalSlice";
import membershipUpgradeSlice from "./membershipUpgradeSlice";
import membershipManagementSlice from "./membershipManagementSlice";
import report2Slice from "./report2Slice";
// import entryQualificationTypeSlice from "./entryQualificationTypeSlice";
import examMgtSlice from "./examMgtSlice";
import dashboardSlice from "./dashboardSlice";
import lookupSlice from "./lookupSlice";
import individualRegistrationSlice from "./individualRegistrationSlice";
import corporateRegistrationSlice from "./corporateRegistrationSlice";
import studentRegistrationSlice from "./studentRegistrationSlice";
import individualApplicationApprovalSlice from "./individualApplicationApprovalSlice";
import corporateApplicationApprovalSlice from "./corporateApplicationApprovalSlice";
import memberSlice from "./memberSlice";
import administratorSlice from "./adminSlice";
import chapterSlice from "./chapterSlice";
import interestGroupSlice from "./interestGroupSlice";
import interestAreaSlice from "./interestAreaSlice";
import feePaymentSlice from "./feePaymentSlice";

const combinedSlices = combineReducers({
  auth: authSlice,
  authPermissions: authPermissionsSlice,
  users: usersSlice,
  modal: modalSlice,
  userMgtUsers: userMgtUsersSlice,
  userMgtRole: userMgtRoleSlice,
  toast: toast,
  examDietPeriod: examDietPeriodSlice,
  examCategorySubject: examCategorySubjectSlice,
  examCentre: examCentreSlice,
  examResult: examResultSlice,
  examTimeTable: examTimeTableSlice,
  approvalSettings: approvalSettingsSlice,
  approvalWorkFlow: approvalWorkFlowSlice,
  announcement: announcementSlice,
  searchFilter: searchFilterSlice,
  feeMgt: feeMgtSlice,
  event: eventSlice,
  departmentMgt: departmentMgtSlice,
  myDues: MyDuesSlice,
  individualRegistration: individualRegistrationSlice,
  membership: membershipSlice,
  studentRegistration: studentRegistrationSlice,
  mailNotification: mailNotificationSlice,
  individualApplicationApproval: individualApplicationApprovalSlice,
  studentApplicationApproval: studentApplicationApprovalSlice,
  NYSCApplicationApproval: NYSCApplicationApprovalSlice,
  corporateRegistration: corporateRegistrationSlice,
  corporateApplicationApproval: corporateApplicationApprovalSlice,
  membershipUpgrade: membershipUpgradeSlice,
  membershipManagement: membershipManagementSlice,
  report2: report2Slice,
  // entryQualificationType: entryQualificationTypeSlice,
  examMgt: examMgtSlice,
  dashboard: dashboardSlice,
  lookup: lookupSlice,
  member: memberSlice,
  administrator: administratorSlice,
  feePayment: feePaymentSlice,
  chapter: chapterSlice,
  interestGroup: interestGroupSlice,
  interestArea: interestAreaSlice,
});

export default combinedSlices;
