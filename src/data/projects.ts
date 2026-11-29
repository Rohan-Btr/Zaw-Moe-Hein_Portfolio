/**
 * ============================================================================
 * PROJECT ARCHIVE REGISTRY
 * ============================================================================
 * How to add a new project in the future:
 * 1. (Optional) Drop a screenshot (.png, .jpg, .webp) or spec (.pdf) into:
 *      public/assets/aistudio/   (or public/projects/)
 * 2. Append a new entry to the `PROJECTS` array below.
 *
 * That's it!
 * - Project numbering (PRJ.01, PRJ.02, ...) updates automatically.
 * - Your first project pairs alongside the GitHub repository index; any
 *   additional projects automatically expand into a balanced grid below.
 * - Pass `previewImage` for screenshots/PDFs, or `pipeline` for system nodes.
 * ============================================================================
 */

export interface ProjectPipelineNode {
  step: string;
  layer: string;
  name: string;
  detail: string;
}

export interface ProjectAction {
  label: string;
  href: string;
  variant?: 'secondary' | 'accent' | 'primary';
  external?: boolean;
}

export interface ProjectItem {
  /** Unique identifier */
  id: string;
  /** Short category/type tag shown next to PRJ.XX (e.g. 'PROPOSED ARCHITECTURE', 'FULL-STACK APP') */
  tag: string;
  /** Project title */
  title: string;
  /** Concise technical summary */
  description: string;
  /** Technologies / stack tags */
  stack: string[];
  /** Status text displayed in the card footer */
  status: string;
  /** Optional screenshot or PDF preview path inside `public/` */
  previewImage?: {
    src: string;
    alt: string;
    caption?: string;
    pageNumber?: number;
  };
  /** Optional structured architecture pipeline diagram */
  pipeline?: {
    title: string;
    badge: string;
    nodes: ProjectPipelineNode[];
  };
  /** Action links/buttons shown in card footer */
  actions: ProjectAction[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prj-fitsy',
    tag: 'TEAM PROJECT',
    title: 'Fitsy — AI-Powered E-Commerce Platform',
    description:
      'Team e-commerce project exploring a MERN-stack virtual try-on workflow—connecting product browsing, photo upload, and garment preview generation using a pretrained IDM-VTON model. Architecture proposed in our IJRTI paper; prototype in progress.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python',
      'IDM-VTON API',
    ],
    status: 'PROPOSED ARCHITECTURE // PROTOTYPE IN PROGRESS',
    actions: [
      {
        label: 'Research Paper',
        href: '#research',
        variant: 'secondary',
        external: false,
      },
      {
        label: 'GitHub Profile',
        href: 'https://github.com/Rohan-Btr',
        variant: 'accent',
        external: true,
      },
    ],
  },
];
