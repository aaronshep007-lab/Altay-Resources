import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface ProductSpec {
  name: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface StatItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface NewsItem {
  date: string;
  title: string;
  summary: string;
}

export interface PageContent {
  title: string;
  subtitle?: string;
  sections: {
    heading?: string;
    content: string;
    image?: string;
  }[];
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      div: any;
      span: any;
      h1: any;
      h2: any;
      h3: any;
      h4: any;
      h5: any;
      h6: any;
      p: any;
      a: any;
      button: any;
      img: any;
      ul: any;
      ol: any;
      li: any;
      nav: any;
      footer: any;
      header: any;
      section: any;
      article: any;
      aside: any;
      main: any;
      form: any;
      label: any;
      input: any;
      textarea: any;
      select: any;
      option: any;
      table: any;
      tbody: any;
      thead: any;
      tr: any;
      td: any;
      th: any;
      [elemName: string]: any;
    }
  }
}