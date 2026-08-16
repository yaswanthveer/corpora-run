export type WorkCategory = 
  | "All"
  | "Collection Footage"
  | "Narration Samples"
  | "Workflow & QA"
  | "Environments";

export interface WorkItem {
  id: string;
  title: string;
  category: WorkCategory;
  type: "video" | "image";
  src: string;
  poster?: string;
  caption: string;
}

export const workItems: WorkItem[] = [
  {
    id: "collection-01",
    title: "Kitchen task — egocentric capture",
    category: "Collection Footage",
    type: "video",
    src: "/media/work/collection-01.mp4",
    poster: "/media/work/collection-01-poster.jpg",
    caption: "Trained collector capturing a multi-step kitchen task."
  },
  {
    id: "collection-02",
    title: "Retail environment navigation",
    category: "Environments",
    type: "video",
    src: "/media/work/collection-02.mp4",
    caption: "Egocentric navigation through a dense retail environment."
  },
  {
    id: "narration-01",
    title: "Detailed object interaction",
    category: "Narration Samples",
    type: "video",
    src: "/media/work/narration-01.mp4",
    caption: "Synchronized narration describing grasps and object states."
  },
  {
    id: "qa-01",
    title: "Quality Control overlay",
    category: "Workflow & QA",
    type: "image",
    src: "/media/work/qa-01.jpg",
    caption: "Frame-level QA process highlighting bounding errors."
  },
  {
    id: "collection-03",
    title: "Outdoor terrain traversal",
    category: "Collection Footage",
    type: "image",
    src: "/media/work/collection-03.jpg",
    caption: "Data collected over varied outdoor terrain."
  },
  {
    id: "narration-02",
    title: "Complex multi-agent scene",
    category: "Narration Samples",
    type: "video",
    src: "/media/work/narration-02.mp4",
    caption: "Narration of a scene involving multiple actors and interactions."
  }
];
