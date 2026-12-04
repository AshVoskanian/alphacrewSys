import { JobPartTagItem } from './jobs';

export interface Schedule {
  address: string | null;
  companyName: string;
  crewChiefNumber: number;
  crewNotes: string;
  crewNumber: number;
  crews: Array<JobPartCrew>; // თუ გაქვს კონკრეტული ტიპი, ჩაანაცვლე
  hours: number;
  travelHours: number;
  importantNotes: boolean;
  isJobActive: boolean;
  isActive: boolean;
  /** From `schedule/getschedule` — crew edits locked for this shift row. */
  isCrewLocked: boolean;
  isNightShift: boolean;
  isNigthShiftPaid: boolean;
  showNotifications: boolean;
  notificationsLoader: boolean;
  vehicleLoader: boolean;
  activityLoader?: boolean;
  /** True while `Schedule/UpdateJobPartCrewLocker` request is in flight. */
  crewLockLoader?: boolean;
  noteType?: 'job_note' | 'crew_note';
  updateLoading?: boolean;
  isJobScoped?: boolean;
  changed?: boolean;
  jobId: number;
  shiftCount: number;
  notificationCount: number;
  roles: string;
  shiftNumber: number;
  jobNotifications: any[]; // თუ გაქვს კონკრეტული ტიპი, ჩაანაცვლე
  jobPartId: number;
  jobPartTypeId: number;
  jobPartVenueName: string;
  jobPartTypeText: string;
  jobRegionId: number;
  statusId: number;
  ootCost: number;
  notes: string;
  onsiteContact: string;
  onsiteEmail: string;
  onsitePhone: string;
  onsitePhoneSecondary: string;
  postCode: string | null;
  startDate: string;
  endDate: string;
  statusColour: string;
  statusText: string;
  vehicles: Vehicle[]; // თუ გაქვს კონკრეტული ტიპი, ჩაანაცვლე
  venueId: number;
  venueName: string;
  notifications: Array<Notification>;
  jobPartSkills: ScheduleSkills;
  jobPartSkillsWithCount: IYourEntity[];
  editedBy: string;
  lastModified: string;
  messageStatus: number;
  smsStatusColour: string;
  smsStatusTitle: string;
  /** From `GetJobPartCrewAdditionalDetailsSms` — drives crew strength gauge. */
  experienceWeighting?: number;
  icon?:string;
  iconColor?:string;
  confirmed?: string;
  other?: string;
  region?: string;
  total?: string;
  /** From `schedule/getschedule` — part-level tag for this shift row. */
  jobPartTag?: JobPartTagItem | null;
}

export interface IYourEntity {
  count: number;
  createDate: string;
  faIcon: string;
  id: number;
  jobId: number;
  jobPartId: number;
  jobPartStartDate: string;
  description: string;
  skillId: number;
}

export interface TransformedSkill {
  active: any;
  url: any;
  name: string;
  id?: number
}

export interface ScheduleSkills {
  skillDriver: boolean;
  skillForklift: boolean;
  skillIpaf: boolean;
  skillIpaf3b: boolean | null;
  skillSafety: boolean;
  skillConstruction: boolean;
  skillCarpenter: boolean;
  skillLightning: boolean;
  skillSound: boolean;
  skillVideo: boolean;
  skillTfm: boolean;
  skillTelehandler: boolean;
  skillScissorlift: boolean;
  skillCherrypicker: boolean;
  skillFirstAid: boolean;
  skillPasma: boolean;
  skillFollowspot: boolean;
  skillAudioTech: boolean | null;
  skillRoughTerrainForklift: boolean | null;
  skillHealhAndSafety: boolean | null;
  skillWorkingAtHeight: boolean | null;
}

export interface JobPartCrew extends JobPartCrewAdditionalDetail{
  jobId?: number;
  crewId?: number | unknown;
  jobPartCrewId?: number;
  jobPartCrewRoleId?: number;
  jobPartCrewStatusId?: number;
  jobPartId?: number;
  levelCrewingWeighting?: number;
  name?: string;
  email?: string;
  isCheckedForSms?: boolean;
  phoneNumber?: string;
  jobPartCrewStatusColour?: string;
  regionId?: number;
  levelId?: number;
  isActive?: boolean;
  loading?: boolean;
  detailsLoading?: boolean;
  editLoading?: boolean;
}

export interface Crew extends CrewManager {
  crewId: number;
  regionId: number;
  regionText: string;
  levelId: number;
  levelCrewingWeighting: number;
  isFulltime: boolean;
  isChecked?: boolean;
  isAlreadyAssigned?: boolean;
  isCheckedForSMS?: boolean;
  notificationLoading?: boolean;
  detailsLoading?: boolean;
  levelCode: string;
  levelText: string;
  levelShortText: string;
  nameLower?: string;
  name: string;
  skills: string;
  totalHours: number;
  notClashingInfo: {
    unassignedCrewCount: number;
    details: Record<number, number>;
  }
  rating: number;
  warnings: number;
  jobPartCrewId: number;
  jobNotes: string;
  jobPartIds: Array<number>
  crewSkills: CrewSkill[];
}

export interface CrewActionItem {
  text: string;
  action: any;
  color: string;
  id?: number;
  icon: string;
  iconAfter?: string;
  href?: string;
}

export interface JobPartCrewUpdate {
  jobPartCrewId?: number;
  jobPartCrewRoleId?: number;
  jobPartCrewStatusid?: number;
}

export interface JobPartCrewEdit {
  bonus: number | null;
  crewId: number;
  expences: number;
  extraHours: number | null;
  jobPartCrewId: number;
  jobPartCrewRoleId: number;
  jobPartCrewRoleText: string;
  jobPartCrewStatusColourMvc: string;
  jobPartCrewStatusId: number;
  jobPartCrewStatusText: string;
  lastMinuteBonus: number;
  lateShiftCost: number;
  levelShortText: string;
  name: string;
  ootCost: number;
  otherPaymentAdjustment: number;
  otherPaymentAdjustmentTxt: string;
  pay: number;
  pd: number;
  postcode: string;
  sundries: number;
  fuelCost: number;
  transport: number;
  skilledCost: number | null;
  travelHoursCost: number;
  crewNumber: number;
  crewChiefNumber: number;
  crewSkills: CrewSkill[];
  jobPartSkills: CrewSkill[];
  allSkills: CrewSkill[];
  jobPartCrewBuddy: JobPartCrewBuddy
}

export interface JobPartCrewBuddy {
  id: number;
  jobId: number;
  jobPartId: number;
  buddyUp: number;
  buddyDown: number;
  createDate: string;
  userEmail: string;
  isBuddyUp: boolean;
}

export interface CrewSkill {
  pay?: number;
  crewSkillId: number;
  crewSkillText: string;
  crewSkillAbbr: string;
  isPublic: boolean;
  checked?: boolean;
  description: string;
}

export interface Notification {
  jobId: number;
  jobPartId: number;
  status: number;
  sentDate: string;
  sentBy: string;
  cssColour: string;
  statusText: string;
  name: string;
  crewId: number;
}

export interface CrewManager {
  cleintHours: number;
  conflict: number;
  crewHours: number;
  crewID: number;
  cssColour: string | null;
  experienceHours: number;
  holiday: number;
  notificationStatusId: number | null;
  notificationStatusText: string | null;
  rating: number;
  struckOut: number;
  turnedDown: number;
  recommended: boolean;
}

export interface JobPartClashing {
  assignedCrew: number | null;
  bookedCrew: number;
  crewClashingList: CrewClashing[];
  hours: number;
  jobId: number;
  jobPartId: number;
  startDate: string;
  checked: boolean;
  /** When true, part row is locked in crew list (no checkbox). Normalized from API `isCrewLocked` or typo `isCrewBlokced`. */
  isCrewLocked?: boolean;
  /** Present when API returns tag for this part (e.g. `Crew/GetCrewClashing`). */
  jobPartTag?: JobPartTagItem | null;
}

export interface CrewClashing {
  jobPartId: number;
  crewId: number;
  clashing: boolean;
}


export interface Vehicle {
  vehicleText: string;
  icon: string;
  fontAwsome: string;
  clashes: boolean;
  vehicleId: number;
  description: string;
  numberPlate: string;
  loading: boolean;
  active: boolean
}


export interface ScheduleSmsInfo {
  companyName: string;
  venueName: string;
  jobPartVenueName: string;
  address: string;
  postcode: string;
  startDay: string;
  startDate: number;
  startMonth: string;
  startYear: number;
  startTime: string;
  endTime: string;
  vehicles: string;
  crew: string;
  teamLead: string;
  crewChiefs: string;
}

export interface ShiftCrewDetails {
  role: number;
  roleName: string;
  status: number;
  jpStartDateTime: string;
  jpEndDateTime: string;
  startTime: string;
  endTime: string;
  thisJPStart: string;
  jpStart: string;
  startdate: string;
  endDate: string;
  client: string;
  altVenue: string;
  venue: string;
  postCode: string;
  extraHours: number;
  skilledCost: number;
  jobPartId: number;
  bonus: number;
  lastMinuteBonus: number;
  drivingBonus: number;
  otherPaymentAdjustment: number;
  otherPaymentAdjustmentTxt: string;
  updateHistory: string;
  jobPartCrewStatusColourMvc: string;
  jobPartCrewStatusText: string;
  highlight?: boolean;
}

export interface JobMessageStatus {
  jobId: number;
  jobPartId: number;
  messageStatus: number;
  smsStatusColour: string;
  smsStatusTitle: string;
  onsiteContact: string;
  onsiteEmail: string;
  onsitePhone: string;
  onsitePhoneSecondary: string;
  lastModified: string;
  editedBy: string;
  experienceWeighting?: number;
  costWeighting?: number;
}

export interface CrewDetailForShift {
  role: number;
  status: number;
  jpStartDateTime: string;
  jpEndDateTime: string;
  roleName: string;
  startTime: string;
  endTime: string;
  thisJPStart: string;
  jpStart: string;
  startdate: string;
  endDate: string;
  client: string;
  altVenue: string;
  venue: string;
  postCode: string;
  extraHours: number;
  jobPartId: number;
  skilledCost: number;
  bonus: number;
  drivingBonus: number;
  updateHistory: string;
  jobPartCrewStatusColourMvc: string;
  jobPartCrewStatusText: string;
}

export interface BonusResponse {
  pay: number;
  bonus: number;
}

export interface JobPartCrewAdditionalDetail {
  additionalFees?: number;
  buddyDown?: number;
  buddyUp?: number;
  byCrewManager?: number;
  byNotification?: number;
  crewSkillsText?: string;
  warningTitle?: string;
  hours?: number;
  inConflict?: number;
  jobId?: number;
  jobPartCrewId?: number;
  jobPartLateChange?: number;
  lateChange?: boolean;
  onHoliday?: number;
  onWarnings?: number;
  isOvertime?: number;
  overtime?: string;
}

export interface StatusIcon {
  icon: string;
  color: string;
}

export interface Statistics {
  confirmed?: string;
  other?: string;
  region?: string;
  total?: string;
  startDate?: string;
}

export interface CalendarEventsRequest {
  date: string;
  region: number;
}

export interface CalendarEventDay {
  startDate: string;
  jobs: number;
  hours: number;
  oot: number;
}


