import type { ComponentType } from "react";
import HrSaas from "./multi-tenant-hr-saas.mdx";
import ClinicApp from "./clinic-appointment-app.mdx";
import FleetDashboard from "./logistics-fleet-dashboard.mdx";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  /** Slugs from content/services.ts */
  services: string[];
  technologies: string[];
  /** CSS gradient used for the cover until real screenshots are added. */
  cover: string;
  /**
   * Sample entries are labelled on the page, marked noindex and left out of
   * the sitemap. Set to false once the entry describes a real project.
   */
  sample: boolean;
  Body: ComponentType;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-tenant-hr-saas",
    title: "Multi-tenant HR platform for a services company",
    client: "Sample client — HR services",
    industry: "Human Resources",
    summary:
      "Replacing spreadsheets with a multi-tenant SaaS platform for HR admins, client managers and employees.",
    services: ["custom-software-development", "web-application-development", "cloud-services"],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    cover: "linear-gradient(135deg, #0a1b3d 0%, #0a4fd0 100%)",
    sample: true,
    Body: HrSaas,
  },
  {
    slug: "clinic-appointment-app",
    title: "Appointment booking app for outpatient clinics",
    client: "Sample client — Healthcare",
    industry: "Healthcare",
    summary:
      "A Flutter patient app and staff dashboard that let patients book and manage visits themselves.",
    services: ["mobile-app-development", "web-application-development", "support-maintenance"],
    technologies: ["Flutter", "Node.js", "PostgreSQL", "Firebase"],
    cover: "linear-gradient(135deg, #102347 0%, #1f9d57 140%)",
    sample: true,
    Body: ClinicApp,
  },
  {
    slug: "logistics-fleet-dashboard",
    title: "Live fleet dashboard for a logistics operator",
    client: "Sample client — Logistics",
    industry: "Logistics",
    summary:
      "One real-time view of vehicles and deliveries, a customer tracking page and automated AWS infrastructure.",
    services: ["web-application-development", "cloud-services", "devops-services"],
    technologies: ["React", "Node.js", "AWS", "Terraform"],
    cover: "linear-gradient(135deg, #06112a 0%, #b89653 160%)",
    sample: true,
    Body: FleetDashboard,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
