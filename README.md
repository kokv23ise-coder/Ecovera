# Ecovera

Premium sustainable packaging solutions made from areca leaf, offering eco-friendly alternatives to single-use plastics.

## Features

- 🌱 100% biodegradable and compostable
- 🍽️ Food-safe and durable
- 🌍 Reduces plastic waste
- 👩‍🌾 Supports local communities

## Getting Started

### Prerequisites

- Node.js 14.x or higher
- npm 6.x or higher

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ecoleaf-packaging.git
   cd ecoleaf-packaging
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   NODE_ENV=development
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

For production:
```bash
npm start
```

## Project Structure

```
ecoleaf-packaging/
├── public/                 # Static files
│   ├── assets/             # Images, PDFs, etc.
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Main styles
│   └── script.js           # Client-side JavaScript
├── server.js              # Express server
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## Adding Content

### Images
Place your images in the `public/assets/` directory:
- `logo.png` (200x50px, transparent background)
- `favicon.png` (32x32px or 64x64px)
- `hero.jpg` (1920x1080px, landscape)
- `product1.jpg`, `product2.jpg`, `product3.jpg` (800x800px, square)
- `gallery1.jpg` through `gallery4.jpg` (1200x800px, landscape)

### Research Report
Place your research report as `research-report.pdf` in the `public/assets/` directory.

## Image Generation Prompts

### Hero/Product/Gallery Images
```
A high-resolution photograph of [subject] with the following characteristics:
- Subject: [Areca leaf plates/Areca leaf artisans/Composting process]
- Style: Professional product photography
- Lighting: Natural daylight, soft shadows
- Background: Clean white or natural textures
- Colors: Earthy tones, greens, browns
- Composition: Well-framed with negative space for text
- Mood: Sustainable, natural, premium
- Aspect Ratio: 16:9 for hero, 1:1 for products, 3:2 for gallery
- Resolution: Minimum 1920x1080px
- File Format: High-quality JPG or PNG
```

### Research Report Content Prompt
```
Create a comprehensive 8-10 page research report in PDF format titled "Sustainable Packaging Solutions: The Case for Areca Leaf Products" with the following sections:

1. Executive Summary (1 page)
   - Overview of areca leaf as a sustainable material
   - Key findings and recommendations

2. Introduction (1 page)
   - Problem statement: Environmental impact of single-use plastics
   - Purpose and scope of the research

3. Lifecycle Analysis (2 pages)
   - Raw material sourcing (areca leaf collection)
   - Manufacturing process
   - Distribution and use
   - End-of-life options (composting, biodegradation)
   - Carbon footprint comparison with conventional plastics

4. Compostability Testing (1 page)
   - Testing methodology
   - Results and analysis
   - Time to degrade in various conditions

5. Socio-Economic Impact (1 page)
   - Benefits to local communities
   - Job creation potential
   - Case studies of successful implementations

6. Market Analysis (1 page)
   - Current market trends
   - Competitive landscape
   - Growth potential

7. Recommendations (1 page)
   - Implementation strategies
   - Policy recommendations
   - Future research directions

8. References (1 page)
   - APA formatted citations
   - Data sources and methodology

Formatting Requirements:
- Professional, clean layout with company branding
- Use Arial 11pt for body text, 14pt for headings
- Include relevant charts, graphs, and high-quality images
- Add page numbers and a table of contents
- Ensure proper citations throughout
- Save as print-ready PDF with crop marks and bleed
```

## Production Deployment

1. **Security**
   - Enable HTTPS
   - Set appropriate security headers
   - Implement proper CORS policies
   - Use environment variables for sensitive data

2. **Performance**
   - Enable gzip compression
   - Set up caching headers
   - Use a CDN for static assets
   - Implement proper logging and monitoring

3. **Scaling**
   - Use a process manager like PM2
   - Consider containerization with Docker
   - Set up load balancing for high traffic

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For inquiries, please contact hello@ecovera.com
