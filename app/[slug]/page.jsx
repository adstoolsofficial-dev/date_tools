import fs from 'fs';
import path from 'path';

// هذه الدالة تخبر Next.js بالصفحات التي يجب توليدها عند عمل Build
export async function generateStaticParams() {
  const configPath = path.join(process.cwd(), 'config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (config.customPages) {
      return Object.keys(config.customPages).map((slug) => ({
        slug: slug,
      }));
    }
  }
  return [];
}

// دالة توليد الـ SEO (العنوان والوصف) بناء على ما كتبته في لوحة التحكم
export async function generateMetadata({ params }) {
  const configPath = path.join(process.cwd(), 'config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    const pageData = config.customPages?.[params.slug];
    if (pageData) {
      return {
        title: pageData.seoTitle || pageData.title,
        description: pageData.seoDesc,
        keywords: pageData.seoKeywords,
      };
    }
  }
  return { title: 'صفحة غير موجودة' };
}

export default function DynamicPage({ params }) {
  const configPath = path.join(process.cwd(), 'config.json');
  let pageData = null;

  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    pageData = config.customPages?.[params.slug];
  }

  if (!pageData) {
    return <div style={{textAlign: 'center', padding: '50px'}}><h1>الصفحة غير موجودة 404</h1></div>;
  }

  return (
    <div className="container">
        <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" className="control-btn" style={{ textDecoration: 'none', width: 'auto', padding: '0 15px' }}>
                <i className="fa-solid fa-arrow-right"></i> العودة
            </a>
            <h1>{pageData.title}</h1>
            <div style={{ width: '80px' }}></div>
        </div>

        <div className="card" style={{ lineHeight: '1.8', textAlign: 'right' }}>
            {/* عرض محتوى HTML الذي كتبناه في لوحة التحكم */}
            <div dangerouslySetInnerHTML={{ __html: pageData.content }} />
        </div>
    </div>
  );
}