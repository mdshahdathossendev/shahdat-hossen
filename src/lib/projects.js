// Project images from src/app/assets
import project1 from '../app/assets/Screenshot 2026-07-24 085345.png';
import project2 from '../app/assets/Screenshot 2026-07-24 105316.png';
import project3 from '../app/assets/Screenshot 2026-07-24 105647.png';
import project4 from '../app/assets/image.png';
import project5 from '../app/assets/project_5.png';
import project6 from '../app/assets/project_6.png';
// Import project data from JSON file
import projectsJson from './projects.json';

// Array of project images in order
const projectImages = [project1, project2, project3, project4, project5, project6];

// Combine JSON data with images
export const projectsData = projectsJson.map((project, index) => ({
  ...project,
  image: projectImages[index],
}));
