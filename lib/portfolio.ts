// Keep public profile details and project evidence in one place.
export const profile = {
  name: 'Mohamed El Messaadi',
  role: 'Backend Developer',
  email: 'mouhamedelmessadi@gmail.com',
  github: 'https://github.com/maywanel',
  linkedin: '', // Set only to a confirmed personal profile URL.
  resume: '/Mohamed_El_Messaadi_Resume.pdf',
  location: 'Ben Guerir, Morocco',
  url: 'https://mohamedelmessaadi.tech',
};

export type Project = {
  name: string;
  category: string;
  summary: string;
  technologies: string[];
  href?: string;
  status?: string;
  architecture: string[];
  implementation: string[];
};

export const projects: Project[] = [
  {
    name: 'TaskFlow',
    category: 'Backend architecture',
    status: 'In development · Private repository',
    summary: 'I work on the backend of a team task-management app: accounts, workspace access, permissions, and the public API.',
    technologies: ['JavaScript', 'Fastify', 'PostgreSQL', 'OAuth 2.0'],
    architecture: ['Public API', 'Authentication & organization access', 'Platform services'],
    implementation: [
      'Account and profile endpoints, with Google and GitHub OAuth sign-in.',
      'Workspace membership and permission checks for project and task operations.',
      'A workspace-scoped public API with revocable keys and permission-limited access.',
    ],
  },
  {
    name: 'Webserv',
    category: 'Low-level systems & networking',
    summary: 'I built a C++98 HTTP server that reads requests from sockets, matches configured routes, and returns files or CGI output.',
    technologies: ['C++98', 'POSIX sockets', 'epoll', 'HTTP/1.1', 'CGI'],
    href: 'https://github.com/maywanel/webserv',
    architecture: ['Socket I/O', 'Request parsing & routing', 'HTTP response / CGI'],
    implementation: [
      'An epoll event loop tracks socket readiness and buffers partial reads and writes.',
      'Host and location matching route GET, POST, and DELETE requests; uploads support multipart bodies.',
      'CGI execution uses child processes and pipes, with timeouts handled by the event loop.',
    ],
  },
  {
    name: 'PageTurner',
    category: 'Full-stack application',
    summary: 'I built a library app for finding books, saving them to a personal collection, and tracking reading status.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Open Library API'],
    // The public repository retains its original PageTurner name.
    href: 'https://github.com/maywanel/PageTurner',
    architecture: ['Library application', 'Authenticated Spring API', 'Open Library search'],
    implementation: [
      'Spring Security authenticates API requests; book operations are scoped to the signed-in owner.',
      'Collection endpoints add and edit books and update their reading status.',
      'Open Library search supplies titles and authors, with paginated results and upstream error handling.',
    ],
  },
  {
    name: 'cube3d',
    category: 'Graphics & low-level programming',
    summary: 'I built a raycaster in C: each screen column traces a ray through a 2D grid to draw a textured first-person view.',
    technologies: ['C', 'MiniLibX', 'Raycasting', 'XPM textures'],
    href: 'https://github.com/maywanel/cube3d',
    architecture: ['Map parsing', 'Ray traversal & projection', 'Textured frame rendering'],
    implementation: [
      'Grid traversal finds wall intersections; perpendicular distance sets each projected wall height.',
      'The .cub parser checks map boundaries, player placement, and required wall textures.',
      'MiniLibX displays textured walls, floors, and ceilings, with keyboard movement and collision checks.',
    ],
  },
  {
    name: 'minishell',
    category: 'Unix systems & process management',
    summary: 'A team-built Unix shell in C. My work focused on command execution, pipes, redirections, heredocs, and process signals.',
    technologies: ['C', 'POSIX', 'Readline', 'Unix pipes'],
    href: 'https://github.com/maywanel/minishell',
    architecture: ['Tokenization & expansion', 'Command pipeline', 'Processes & file descriptors'],
    implementation: [
      'Command execution resolves executable paths and handles built-in commands.',
      'fork, pipe, and dup2 connect commands; redirections and heredocs supply their input and output.',
      'Child processes reset signal handlers; the parent waits and records the last command’s exit status.',
    ],
  },
];

export const toolkit = [
  { name: 'Languages', items: ['C', 'C++', 'Java', 'JavaScript', 'Bash', 'SQL'] },
  { name: 'Infrastructure & Tools', items: ['Docker', 'Nginx', 'Linux (Arch/Omarchy)', 'Git', 'Neovim'] },
  { name: 'Frameworks', items: ['Spring Boot', 'Fastify'] },
];
