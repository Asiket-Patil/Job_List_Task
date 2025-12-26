import axios from "axios";
import { Job } from "@/types/job";

export const fetchJobs = async (page: number = 1, limit: number = 12): Promise<Job[]> => {
  try {
    const response = await axios.get("https://www.freelancer.com/api/projects/0.1/jobs", {
      params: {
        offset: (page - 1) * limit,
        limit: limit,
      },
    });

    const projects = response.data.result || []; 

    console.log(projects)

    if (!Array.isArray(projects)) {
      return [];
    }

    const jobs: Job[] = projects.map((job: any) => ({
      id: job.id,
      title: job.category.name,
      description: "Nothing",
      tags: job.name,
      seoScore: job.seo_url, 
    }));

    console.log(jobs)
    return jobs;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
};
