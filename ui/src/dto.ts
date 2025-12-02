import type {
  LanguageLevel,
  Hair,
  LeftOrRight,
  YesOrNo,
  LanguageProficiency,
  Religion,
  Gender,
  MaritalStatus,
  Qualification,
} from '~/enums'

// Main Student Interface
interface Student<T extends BaseProfile = Profile> {
  ssoId: string
  instance: string
  profile: T
  createdAt: string
  updatedAt: string
  id: string
  acc: Account
}

interface Certificate {
  name: string
  path: string
  certificateUrl: string
}

interface Account {
  id: string
  username: string
  email: string
  no_telp: string
  instansi: string[]
  pre_role: string
  meta_properties: Record<string, unknown>
  created_at: string
  updated_at: string
  deleted_at: string | null
  ssoId: string
  roles: Role[]
}

interface Role {
  id: string
  name: string
  appType: string
  createdAt: string
  updatedAt: string
  permissions: Permission[]
}

interface Permission {
  id: string
  name: string
  appType: string
  category: string
  createdAt: string
  updatedAt: string
  restrict: {
    permissions: string[]
  }
}

// Common Types
interface Address {
  address: string
  phoneNumber: string
}

interface Room {
  id: number
  name: string | null
  inventoryMaster: {
    id: number | null
    name: string | null
  }
}

// Room can also be just a number (ID) in list responses
type RoomValue = Room | number

interface Domicile {
  city: string
  province: string
}

interface History {
  type: string
  name: string
  address: string
  phoneNumber: string
}

interface LanguageSurvey {
  languageName: string
  status: LanguageLevel
}

interface CourseSurvey {
  place: string
  fromYear: string
  untilYear: string
  numberOfYears: number
  level: string
}

interface CourseHistory {
  place: string
  fromYear: string
  untilYear: string
}

interface EntranceExamSurvey {
  courseName: string
  year: string // ISO
  accepted: string
}

interface EducationAssignmentSurvey {
  taskName: string
  year: string // ISO
  country: string
}

// DIKLN Specific Types
interface DiklnClassType {
  name: string
  classRank: {
    name: string
    weight: number
  }
}

interface HigherEducation {
  degrees: string
  graduationYear: string
  schoolName: string
  faculty: string
  major: string
}

interface LangCourseIntention {
  id: number
  name: string
  type: string
}

interface CourseIntention {
  id: number
  batchName: string
  parentCourse: {
    id: number
    name: string
  }
}

// LangCourseIntention and CourseIntention can also be just numbers (IDs) in some responses
type LangCourseIntentionValue = LangCourseIntention | number
type CourseIntentionValue = CourseIntention | number

interface Destination {
  from: string
  to: string
}

interface DiklnProfile {
  registrationNumber: string
  classType: DiklnClassType
  position: string
  workUnit: string
  organizationUnit: string
  instansi: string
  phoneNumber: string
  clothesSize: string
  higherEducation: HigherEducation
  militaryEducation: string
  educationAssignmentSurvey: EducationAssignmentSurvey[]
  domicile: Domicile
  histories: History[]
  languageSurvey: LanguageSurvey[]
  langCourseIntention: LangCourseIntentionValue
  courseIntention: CourseIntentionValue
  courseSurvey: CourseSurvey[]
  courseReasons: string
  courseHistories: CourseHistory[]
  entranceExamSurvey: EntranceExamSurvey[]
  destination: Destination
}

// Nasional Specific Types
interface NasionalClassType {
  name: string
  classRank: {
    name: string
    weight: number
  }
}

interface NasionalProfile {
  registrationNumber: string
  classType: NasionalClassType
  position: string
  workUnit: string
  organizationUnit: string
  instansi: string
  phoneNumber: string
  clothesSize?: string
  higherEducation?: HigherEducation
  militaryEducation?: string
  educationAssignmentSurvey: EducationAssignmentSurvey[]
  domicile?: Domicile
  histories: History[]
  languageSurvey: LanguageSurvey[]
  langCourseIntention: LangCourseIntentionValue
  courseIntention: CourseIntentionValue
  courseSurvey: CourseSurvey[]
  courseReasons?: string
  courseHistories: CourseHistory[]
  entranceExamSurvey: EntranceExamSurvey[]
}

// Internasional Specific Types
interface NamePrefer {
  fullName: string
  nameInOfficialCorrespondence: string
  nameAtSocialGathering: string
  nickname: string
}

interface Position {
  presentPosition: string
  dateAssumedPosition: string
  militaryAddress: string
}

interface FacialHairItem {
  name: keyof typeof Hair
  status: boolean
}

interface WritingHandItem {
  name: keyof typeof LeftOrRight
  status: boolean
}

interface PhysicalDesc {
  facialHair: FacialHairItem[]
  teeth: keyof typeof YesOrNo
  glasses: keyof typeof YesOrNo
  eyesColor: string
  hairColor: string
  writingHand: WritingHandItem[]
}

interface PhysicalSize {
  height: number
  weight: number
  build: string
}

interface Preferences {
  favFood: string
  favDrink: string
  favSport: string
  favMusic: string
  favEntertainment: string
  other: string
}

interface HighestEducation {
  education: string
  location: string
  schoolName: string
  year: string // ISO
}

interface PassportVisa {
  dateIssued: string
  expiryDate: string
}

interface Proficiency {
  name: keyof typeof LanguageProficiency
  status: boolean
}

interface LangProficiency {
  name: string
  proficiencies: Proficiency[]
}

interface MilitaryService {
  year: string // ISO
  rank: string
  position: string
  unitLocation: string
}

interface Award {
  name: string
}

interface Spouse {
  fullName: string
  nickname: string
  dateOfBirth: string
  placeOfBirth: string
  citizenship: string
  nationality: string
  religion: keyof typeof Religion
  educationalBackground: string
}

interface Children {
  name: string
  sex: keyof typeof Gender
  dateOfBirth: string
}

interface HealthInsurence {
  name: string
  location: string
}

interface InternasionalProfile {
  rank: string
  serviceNum: string
  workUnit: string
  unit: string
  stateOfOrigin: string
  nationality: string
  passportNum: string
  service: string
  maritalStatus: keyof typeof MaritalStatus
  qualification: keyof typeof Qualification
  nameOfCountry: string
  dateOfReport: string
  namePrefer: NamePrefer
  dateOfRank: string
  position: Position
  branchArmedService: string
  branchService: string
  citizenship: string
  ethnicGroup: string
  titles: string
  rankOffice: string
  highOrderDec: string
  physicalDesc: PhysicalDesc
  physicalSize: PhysicalSize
  preferences: Preferences
  highestEducation: HighestEducation
  publishedWorks: string
  passportVisa: PassportVisa
  langProficiency: LangProficiency[]
  militaryService: MilitaryService[]
  awards: Award[]
  spouse: Spouse
  childrens: Children[]
  healthInsurence: HealthInsurence
  desease: string
}

// Base Profile Interface
interface BaseProfile {
  fullName: string
  dateOfBirth: string
  placeOfBirth: string
  gender: keyof typeof Gender
  religion: keyof typeof Religion
  officeAddress: Address
  homeAddress: Address
  room: Room
  verifState: string
  studentStatus?: string
  authorId: string
  studentId?: string
  avatar?: string | null
  typeAcc: string
  createdAt: string
  updatedAt: string
  certificates: Certificate[]
  avatarUrl: string | null
  authorName: string | null
  isMaried: boolean
  hasFamily: boolean
  hasCourseHistories: boolean
  hasCourseSurvey: boolean
  age: number
}

// Profile with conditional types based on profileType
type ProfileDIKLN = BaseProfile & {
  profileType: 'DIKLN'
  dikln: DiklnProfile
}

type ProfileNational = BaseProfile & {
  profileType: 'Nasional'
  nasional: NasionalProfile
}

type ProfileInternational = BaseProfile & {
  profileType: 'Internasional'
  internasional: InternasionalProfile
}

// Profile for Superadmin or other accounts without specific profile type
type ProfileGeneric = BaseProfile & {
  profileType?: undefined
}

type Profile = ProfileDIKLN | ProfileNational | ProfileInternational | ProfileGeneric

export type {
  Student,
  Profile,
  ProfileDIKLN,
  ProfileNational,
  ProfileInternational,
  ProfileGeneric,
  DiklnProfile,
  NasionalProfile,
  InternasionalProfile,
  BaseProfile,
  Address,
  Room,
  RoomValue,
  Domicile,
  History,
  LanguageSurvey,
  CourseSurvey,
  CourseHistory,
  EntranceExamSurvey,
  EducationAssignmentSurvey,
  HigherEducation,
  LangCourseIntention,
  LangCourseIntentionValue,
  CourseIntention,
  CourseIntentionValue,
  Destination,
  NamePrefer,
  Position,
  PhysicalDesc,
  PhysicalSize,
  Preferences,
  HighestEducation,
  PassportVisa,
  LangProficiency,
  MilitaryService,
  Award,
  Spouse,
  Children,
  HealthInsurence,
  Account,
  Role,
  Permission,
  Certificate,
}
