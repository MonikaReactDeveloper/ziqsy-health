const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generateWebsitePDF() {
  console.log('Starting PDF generation...');
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // Set viewport for consistent capture
  await page.setViewport({ width: 1200, height: 800 });
  
  const baseUrl = 'http://localhost:5000';
  
  // Pages to capture
  const pages = [
    { url: '/', name: 'Home Page', sections: ['Hero', 'Features', 'Methodology', 'Articles', 'Early Access'] },
    { url: '/article/1', name: 'Article 1 - Health Schedule' },
    { url: '/article/2', name: 'Article 2 - Biomarker Medicine' },
    { url: '/article/3', name: 'Article 3 - Visual Health Analysis' },
    { url: '/article/4', name: 'Article 4 - Personalized Medicine' },
    { url: '/article/5', name: 'Article 5 - Ancient Wisdom' },
    { url: '/article/6', name: 'Article 6 - Preventive Healthcare' }
  ];
  
  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ziqsy - Complete Website Design Documentation</title>
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 0;
          padding: 20px;
          background: #f8f9fa;
        }
        .cover-page {
          text-align: center;
          padding: 100px 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          margin-bottom: 40px;
          border-radius: 12px;
        }
        .cover-page h1 {
          font-size: 48px;
          font-weight: 300;
          margin-bottom: 20px;
        }
        .cover-page p {
          font-size: 18px;
          opacity: 0.9;
          margin-bottom: 10px;
        }
        .page-section {
          background: white;
          margin-bottom: 40px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .page-header {
          background: #2c3e50;
          color: white;
          padding: 20px 30px;
          font-size: 24px;
          font-weight: 600;
        }
        .page-content {
          padding: 0;
        }
        .screenshot {
          width: 100%;
          height: auto;
          display: block;
        }
        .toc {
          background: white;
          padding: 30px;
          margin-bottom: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .toc h2 {
          color: #2c3e50;
          margin-bottom: 20px;
        }
        .toc ul {
          list-style: none;
          padding: 0;
        }
        .toc li {
          padding: 8px 0;
          border-bottom: 1px solid #eee;
        }
        .toc li:last-child {
          border-bottom: none;
        }
        .footer {
          text-align: center;
          padding: 40px;
          color: #666;
          font-size: 14px;
        }
        @page {
          margin: 0;
        }
        .page-break {
          page-break-before: always;
        }
      </style>
    </head>
    <body>
      <div class="cover-page">
        <h1>Ziqsy</h1>
        <p>Complete Website Design Documentation</p>
        <p>Health Optimization Platform</p>
        <p>Generated: ${new Date().toLocaleDateString()}</p>
      </div>
      
      <div class="toc">
        <h2>Table of Contents</h2>
        <ul>
          ${pages.map((p, i) => `<li>${i + 1}. ${p.name}</li>`).join('')}
        </ul>
      </div>
  `;
  
  console.log('Capturing website pages...');
  
  for (let i = 0; i < pages.length; i++) {
    const pageInfo = pages[i];
    console.log(`Capturing: ${pageInfo.name}`);
    
    try {
      await page.goto(`${baseUrl}${pageInfo.url}`, { 
        waitUntil: 'networkidle0',
        timeout: 30000 
      });
      
      // Wait for animations and dynamic content
      await page.waitForTimeout(3000);
      
      // Take full page screenshot
      const screenshot = await page.screenshot({ 
        fullPage: true,
        type: 'png'
      });
      
      const base64Image = screenshot.toString('base64');
      
      htmlContent += `
        <div class="page-section ${i > 0 ? 'page-break' : ''}">
          <div class="page-header">${pageInfo.name}</div>
          <div class="page-content">
            <img src="data:image/png;base64,${base64Image}" class="screenshot" alt="${pageInfo.name}">
          </div>
        </div>
      `;
      
    } catch (error) {
      console.log(`Error capturing ${pageInfo.name}:`, error.message);
      htmlContent += `
        <div class="page-section ${i > 0 ? 'page-break' : ''}">
          <div class="page-header">${pageInfo.name}</div>
          <div class="page-content" style="padding: 40px; text-align: center; color: #666;">
            <p>Unable to capture this page</p>
            <p>Error: ${error.message}</p>
          </div>
        </div>
      `;
    }
  }
  
  htmlContent += `
      <div class="footer page-break">
        <p>Ziqsy - Health Optimization Platform</p>
        <p>Complete website design documentation generated on ${new Date().toLocaleString()}</p>
      </div>
    </body>
    </html>
  `;
  
  console.log('Generating PDF...');
  
  // Create a new page for PDF generation
  const pdfPage = await browser.newPage();
  await pdfPage.setContent(htmlContent, { waitUntil: 'networkidle0' });
  
  // Generate PDF
  await pdfPage.pdf({
    path: 'ziqsy-website-complete.pdf',
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0',
      right: '0',
      bottom: '0',
      left: '0'
    }
  });
  
  await browser.close();
  
  console.log('PDF generated successfully: ziqsy-website-complete.pdf');
}

generateWebsitePDF().catch(console.error);