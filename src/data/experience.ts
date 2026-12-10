export type Role = {
  title: string
  start: string
  end: string
  highlights: string[]
}

export type Job = {
  company: string
  note?: string
  location: string
  roles: Role[]
}

export const jobs: Job[] = [
  {
    company: 'Shipt',
    note: 'a Target subsidiary',
    location: 'Minneapolis, MN',
    roles: [
      {
        title: 'Senior Software Engineer',
        start: 'Apr 2025',
        end: 'Present',
        highlights: [
          'Architecting an agentic AI system, built on a multi-agent pipeline with Google’s ADK and GIS data, to optimize market clearing across 12+ Target sortation centers.',
          'Expanding Target’s last-mile delivery footprint by enabling order fulfillment from 100+ additional stores.',
          'Maintaining a Go platform that measures population reach within drive-time zones, informing expansion decisions across 1,000+ stores.',
          'Leading multi-sprint planning with product and engineering across teams, and mentoring engineers on idiomatic Go, testing and secure coding.',
        ],
      },
      {
        title: 'Software Engineer',
        start: 'May 2022',
        end: 'Apr 2025',
        highlights: [
          'Built an 8-stage Go microservice pipeline automating data processing for compliance and geospatial workflows.',
          'Designed a Kafka messaging system handling thousands of events per second, with dashboards tracking SLOs.',
          'Built an ML-powered notification service that predicts late-order risk, reducing late orders by 10%.',
          'Built Go REST APIs used by several internal engineering teams, with test coverage kept at 70%+.',
        ],
      },
    ],
  },
  {
    company: 'Scientific Financial Systems',
    location: 'Boston, MA',
    roles: [
      {
        title: 'Senior Software Engineer',
        start: 'Apr 2021',
        end: 'May 2022',
        highlights: [
          'Built high-performance React interfaces rendering thousands of rows of financial data, backed by Python APIs.',
          'Containerized the CI/CD pipeline with Docker and GitHub Actions and moved builds to Linux, cutting build times by 85%.',
        ],
      },
    ],
  },
  {
    company: 'LuminFire',
    location: 'Fridley, MN',
    roles: [
      {
        title: 'Full-Stack Software Engineer',
        start: 'Jul 2019',
        end: 'Apr 2021',
        highlights: [
          'Delivered web and mobile applications for 30+ clients using React, Laravel (PHP) and WordPress.',
          'Owned maintenance, security updates and production fixes across client applications.',
        ],
      },
    ],
  },
  {
    company: 'Dotcom-Monitor',
    location: 'Minnetonka, MN',
    roles: [
      {
        title: 'Software Developer Intern',
        start: 'Jun 2018',
        end: 'Aug 2018',
        highlights: [
          'Maintained public marketing sites in JavaScript and HTML, hosted across AWS, Azure and Alibaba Cloud.',
        ],
      },
    ],
  },
]

export const education = [
  { degree: 'M.S. Software Engineering', school: 'University of Minnesota, Twin Cities' },
  { degree: 'B.S. Computer Science', school: 'University of Minnesota, Twin Cities' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Go', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { group: 'Data & messaging', items: ['Kafka', 'Postgres', 'Elasticsearch', 'Redis', 'NoSQL'] },
  { group: 'Infrastructure', items: ['Docker', 'Kubernetes', 'GCP', 'Linux', 'GitHub Actions'] },
  { group: 'Frontend', items: ['React'] },
  { group: 'AI', items: ['Google ADK', 'Multi-agent systems', 'GitHub Copilot'] },
]
