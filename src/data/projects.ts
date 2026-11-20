import nooraizaImg from '../assets/projects/nooraiza.jpg';
import eshaastoreImg from '../assets/projects/eshaastore.jpg';
import digitizingtechImg from '../assets/projects/digitizingtech.jpg';
import softechventuresImg from '../assets/projects/softechventures.jpg';
import thronixstudioImg from '../assets/projects/thronixstudio.jpg';
import mazizcpaImg from '../assets/projects/mazizcpa.jpg';
import shaheryarImg from '../assets/projects/shaheryar-international.jpg';
import slimeezeImg from '../assets/projects/slimeeze.jpg';
import footballRoseImg from '../assets/projects/football-rose.jpg';
import lauraThomasImg from '../assets/projects/laura-thomas.jpg';
import rubyPortfolioImg from '../assets/projects/ruby-portfolio.jpg';
import gracePortfolioImg from '../assets/projects/grace-portfolio.jpg';
import allcalculatorImg from '../assets/projects/allcalculatoronline.jpg';
import corearitualImg from '../assets/projects/corearitual.jpg';
import planttrawImg from '../assets/projects/planttraw.jpg';
import amistaImg from '../assets/projects/amista.jpg';
import raPackagesImg from '../assets/projects/ra-packages.jpg';
import writersofusaImg from '../assets/projects/writersofusa.jpg';
import coffeeSupplyImg from '../assets/projects/coffee-supply.jpg';

export interface ProjectItem {
  id: string;
  name: string;
  category: 'WordPress' | 'Elementor' | 'React';
  categoryLabel: string;
  contribution: string;
  technologies: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
}

export const PROJECTS_CONTENT = {
  label: 'Selected Projects',
  heading: 'Live websites built with WordPress, custom themes, and clean code.',
  filterAll: 'All Work',
  projects: [
    {
      id: 'nooraiza',
      name: 'Nooraiza',
      category: 'WordPress',
      categoryLabel: 'WordPress & Custom Theme',
      contribution:
        'Theme customization and responsive layout structuring for a luxury fashion and apparel storefront.',
      technologies: 'WordPress · Custom Theme · CSS3 · Responsive Design',
      liveUrl: 'https://nooraiza.pk/',
      image: nooraizaImg,
      imageAlt: 'Nooraiza luxury apparel website desktop screenshot',
    },
    {
      id: 'eshaastore',
      name: 'Eshaa Store',
      category: 'WordPress',
      categoryLabel: 'WooCommerce & Theme Customization',
      contribution:
        'Custom theme customization and WooCommerce integration including product catalog setup and responsive styling.',
      technologies: 'WordPress · Custom Theme · WooCommerce · PHP',
      liveUrl: 'https://eshaastore.shop/',
      image: eshaastoreImg,
      imageAlt: 'Eshaa Store e-commerce website desktop screenshot',
    },
    {
      id: 'corearitual',
      name: 'CoreaRitual',
      category: 'Elementor',
      categoryLabel: 'Elementor & WooCommerce',
      contribution:
        'Full e-commerce store built with Elementor and WooCommerce for a premium Korean skincare brand, featuring product showcase, checkout, and responsive design.',
      technologies: 'WordPress · Elementor · WooCommerce · Custom CSS',
      liveUrl: 'https://corearitual.com/',
      image: corearitualImg,
      imageAlt: 'CoreaRitual skincare WooCommerce website desktop screenshot',
    },
    {
      id: 'allcalculatoronline',
      name: 'All Calculator Online',
      category: 'WordPress',
      categoryLabel: 'Custom Theme & Full Functional Web App',
      contribution:
        'Full functional WordPress custom theme development featuring comprehensive mathematical, financial, and utility calculation tools.',
      technologies: 'WordPress · Custom Theme · JavaScript · PHP · Responsive UI',
      liveUrl: 'https://allcalculatoronline.com/',
      image: allcalculatorImg,
      imageAlt: 'All Calculator Online tools website desktop screenshot',
    },
    {
      id: 'planttraw',
      name: 'Plantraw',
      category: 'React',
      categoryLabel: 'Frontend Web Application',
      contribution:
        'Modern high-performance web frontend built with React for an organic nutrition brand, featuring rich media showcases and fluid interactions.',
      technologies: 'React · CSS3 · Modern JavaScript · Responsive Layout',
      liveUrl: 'https://planttraw.vercel.app/',
      image: planttrawImg,
      imageAlt: 'Plantraw organic nutrition website desktop screenshot',
    },
    {
      id: 'digitizingtech',
      name: 'Digitizing Tech',
      category: 'Elementor',
      categoryLabel: 'Agency Website',
      contribution:
        'Built full agency website with Elementor Pro, focusing on fast loading, modern typography, and clean section flow.',
      technologies: 'WordPress · Elementor Pro · Custom CSS',
      liveUrl: 'https://digitizingtech.com/',
      image: digitizingtechImg,
      imageAlt: 'Digitizing Tech agency website desktop screenshot',
    },
    {
      id: 'softechventures',
      name: 'Softech Ventures',
      category: 'WordPress',
      categoryLabel: 'Creative Studio Website',
      contribution:
        'WordPress theme customization, responsive styling, and layout tuning for a creative engineering studio.',
      technologies: 'WordPress · Custom Theme · JavaScript · CSS3',
      liveUrl: 'https://softechventures.com/',
      image: softechventuresImg,
      imageAlt: 'Softech Ventures studio website desktop screenshot',
    },
    {
      id: 'amista',
      name: 'Amista',
      category: 'WordPress',
      categoryLabel: 'WordPress & Custom Theme',
      contribution:
        'Theme customization, responsive structure, and typography calibration for a corporate advisory web platform.',
      technologies: 'WordPress · Custom Theme · HTML5 · CSS3',
      liveUrl: 'https://staging.souloftware.com/amista.info/',
      image: amistaImg,
      imageAlt: 'Amista corporate advisory website desktop screenshot',
    },
    {
      id: 'thronixstudio',
      name: 'Thronix Studio',
      category: 'WordPress',
      categoryLabel: 'Digital Agency',
      contribution:
        'Theme customization, responsive alignment, and cross-browser testing for a digital media agency.',
      technologies: 'WordPress · Custom Theme · HTML5 · CSS3',
      liveUrl: 'http://thronixstudio.com/',
      image: thronixstudioImg,
      imageAlt: 'Thronix Studio website desktop screenshot',
    },
    {
      id: 'mazizcpa',
      name: 'M Aziz CPA',
      category: 'Elementor',
      categoryLabel: 'Professional Services',
      contribution:
        'Built accounting and tax advisory firm website with Elementor Pro, structured for trust and clean readability.',
      technologies: 'WordPress · Elementor Pro · Responsive Layouts',
      liveUrl: 'http://mazizcpa.com/',
      image: mazizcpaImg,
      imageAlt: 'M Aziz CPA firm website desktop screenshot',
    },
    {
      id: 'shaheryar-international',
      name: 'Shaheryar International',
      category: 'Elementor',
      categoryLabel: 'Corporate Trade Website',
      contribution:
        'Corporate website developed with Elementor Pro for an international trading and distribution company.',
      technologies: 'WordPress · Elementor Pro · Custom Styling',
      liveUrl: 'https://shaheryarinternational.com/',
      image: shaheryarImg,
      imageAlt: 'Shaheryar International corporate website desktop screenshot',
    },
    {
      id: 'slimeeze',
      name: 'Slimeeze',
      category: 'Elementor',
      categoryLabel: 'Product Showcase',
      contribution:
        'Product website built with Elementor Pro with playful visual presentation, clean navigation, and mobile optimization.',
      technologies: 'WordPress · Elementor Pro · Custom CSS',
      liveUrl: 'http://staging.souloftware.com/slimeeze/',
      image: slimeezeImg,
      imageAlt: 'Slimeeze product showcase website desktop screenshot',
    },
    {
      id: 'ra-packages',
      name: 'RA Packages',
      category: 'Elementor',
      categoryLabel: 'Packaging & Manufacturing Website',
      contribution:
        'Corporate packaging solutions website built with Elementor Pro, featuring custom service showcases, product galleries, and responsive layout styling.',
      technologies: 'WordPress · Elementor Pro · Custom CSS · Responsive Design',
      liveUrl: 'https://ra-packages.com/',
      image: raPackagesImg,
      imageAlt: 'RA Packages corporate website desktop screenshot',
    },
    {
      id: 'writersofusa',
      name: 'Writers of USA',
      category: 'Elementor',
      categoryLabel: 'Content & Publishing Agency',
      contribution:
        'Creative content and book publishing agency website developed with Elementor Pro, featuring dynamic service modules and high-converting layouts.',
      technologies: 'WordPress · Elementor Pro · Responsive Design · Custom UI',
      liveUrl: 'https://staging.souloftware.com/writersofusa/',
      image: writersofusaImg,
      imageAlt: 'Writers of USA agency website desktop screenshot',
    },
    {
      id: 'coffee-supply',
      name: 'Coffee Supply',
      category: 'Elementor',
      categoryLabel: 'Commercial Supply & E-Commerce',
      contribution:
        'Commercial coffee equipment and beverage supply platform built with Elementor Pro, with structured catalogs, clean typography, and fast inquiry flows.',
      technologies: 'WordPress · Elementor Pro · WooCommerce · Custom Styling',
      liveUrl: 'https://staging.souloftware.com/coffee-supply/',
      image: coffeeSupplyImg,
      imageAlt: 'Coffee Supply equipment website desktop screenshot',
    },
    {
      id: 'apex-football',
      name: 'Apex Football Academy',
      category: 'React',
      categoryLabel: 'Frontend Application',
      contribution:
        'Built responsive web frontend using React and modern CSS for a sports academy training platform.',
      technologies: 'React · TypeScript · CSS3 · Responsive UI',
      liveUrl: 'https://football-rose-iota.vercel.app/',
      image: footballRoseImg,
      imageAlt: 'Apex Football Academy web application desktop screenshot',
    },
    {
      id: 'laura-thomas',
      name: 'Laura Thomas Portfolio',
      category: 'React',
      categoryLabel: 'Portfolio Build',
      contribution:
        'High-end personal portfolio built with React featuring clean editorial grid layout and video showcases.',
      technologies: 'React · Modern JavaScript · Responsive Layouts',
      liveUrl: 'https://laura-thomas-portfolio.vercel.app/',
      image: lauraThomasImg,
      imageAlt: 'Laura Thomas portfolio website desktop screenshot',
    },
    {
      id: 'ruby-artist',
      name: 'Ruby Artist Portfolio',
      category: 'React',
      categoryLabel: 'Creative Portfolio',
      contribution:
        'Frontend development for a video editor and colorist portfolio with dark-mode aesthetic and smooth media presentation.',
      technologies: 'React · CSS Modules · Responsive Design',
      liveUrl: 'https://ruby-protfolio.vercel.app/',
      image: rubyPortfolioImg,
      imageAlt: 'Ruby Artist portfolio website desktop screenshot',
    },
    {
      id: 'grace-portfolio',
      name: 'Grace Portfolio',
      category: 'React',
      categoryLabel: 'Editorial Portfolio',
      contribution:
        'Editorial portfolio built with React for a cinematic video editor, featuring clean typography and minimal UI.',
      technologies: 'React · CSS3 · Web Standards',
      liveUrl: 'https://grace-protfolio.vercel.app/',
      image: gracePortfolioImg,
      imageAlt: 'Grace portfolio website desktop screenshot',
    },
  ] as readonly ProjectItem[],
} as const;
