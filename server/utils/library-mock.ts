interface MockFilterOption {
  id: string
  levelName: string
}

interface MockSeriesItem {
  id: string
  lingName: string
  lingIcon: string
  brief: string
  bookLingLocation: string
  lingSynopsisFlag: boolean
  videoUrl: string
  accretionUrl: string
  studyPhase: string
  secondCategory: string
  firstCategory: string
}

interface MockGradeOption {
  gradeId: string
  gradeName: string
}

interface MockSubjectOption {
  subjectId: string
  subjectName: string
}

interface MockVersionOption {
  id: string
  bookVersion: string
}

interface MockBookResource {
  id: string
  resourceTypeName: string
  zipUrl: string
}

interface MockBookItem {
  id: string
  bookName: string
  newBookPicUrl: string
  freeImgId: string
  previewUrl: string
  gradeId: string
  gradeName: string
  subjectId: string
  subjectName: string
  bookVersionId: string
  bookVersion: string
  bookIncrementResourceList: MockBookResource[]
}

interface MockSeriesIntro {
  bookSeriesId: string
  lingName: string
  brief: string
  cover: string
  bookLingLocation: string
  tags: string[]
  highlights: string[]
  sections: Array<{ title: string, content: string }>
}

const studyPhaseList: MockFilterOption[] = [
  { id: 'primary', levelName: '小学' },
  { id: 'junior', levelName: '初中' },
  { id: 'senior', levelName: '高中' },
]

const secondCategoryList: MockFilterOption[] = [
  { id: 'sync', levelName: '同步教辅' },
  { id: 'topic', levelName: '专题突破' },
  { id: 'exam', levelName: '真题模拟' },
]

const firstCategoryList: MockFilterOption[] = [
  { id: 'brush', levelName: '必刷题' },
  { id: 'paper', levelName: '必刷卷' },
  { id: 'focus', levelName: '教材划重点' },
  { id: 'read', levelName: '阅读写作' },
]

const mockSeriesList: MockSeriesItem[] = [
  {
    id: '10001',
    lingName: '小学必刷题',
    lingIcon: 'https://dummyimage.com/280x380/eaf2ff/155eef.png&text=小学必刷题',
    brief: '聚焦小学核心知识点，适配课堂同步训练、单元练习和阶段检测。',
    bookLingLocation: '小学 · 同步教辅',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'primary',
    secondCategory: 'sync',
    firstCategory: 'brush',
  },
  {
    id: '10002',
    lingName: '初中必刷题',
    lingIcon: 'https://dummyimage.com/280x380/e0f2fe/0284c7.png&text=初中必刷题',
    brief: '覆盖初中主科高频考点，强化题型归纳与解题模型迁移。',
    bookLingLocation: '初中 · 同步教辅',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'junior',
    secondCategory: 'sync',
    firstCategory: 'brush',
  },
  {
    id: '10003',
    lingName: '高中必刷题',
    lingIcon: 'https://dummyimage.com/280x380/dbeafe/1d4ed8.png&text=高中必刷题',
    brief: '围绕新高考能力要求，构建知识-方法-题型一体化训练路径。',
    bookLingLocation: '高中 · 同步教辅',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'senior',
    secondCategory: 'sync',
    firstCategory: 'brush',
  },
  {
    id: '10004',
    lingName: '高考必刷卷 42 套',
    lingIcon: 'https://dummyimage.com/280x380/ede9fe/6d28d9.png&text=高考必刷卷',
    brief: '按全国卷/新高考卷分层设计，兼顾基础巩固与压轴能力提升。',
    bookLingLocation: '高中 · 真题模拟',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'senior',
    secondCategory: 'exam',
    firstCategory: 'paper',
  },
  {
    id: '10005',
    lingName: '教材划重点',
    lingIcon: 'https://dummyimage.com/280x380/ecfeff/0e7490.png&text=教材划重点',
    brief: '回归教材核心语境，梳理概念链路与课堂高频易错点。',
    bookLingLocation: '初中/高中 · 专题突破',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'junior',
    secondCategory: 'topic',
    firstCategory: 'focus',
  },
  {
    id: '10006',
    lingName: '高中进阶英语',
    lingIcon: 'https://dummyimage.com/280x380/fef9c3/a16207.png&text=高中进阶英语',
    brief: '聚焦阅读理解、完形填空和写作能力，提供分层进阶训练。',
    bookLingLocation: '高中 · 专题突破',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'senior',
    secondCategory: 'topic',
    firstCategory: 'read',
  },
  {
    id: '10007',
    lingName: '初中阅读写作',
    lingIcon: 'https://dummyimage.com/280x380/f0fdf4/166534.png&text=初中阅读写作',
    brief: '整合阅读策略与写作表达，覆盖单元任务写作和考试作文。',
    bookLingLocation: '初中 · 专题突破',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'junior',
    secondCategory: 'topic',
    firstCategory: 'read',
  },
  {
    id: '10008',
    lingName: '小学同步阅读',
    lingIcon: 'https://dummyimage.com/280x380/fff7ed/ea580c.png&text=小学同步阅读',
    brief: '配套课堂文本和阅读任务，强化阅读习惯和表达输出。',
    bookLingLocation: '小学 · 同步教辅',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'primary',
    secondCategory: 'sync',
    firstCategory: 'read',
  },
  {
    id: '10009',
    lingName: '中考冲刺卷',
    lingIcon: 'https://dummyimage.com/280x380/fef2f2/b91c1c.png&text=中考冲刺卷',
    brief: '按中考命题方向设计冲刺训练，聚焦压轴题与核心考法。',
    bookLingLocation: '初中 · 真题模拟',
    lingSynopsisFlag: true,
    videoUrl: 'https://www.lxzwedu.com/',
    accretionUrl: 'https://www.stzy.com/',
    studyPhase: 'junior',
    secondCategory: 'exam',
    firstCategory: 'paper',
  },
]

const gradeMapByPhase: Record<string, MockGradeOption[]> = {
  primary: [
    { gradeId: 'p1', gradeName: '一年级' },
    { gradeId: 'p2', gradeName: '二年级' },
    { gradeId: 'p3', gradeName: '三年级' },
    { gradeId: 'p4', gradeName: '四年级' },
    { gradeId: 'p5', gradeName: '五年级' },
    { gradeId: 'p6', gradeName: '六年级' },
  ],
  junior: [
    { gradeId: 'j7', gradeName: '七年级' },
    { gradeId: 'j8', gradeName: '八年级' },
    { gradeId: 'j9', gradeName: '九年级' },
  ],
  senior: [
    { gradeId: 's10', gradeName: '高一' },
    { gradeId: 's11', gradeName: '高二' },
    { gradeId: 's12', gradeName: '高三' },
  ],
}

const subjectMapByPhase: Record<string, MockSubjectOption[]> = {
  primary: [
    { subjectId: 'yw', subjectName: '语文' },
    { subjectId: 'sx', subjectName: '数学' },
    { subjectId: 'yy', subjectName: '英语' },
  ],
  junior: [
    { subjectId: 'yw', subjectName: '语文' },
    { subjectId: 'sx', subjectName: '数学' },
    { subjectId: 'yy', subjectName: '英语' },
    { subjectId: 'wl', subjectName: '物理' },
    { subjectId: 'hx', subjectName: '化学' },
  ],
  senior: [
    { subjectId: 'yw', subjectName: '语文' },
    { subjectId: 'sx', subjectName: '数学' },
    { subjectId: 'yy', subjectName: '英语' },
    { subjectId: 'wl', subjectName: '物理' },
    { subjectId: 'hx', subjectName: '化学' },
    { subjectId: 'sw', subjectName: '生物' },
  ],
}

const versionMapBySeries: Record<string, MockVersionOption[]> = {
  10001: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'bs', bookVersion: '北师版' },
  ],
  10002: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'sj', bookVersion: '苏教版' },
  ],
  10003: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'bs', bookVersion: '北师版' },
    { id: 'sj', bookVersion: '苏教版' },
  ],
  10004: [
    { id: 'qg', bookVersion: '全国卷' },
    { id: 'xg', bookVersion: '新高考卷' },
  ],
  10005: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'sj', bookVersion: '苏教版' },
  ],
  10006: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'wyg', bookVersion: '外研版' },
  ],
  10007: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'sj', bookVersion: '苏教版' },
  ],
  10008: [
    { id: 'rj', bookVersion: '人教版' },
    { id: 'bs', bookVersion: '北师版' },
  ],
  10009: [
    { id: 'jz', bookVersion: '中考通用卷' },
    { id: 'sq', bookVersion: '省区卷' },
  ],
}

function uniqueById<T extends { id: string }>(list: T[]) {
  const map = new Map<string, T>()
  list.forEach((item) => {
    if (!map.has(item.id))
      map.set(item.id, item)
  })
  return Array.from(map.values())
}

function toInt(value: unknown, fallback: number) {
  const n = Number(value)
  if (Number.isFinite(n) && n > 0)
    return Math.floor(n)
  return fallback
}

function createBooksBySeries(series: MockSeriesItem) {
  const grades = gradeMapByPhase[series.studyPhase] || []
  const subjects = subjectMapByPhase[series.studyPhase] || []
  const versions = versionMapBySeries[series.id] || [{ id: 'common', bookVersion: '通用版' }]

  const books: MockBookItem[] = []

  for (let i = 0; i < 18; i++) {
    const grade = grades[i % grades.length] || { gradeId: 'mix', gradeName: '通用年级' }
    const subject = subjects[i % subjects.length] || { subjectId: 'mix', subjectName: '通用学科' }
    const version = versions[i % versions.length] || { id: 'common', bookVersion: '通用版' }

    const id = `${series.id}-${i + 1}`

    books.push({
      id,
      bookName: `${series.lingName} · ${grade.gradeName}${subject.subjectName}（${version.bookVersion}）`,
      newBookPicUrl: series.lingIcon,
      freeImgId: `preview-${id}`,
      previewUrl: 'https://www.lxzwedu.com/',
      gradeId: grade.gradeId,
      gradeName: grade.gradeName,
      subjectId: subject.subjectId,
      subjectName: subject.subjectName,
      bookVersionId: version.id,
      bookVersion: version.bookVersion,
      bookIncrementResourceList: [
        {
          id: `${id}-res-1`,
          resourceTypeName: '配套讲义',
          zipUrl: 'https://www.lxzwedu.com/',
        },
        {
          id: `${id}-res-2`,
          resourceTypeName: '课堂练习',
          zipUrl: 'https://www.lxzwedu.com/',
        },
      ],
    })
  }

  return books
}

const booksBySeries = Object.fromEntries(
  mockSeriesList.map(series => [series.id, createBooksBySeries(series)]),
) as Record<string, MockBookItem[]>

const introBySeries = Object.fromEntries(
  mockSeriesList.map((series) => {
    const intro: MockSeriesIntro = {
      bookSeriesId: series.id,
      lingName: series.lingName,
      brief: series.brief,
      cover: series.lingIcon,
      bookLingLocation: series.bookLingLocation,
      tags: [
        series.bookLingLocation,
        '核心考点',
        '分层训练',
      ],
      highlights: [
        '按学段与题型构建训练节奏，适合课堂同步与阶段复习。',
        '围绕高频考点设计练习结构，便于教师快速布置和讲评。',
        '配套电子资源与方法指引，支持课内外联动学习。',
      ],
      sections: [
        {
          title: '内容结构',
          content: '采用“知识点梳理 + 例题示范 + 分层训练 + 巩固提升”结构，确保教学落地。',
        },
        {
          title: '使用建议',
          content: '建议按周计划搭配课堂进度使用，配合错题复盘和阶段测评提升学习效率。',
        },
      ],
    }

    return [series.id, intro]
  }),
) as Record<string, MockSeriesIntro>

export function getMockLibraryCategory(studyPhase: string) {
  const filteredSeries = studyPhase
    ? mockSeriesList.filter(item => item.studyPhase === studyPhase)
    : mockSeriesList

  const filteredSecondCategoryIds = new Set(filteredSeries.map(item => item.secondCategory))
  const filteredFirstCategoryIds = new Set(filteredSeries.map(item => item.firstCategory))

  return {
    studyPhaseList,
    secondCategoryList: uniqueById(secondCategoryList.filter(item => filteredSecondCategoryIds.has(item.id))),
    firstCategoryList: uniqueById(firstCategoryList.filter(item => filteredFirstCategoryIds.has(item.id))),
  }
}

export function getMockLibrarySeriesList(params: {
  pageNum?: number | string
  pageSize?: number | string
  studyPhase?: string
  secondCategory?: string
  firstCategory?: string
}) {
  const pageNum = toInt(params.pageNum, 1)
  const pageSize = toInt(params.pageSize, 10)

  const studyPhase = String(params.studyPhase || '')
  const secondCategory = String(params.secondCategory || '')
  const firstCategory = String(params.firstCategory || '')

  const filtered = mockSeriesList.filter((item) => {
    if (studyPhase && item.studyPhase !== studyPhase)
      return false

    if (secondCategory && item.secondCategory !== secondCategory)
      return false

    if (firstCategory && item.firstCategory !== firstCategory)
      return false

    return true
  })

  const start = (pageNum - 1) * pageSize
  const result = filtered.slice(start, start + pageSize)

  return {
    result,
    total: filtered.length,
    pageNum,
    pageSize,
  }
}

export function getMockLibrarySubjectBySeries(lingId: string) {
  const series = mockSeriesList.find(item => item.id === lingId)

  if (!series) {
    return {
      lingName: '',
      grade: [],
      subject: [],
    }
  }

  return {
    lingName: series.lingName,
    grade: gradeMapByPhase[series.studyPhase] || [],
    subject: subjectMapByPhase[series.studyPhase] || [],
  }
}

export function getMockLibraryVersion(bookSeriesId: string) {
  return versionMapBySeries[bookSeriesId] || []
}

export function getMockLibraryBookList(params: {
  lingId?: string
  page?: number | string
  limit?: number | string
  gradeId?: string
  subjectId?: string
  bookVersionId?: string
}) {
  const lingId = String(params.lingId || '')
  const page = toInt(params.page, 1)
  const limit = toInt(params.limit, 12)
  const gradeId = String(params.gradeId || '')
  const subjectId = String(params.subjectId || '')
  const bookVersionId = String(params.bookVersionId || '')

  const source = booksBySeries[lingId] || []

  const filtered = source.filter((item) => {
    if (gradeId && item.gradeId !== gradeId)
      return false

    if (subjectId && item.subjectId !== subjectId)
      return false

    if (bookVersionId && item.bookVersionId !== bookVersionId)
      return false

    return true
  })

  const start = (page - 1) * limit
  const result = filtered.slice(start, start + limit)
  const series = mockSeriesList.find(item => item.id === lingId)

  return {
    lingName: series?.lingName || '',
    result,
    total: filtered.length,
    page,
    limit,
  }
}

export function getMockLibrarySeriesIntro(bookSeriesId: string) {
  return introBySeries[bookSeriesId] || null
}
