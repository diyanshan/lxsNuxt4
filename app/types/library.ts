export type LibraryId = string | number

export interface LibraryFilterOption {
  id: LibraryId
  levelName: string
}

export interface LibraryCategoryData {
  studyPhaseList: LibraryFilterOption[]
  secondCategoryList: LibraryFilterOption[]
  firstCategoryList: LibraryFilterOption[]
}

export interface LibrarySeriesItem {
  id: LibraryId
  lingName: string
  lingIcon?: string | null
  brief?: string | null
  bookLingLocation?: string | null
  lingSynopsisFlag?: boolean | number | null
  videoUrl?: string | null
  accretionUrl?: string | null
  studyPhase?: string | null
  secondCategory?: string | null
  firstCategory?: string | null
  categoryOne?: string | null
  categoryTwo?: string | null
  bookLingSynopsis?: string | null
}

export interface LibrarySeriesListParams {
  pageNum: number
  pageSize: number
  studyPhase: string
  secondCategory: string
  firstCategory: string
}

export interface LibrarySeriesListResult {
  result: LibrarySeriesItem[]
  total: number
  pageNum?: number
  pageSize?: number
}

export interface LibraryGradeOption {
  gradeId: LibraryId
  gradeName: string
}

export interface LibrarySubjectOption {
  subjectId: LibraryId
  subjectName: string
}

export interface LibrarySubjectBySeriesResult {
  lingName?: string
  grade: LibraryGradeOption[]
  subject: LibrarySubjectOption[]
}

export interface LibraryVersionOption {
  id?: LibraryId
  bookVersionId?: LibraryId
  bookVersion: string
}

export interface LibraryBookResource {
  id?: LibraryId
  resourceType?: LibraryId
  resourceTypeName: string
  zipUrl: string
}

export interface LibraryBookItem {
  id: LibraryId
  bookName: string
  viceName?: string | null
  newBookPicUrl?: string | null
  freeImgId?: string | number | null
  previewUrl?: string
  gradeId?: string | number
  gradeName?: string
  subjectId?: string | number
  subjectName?: string
  bookVersionId?: string | number
  bookVersion?: string
  bookIncrementResourceList?: LibraryBookResource[] | null
}

export interface LibraryBookListParams {
  lingId: string
  page: number
  limit: number
  gradeId: string
  subjectId: string
  bookVersionId: string
}

export interface LibraryBookListResult {
  lingName?: string
  result: LibraryBookItem[]
  total: number
  page?: number
  limit?: number
}

export interface LibrarySeriesIntroSection {
  title: string
  content: string
}

export interface LibrarySeriesIntroData {
  id?: LibraryId
  bookSeriesId?: LibraryId
  lingName?: string
  brief?: string | null
  cover?: string
  lingIcon?: string | null
  bookLingLocation?: string | null
  bookLingSynopsis?: string | null
  tags?: string[]
  highlights?: string[]
  sections?: LibrarySeriesIntroSection[]
}

export interface LibraryPreviewImage {
  imgUrl: string
}
