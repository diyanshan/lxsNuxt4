export type LegacyHttpMethod = 'GET' | 'POST'

export type LegacyModuleKey =
  | 'home'
  | 'library'
  | 'platform'
  | 'online'
  | 'teacher'
  | 'user'
  | 'aboutUs'
  | 'joinUs'
  | 'app'

export interface LegacyApiItem {
  key: string
  module: LegacyModuleKey
  name: string
  method: LegacyHttpMethod
  path: string
  description: string
}

export interface LegacyRouteItem {
  key: string
  module: LegacyModuleKey
  path: string
  title: string
  description: string
  apiKeys: string[]
  relatedRouteKeys?: string[]
}

export const legacyModuleLabels: Record<LegacyModuleKey, string> = {
  home: '首页',
  library: '图书资源',
  platform: '购书平台',
  online: '在线教育',
  teacher: '名师教研',
  user: '用户中心',
  aboutUs: '关于我们',
  joinUs: '加入我们',
  app: '系统公共',
}

export const legacyApiItems: LegacyApiItem[] = [
  { key: 'findButtonList', module: 'home', name: '图书资源分类按钮', method: 'GET', path: '/book/findButtonList', description: '首页图书资源按钮数据' },
  { key: 'getBookSeriesListByActivityId', module: 'home', name: '教研样书书系', method: 'GET', path: '/styleBook/getBookSeriesListByActivityId/:activityId', description: '活动下书系分类' },
  { key: 'applyStyleBookCheck', module: 'home', name: '申请样书校验', method: 'POST', path: '/user/applyStyleBookCheck', description: '立即申请前校验' },
  { key: 'popularBookList', module: 'home', name: '热销图书', method: 'GET', path: '/book/PopularBookList', description: '首页热销图书' },
  { key: 'recInfo', module: 'home', name: '集团动态', method: 'GET', path: '/information/recInfo', description: '首页推荐资讯' },

  { key: 'findBookSeriesList', module: 'library', name: '书系列表', method: 'POST', path: '/book/findBookSeriesList', description: '图书书系列表' },
  { key: 'findGrade', module: 'library', name: '学段列表', method: 'GET', path: '/book/findGrade', description: '学段筛选' },
  { key: 'findSubject', module: 'library', name: '学科列表', method: 'GET', path: '/book/findSubject', description: '学科筛选' },
  { key: 'findBookVersion', module: 'library', name: '版本列表', method: 'GET', path: '/book/findBookVersion', description: '教材版本筛选' },
  { key: 'findBookList', module: 'library', name: '图书列表', method: 'GET', path: '/book/findBookList', description: '图书资源信息列表' },
  { key: 'findImgUrl', module: 'library', name: '样书预览', method: 'GET', path: '/book/findImgUrl', description: '样书图片预览' },
  { key: 'findSubjectByLingId', module: 'library', name: '书系学科版本', method: 'GET', path: '/book/findSubjectByLingId', description: '按书系取学科版本' },
  { key: 'getCategory', module: 'library', name: '书系分类', method: 'GET', path: '/book/getCategory', description: '书系分类列表' },
  { key: 'getBookSeries', module: 'library', name: '图书详情', method: 'GET', path: '/book/getBookSeries', description: '图书详情介绍' },

  { key: 'findBookStoreByName', module: 'platform', name: '授权网店查询', method: 'GET', path: '/bookStore/findBookStoreByName', description: '按名称检索授权网店' },
  { key: 'queryBookStore', module: 'platform', name: '附近书店查询', method: 'POST', path: '/bookStore/queryBookStore', description: '线下书店地图查询' },
  { key: 'findOfflineBookStoreByName', module: 'platform', name: '地图联想检索', method: 'POST', path: '/bookStore/findOfflineBookStoreByName', description: '线下书店联想搜索' },

  { key: 'findDynamicBookList', module: 'online', name: '动态教辅列表', method: 'GET', path: '/book/findDynamicBookList', description: '在线教育动书列表' },
  { key: 'findDynamicBookButton', module: 'online', name: '动态教辅分类', method: 'GET', path: '/book/findDynamicBookButton', description: '动书分类按钮' },
  { key: 'findLiveRoomList', module: 'online', name: '直播课程列表', method: 'GET', path: '/liveRoom/findLiveRoomList', description: '直播必刷课列表' },
  { key: 'findLiveDetails', module: 'online', name: '直播详情', method: 'GET', path: '/liveRoom/findLiveDetails', description: '进入直播间详情' },
  { key: 'findLiveRoomSubjects', module: 'online', name: '直播学科', method: 'GET', path: '/liveRoom/findLiveRoomSubjects', description: '直播课程学科筛选' },
  { key: 'queryMyCourse', module: 'online', name: '我的课程', method: 'GET', path: '/studying/queryMyCourse', description: '在学课程列表' },
  { key: 'queryChapter', module: 'online', name: '课程章节', method: 'GET', path: '/studying/queryChapter/:courseId', description: '课程章节列表' },
  { key: 'getPlayAuth', module: 'online', name: '播放凭证', method: 'POST', path: '/studying/getPlayAuth', description: '视频播放授权' },
  { key: 'getQuestionInfo', module: 'online', name: '章节试题', method: 'POST', path: '/studying/getQuestionInfo', description: '查询章节试题' },
  { key: 'saveLearnTime', module: 'online', name: '学习时长', method: 'POST', path: '/studying/saveLearnTime', description: '保存学习进度' },
  { key: 'getLastLearnChapter', module: 'online', name: '最近学习章节', method: 'GET', path: '/studying/lastLearnChapter', description: '首次播放章节定位' },

  { key: 'findTeacherList', module: 'teacher', name: '名师列表', method: 'GET', path: '/teacher/list', description: '名师教研列表' },
  { key: 'findTeacherDetail', module: 'teacher', name: '名师详情', method: 'GET', path: '/teacher/detail', description: '名师详情页' },
  { key: 'getStyleBookList', module: 'teacher', name: '教研样书列表', method: 'POST', path: '/styleBook/getStyleBookList', description: '教研样书书列表' },
  { key: 'getActivityList', module: 'teacher', name: '教研活动列表', method: 'POST', path: '/styleBook/getActivityList', description: '活动列表' },
  { key: 'applyStyleBook', module: 'teacher', name: '申请样书', method: 'POST', path: '/user/applyStyleBook', description: '提交样书申请' },
  { key: 'applyToEditBook', module: 'teacher', name: '申请参编图书', method: 'POST', path: '/user/applyToEditBook', description: '提交参编申请' },
  { key: 'toEditBookInfo', module: 'teacher', name: '参编申请详情', method: 'GET', path: '/user/toEditBookInfo', description: '参编申请详情' },

  { key: 'sendTelCode', module: 'user', name: '短信验证码', method: 'POST', path: '/sendTelCode', description: '登录验证码发送' },
  { key: 'login', module: 'user', name: '用户登录', method: 'POST', path: '/login', description: '手机号登录' },
  { key: 'getUserInfo', module: 'user', name: '用户信息', method: 'GET', path: '/user/userInfo', description: '用户基本信息' },
  { key: 'updateUserInfo', module: 'user', name: '更新用户信息', method: 'POST', path: '/user/updateUserInfo', description: '用户信息提交' },
  { key: 'applyAuthBookStore', module: 'user', name: '申请授权网店', method: 'POST', path: '/user/applyAuthBookStore', description: '授权申请提交' },
  { key: 'authBookStoreList', module: 'user', name: '网店授权记录', method: 'GET', path: '/user/authBookStoreList', description: '授权申请记录列表' },
  { key: 'authBookStoreInfo', module: 'user', name: '网店授权详情', method: 'GET', path: '/user/authBookStoreInfo', description: '授权申请详情' },
  { key: 'styleBookListCenter', module: 'user', name: '样书申请记录', method: 'GET', path: '/user/styleBookList', description: '样书申请列表' },
  { key: 'styleBookInfoCenter', module: 'user', name: '样书申请详情', method: 'GET', path: '/user/styleBookInfo', description: '样书申请详情' },
  { key: 'publicRc', module: 'user', name: '融云公钥', method: 'GET', path: '/rc', description: '获取公钥信息' },

  { key: 'getStaffListImage', module: 'aboutUs', name: '员工风采背景图', method: 'GET', path: '/staff/backgroundImage', description: '员工风采列表背景图' },
  { key: 'getStaffDetail', module: 'aboutUs', name: '员工风采详情', method: 'GET', path: '/staff/getStaffStyleById', description: '员工详情信息' },
  { key: 'getAboutUsList', module: 'aboutUs', name: '关于我们列表', method: 'GET', path: '/information/list', description: '资讯列表接口（不同 type）' },
  { key: 'findDetailById', module: 'aboutUs', name: '资讯详情', method: 'GET', path: '/information/findDetailById', description: '资讯详情接口' },
  { key: 'getRecommendInfoList', module: 'aboutUs', name: '资讯相关推荐', method: 'GET', path: '/information/getRecommendInfoList', description: '详情页推荐列表' },

  { key: 'findJobType', module: 'joinUs', name: '职位类型', method: 'GET', path: '/recruitment/findJobType', description: '招聘职位分类' },
  { key: 'findJobList', module: 'joinUs', name: '职位列表', method: 'GET', path: '/recruitment/list', description: '招聘职位列表' },

  { key: 'addressInfo', module: 'app', name: '省市区', method: 'GET', path: '/config/addressInfo', description: '地址三级联动' },
  { key: 'getExpectBooks', module: 'app', name: '期望参编书系', method: 'GET', path: '/config/getExpectBooks', description: '参编书籍选项' },
  { key: 'getExpectProxy', module: 'app', name: '期望代理类型', method: 'GET', path: '/config/getExpectProxy', description: '代理类型选项' },
  { key: 'getStorePlatform', module: 'app', name: '经营平台', method: 'GET', path: '/config/getStorePlatform', description: '平台选项' },
  { key: 'getAdvertByType', module: 'app', name: '广告位数据', method: 'GET', path: '/advert/getAdvertByType/:type', description: '广告位图片/配置' },
  { key: 'feedBackImage', module: 'app', name: '上传图片', method: 'POST', path: '/upload/feedBackImage', description: '反馈图片上传' },
  { key: 'questionSave', module: 'app', name: '问题反馈提交', method: 'POST', path: '/question/save', description: '问题反馈提交' },
  { key: 'getAndroidList', module: 'app', name: '安卓历史版本', method: 'GET', path: '/config/getAndroidList', description: 'APP 历史版本列表' },
]

const legacyApiMap = new Map<string, LegacyApiItem>(legacyApiItems.map(item => [item.key, item]))

export const legacyRouteItems: LegacyRouteItem[] = [
  { key: 'home', module: 'home', path: '/', title: '首页', description: '网站首页聚合入口。', apiKeys: ['recInfo', 'findBookSeriesList', 'getCategory', 'findDynamicBookList', 'findLiveRoomList', 'findTeacherList', 'getActivityList', 'getAboutUsList', 'findJobList'], relatedRouteKeys: ['library-list', 'online-book', 'teacher-list', 'about-sketch-list'] },

  { key: 'library-list', module: 'library', path: '/library-list', title: '图书资源列表', description: '图书资源主列表，支持学段、学科、版本筛选。', apiKeys: ['findBookSeriesList', 'findGrade', 'findSubject', 'findBookVersion', 'findBookList', 'getCategory'], relatedRouteKeys: ['library-detail', 'library-book-introduce'] },
  { key: 'library-detail', module: 'library', path: '/library-detail/:seriesId/:state', title: '图书资源详情', description: '图书详情页（动态参数：seriesId/state）。', apiKeys: ['getBookSeries', 'findImgUrl'], relatedRouteKeys: ['library-book-introduce'] },
  { key: 'library-book-introduce', module: 'library', path: '/library-book-introduce/:seriesId/:state', title: '图书介绍页', description: '图书介绍页（动态参数：seriesId/state）。', apiKeys: ['getBookSeries', 'findImgUrl'], relatedRouteKeys: ['library-detail'] },

  { key: 'platform-book-store', module: 'platform', path: '/platform-book-store', title: '线下书店', description: '购书平台线下书店入口。', apiKeys: ['queryBookStore', 'findOfflineBookStoreByName', 'findBookStoreByName'], relatedRouteKeys: ['platform-apply-join', 'platform-apply-shop'] },
  { key: 'platform-apply-join', module: 'platform', path: '/platform-apply-join', title: '授权申请', description: '授权申请提交页。', apiKeys: ['applyAuthBookStore', 'addressInfo', 'getStorePlatform', 'getExpectProxy'], relatedRouteKeys: ['platform-apply-shop'] },
  { key: 'platform-apply-shop', module: 'platform', path: '/platform-apply-shop', title: '授权网店', description: '授权网店与申请记录查看页。', apiKeys: ['authBookStoreList', 'authBookStoreInfo'], relatedRouteKeys: ['platform-apply-join'] },

  { key: 'online-book', module: 'online', path: '/online-book', title: '在线教育-动态教辅', description: '在线教育动书课程页。', apiKeys: ['findDynamicBookButton', 'findDynamicBookList'], relatedRouteKeys: ['online-live', 'online-studying'] },
  { key: 'online-live', module: 'online', path: '/online-Live', title: '在线教育-直播必刷课', description: '直播课程页（兼容旧路径大小写）。', apiKeys: ['findLiveRoomList', 'findLiveRoomSubjects', 'findLiveDetails'], relatedRouteKeys: ['online-book', 'online-course-details'] },
  { key: 'online-studying', module: 'online', path: '/online-studying', title: '在线教育-在学视频书', description: '用户在学课程与学习记录页。', apiKeys: ['queryMyCourse', 'getLastLearnChapter', 'queryChapter'], relatedRouteKeys: ['online-course-details'] },
  { key: 'online-course-details', module: 'online', path: '/online-course-details/:id/:title', title: '课程详情页', description: '课程详情页（动态参数：id/title）。', apiKeys: ['queryChapter', 'getPlayAuth', 'getQuestionInfo', 'saveLearnTime'], relatedRouteKeys: ['online-book', 'online-studying'] },

  { key: 'teacher-list', module: 'teacher', path: '/teacher-list', title: '名师教研列表', description: '名师教研主列表页。', apiKeys: ['findTeacherList'], relatedRouteKeys: ['teacher-detail', 'teacher-apply-book'] },
  { key: 'teacher-detail', module: 'teacher', path: '/teacher-detail/:id/:state', title: '名师教研详情', description: '名师详情页（动态参数：id/state）。', apiKeys: ['findTeacherDetail', 'getRecommendInfoList'], relatedRouteKeys: ['teacher-list'] },
  { key: 'teacher-join-book', module: 'teacher', path: '/teacher-join-book', title: '申请参编图书', description: '参编图书申请页面。', apiKeys: ['getExpectBooks', 'applyToEditBook', 'toEditBookInfo'], relatedRouteKeys: ['teacher-list', 'user-center-join-book'] },
  { key: 'teacher-exchange-list', module: 'teacher', path: '/teacher-exchange-list', title: '教学交流列表', description: '教学交流资讯列表页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['teacher-exchange-detail'] },
  { key: 'teacher-exchange-detail', module: 'teacher', path: '/teacher-exchange-detail/:id', title: '教学交流详情', description: '教学交流详情页（动态参数：id）。', apiKeys: ['findDetailById', 'getRecommendInfoList'], relatedRouteKeys: ['teacher-exchange-list'] },
  { key: 'teacher-apply-book', module: 'teacher', path: '/teacher-apply-book', title: '教研样书活动列表', description: '教研样书活动列表页。', apiKeys: ['getActivityList'], relatedRouteKeys: ['teacher-apply-book-list'] },
  { key: 'teacher-apply-book-list', module: 'teacher', path: '/teacher-apply-book-list/:activityId/:state', title: '教研样书书系列表', description: '活动下书系列表页（动态参数：activityId/state）。', apiKeys: ['getBookSeriesListByActivityId', 'getStyleBookList', 'applyStyleBookCheck', 'applyStyleBook'], relatedRouteKeys: ['teacher-apply-book'] },

  { key: 'user-center-auth', module: 'user', path: '/user-center/auth', title: '用户中心-个人信息', description: '用户中心个人信息页。', apiKeys: ['getUserInfo', 'updateUserInfo', 'addressInfo'], relatedRouteKeys: ['user-center-store', 'user-center-book'] },
  { key: 'user-center-store', module: 'user', path: '/user-center/store', title: '用户中心-授权申请', description: '授权申请记录列表页。', apiKeys: ['authBookStoreList'], relatedRouteKeys: ['user-center-store-detail'] },
  { key: 'user-center-store-detail', module: 'user', path: '/user-center/store-detail/:id', title: '用户中心-授权申请详情', description: '授权申请详情页（动态参数：id）。', apiKeys: ['authBookStoreInfo'], relatedRouteKeys: ['user-center-store'] },
  { key: 'user-center-book', module: 'user', path: '/user-center/book', title: '用户中心-样书申请', description: '样书申请记录列表页。', apiKeys: ['styleBookListCenter'], relatedRouteKeys: ['user-center-book-detail'] },
  { key: 'user-center-book-detail', module: 'user', path: '/user-center/book-detail/:id', title: '用户中心-样书申请详情', description: '样书申请详情页（动态参数：id）。', apiKeys: ['styleBookInfoCenter'], relatedRouteKeys: ['user-center-book'] },
  { key: 'user-center-join-book', module: 'user', path: '/user-center/join-book', title: '用户中心-参编申请', description: '参编申请中心页。', apiKeys: ['toEditBookInfo'], relatedRouteKeys: ['teacher-join-book'] },

  { key: 'about-sketch-list', module: 'aboutUs', path: '/about-sketch-list', title: '公司介绍', description: '关于我们-公司介绍页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-memorabilia-list', 'about-advice-list'] },
  { key: 'about-memorabilia-list', module: 'aboutUs', path: '/about-memorabilia-list', title: '公司大事记', description: '关于我们-公司大事记页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-sketch-list'] },
  { key: 'about-staff-list', module: 'aboutUs', path: '/about-staff-list', title: '员工风采', description: '关于我们-员工风采列表页。', apiKeys: ['getStaffListImage', 'getAboutUsList'], relatedRouteKeys: ['about-staff-detail'] },
  { key: 'about-staff-detail', module: 'aboutUs', path: '/about-staff-detail/:id', title: '员工风采详情', description: '员工风采详情页（动态参数：id）。', apiKeys: ['getStaffDetail'], relatedRouteKeys: ['about-staff-list'] },
  { key: 'about-advice-list', module: 'aboutUs', path: '/about-advice-list', title: '公司资讯', description: '关于我们-公司资讯列表页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-advice-detail'] },
  { key: 'reading-assembly-list', module: 'aboutUs', path: '/reading-assembly-list', title: '中华经典诵读大会', description: '活动资讯列表页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-advice-detail'] },
  { key: 'about-advice-detail', module: 'aboutUs', path: '/about-advice-detail/:id', title: '资讯详情', description: '资讯详情页（动态参数：id）。', apiKeys: ['findDetailById', 'getRecommendInfoList'], relatedRouteKeys: ['about-advice-list', 'reading-assembly-list'] },
  { key: 'about-activity-list', module: 'aboutUs', path: '/about-activity-list', title: '最新活动', description: '关于我们-最新活动列表页。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-activity-detail'] },
  { key: 'about-activity-detail', module: 'aboutUs', path: '/about-activity-detail/:id', title: '活动详情', description: '活动详情页（动态参数：id）。', apiKeys: ['findDetailById', 'getRecommendInfoList'], relatedRouteKeys: ['about-activity-list'] },
  { key: 'about-contact-us', module: 'aboutUs', path: '/about-contact-us', title: '联系我们', description: '关于我们-联系我们页面。', apiKeys: ['getAboutUsList'], relatedRouteKeys: ['about-sketch-list'] },

  { key: 'join-us', module: 'joinUs', path: '/join-us', title: '加入我们', description: '招聘职位页。', apiKeys: ['findJobType', 'findJobList'], relatedRouteKeys: ['about-contact-us'] },

  { key: 'blank-page', module: 'app', path: '/blank-page/:targetPage/:id/:state', title: '空白跳转页', description: '用于兼容旧逻辑的临时跳转承接页。', apiKeys: [] },
  { key: 'user-login', module: 'user', path: '/user/login', title: '登录页', description: '用户登录与验证码登录页。', apiKeys: ['publicRc', 'sendTelCode', 'login'] },
  { key: 'interface-center', module: 'app', path: '/interface-center', title: '接口目录', description: '旧站接口清单映射页。', apiKeys: [] },
]

const legacyRouteMap = new Map<string, LegacyRouteItem>(legacyRouteItems.map(item => [item.key, item]))

export function getLegacyApiByKey(key: string) {
  return legacyApiMap.get(key)
}

export function getLegacyApisByKeys(keys: string[]) {
  return keys
    .map(key => legacyApiMap.get(key))
    .filter((item): item is LegacyApiItem => Boolean(item))
}

export function getLegacyRouteByKey(key: string) {
  return legacyRouteMap.get(key)
}

export const legacyRoutePathMap: Record<string, string> = legacyRouteItems.reduce((acc, item) => {
  acc[item.key] = item.path
  return acc
}, {} as Record<string, string>)
