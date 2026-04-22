export interface HomeAction {
  label: string
  path: string
}

export interface HomeHero {
  tagline: string
  title: string
  subtitle: string
  primaryAction: HomeAction
  secondaryAction: HomeAction
}

export interface HomeQuickLink {
  title: string
  desc: string
  path: string
}

export interface HomeSectionItem {
  title: string
  desc: string
  path: string
}

export interface HomeSection {
  title: string
  subtitle: string
  items: HomeSectionItem[]
}

export interface HomePageData {
  hero: HomeHero
  quickLinks: HomeQuickLink[]
  sections: HomeSection[]
}
