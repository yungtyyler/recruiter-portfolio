export interface MyLink {
  url: string;
  title: string;
}

export interface HeroLink extends MyLink {
  icon?: React.ReactElement;
}
