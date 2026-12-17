import { Link, useLoaderData } from 'react-router';
import { loadUserStoryRouteData } from '../../utils/storyload.js';
import { getPageMeta } from '../../utils/meta.js';
import NotFound from '../not-found-page/NotFoundPage.jsx';
import Testimonial from '../../components/testimonial/Testimonial.jsx';
import './StoryPage.css';

const BASE_URL = 'https://stories.jenkins.io';

export const loader = loadUserStoryRouteData;

export function ErrorBoundary() {
  return <NotFound />;
}

export function meta({ data }) {
  const story = data?.story ?? {};
  const pageTitle = story.title ?? data?.title ?? 'Jenkins User Story';
  const tagLine = story.tag_line ?? data?.tag_line ?? '';
  const image = data?.image
    ? `${BASE_URL}${data.image}`
    : `${BASE_URL}/opengraph.png`;

  return getPageMeta([
    { title: pageTitle },
    { name: 'description', content: tagLine },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: tagLine },
    { property: 'og:image', content: image },
    {
      property: 'og:url',
      content: `${BASE_URL}/user-story/${data?.slug ?? ''}`,
    },
  ]);
}

const titles = {
  build_tools: 'Build Tools',
  community_supports: 'Community Support',
  company_website: 'Company Website',
  industries: 'Industries',
  organization: 'Organization',
  platforms: 'Platforms',
  plugins: 'Custom Plugins',
  programming_languages: 'Programming Languages',
  project_funding: 'Project Funding',
  project_website: 'Project Website',
  summary: 'Summary',
  team_members: 'Team Members',
  version_control_systems: 'Version Control System',
};

const fields = [
  'organization',
  'company_website',
  'team_members',
  'project_website',
  'project_funding',
  'summary',
  'industries',
  'programming_languages',
  'platforms',
  'version_control_systems',
  'build_tools',
  'plugins',
  'community_supports',
];

const formatField = value => {
  const makeLink = (url, text) => (
    <a
      href={url.startsWith('http') ? url : `http://${url}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {text || url}
    </a>
  );

  const markdownMatch = value.match(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
  if (markdownMatch) {
    const text = value
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/, '')
      .replace(/,?\s*$/, '')
      .trim();
    return (
      <>
        {text && `${text} `}
        {makeLink(markdownMatch[2], markdownMatch[1])}
      </>
    );
  }

  const angleUrls = [...value.matchAll(/<(https?:\/\/[^>]+)>/g)];
  if (angleUrls.length > 0) {
    const text = value
      .replace(/,?\s*(and\s*)?<https?:\/\/[^>]+>;?/g, '')
      .trim();
    return (
      <>
        {text && `${text} `}
        {angleUrls.map((match, i) => (
          <span key={i}>
            {makeLink(match[1])}
            {i < angleUrls.length - 1 && ' and '}
          </span>
        ))}
      </>
    );
  }

  const quoteSepMatch = value.match(
    /^(.+?)\s*["""]\s*((?:https?:\/\/|www\.)\S+)$/,
  );
  if (quoteSepMatch) {
    return (
      <>
        {quoteSepMatch[1].trim()} {makeLink(quoteSepMatch[2])}
      </>
    );
  }

  const plainHttpMatch = value.match(/^(.*?),?\s*(https?:\/\/\S+?)\/?$/);
  if (plainHttpMatch && plainHttpMatch[2]) {
    const text = plainHttpMatch[1].trim();
    return (
      <>
        {text && `${text} `}
        {makeLink(plainHttpMatch[2])}
      </>
    );
  }

  const domainMatch = value.match(
    /^(.*?),?\s*((?:www\.)?[\w-]+\.(?:com|org|net|io|nl|pl|id|br|ps|jo|dk|au|fr|de|ch|uk)\/?\S*)$/i,
  );
  if (domainMatch && domainMatch[2]) {
    const text = domainMatch[1].trim();
    return (
      <>
        {text && `${text} `}
        {makeLink(domainMatch[2])}
      </>
    );
  }

  return value;
};

const formatValue = value => {
  if (value == null) return null;

  if (Array.isArray(value)) {
    return value.map((item, index) => (
      <span key={index}>
        {index > 0 && ', '}
        {formatValue(item)}
      </span>
    ));
  }

  if (typeof value === 'object') {
    return JSON.stringify(value, null, 2);
  }

  return formatField(String(value));
};

export default function StoryPage() {
  const data = useLoaderData();
  const story = data?.story ?? {};
  const authoredBy =
    story.authored_by ?? story.author ?? data?.authored_by ?? data?.author;
  const tagLine = story.tag_line ?? data?.tag_line;
  const metadata = data?.metadata ?? {};
  const body = data?.body_content ?? {};
  const htmlParagraphs = Array.isArray(body.paragraphs) ? body.paragraphs : [];
  const storyImageSrc = data?.image ?? null;
  const metadataFields = fields.filter(field => metadata[field]);
  const hasImage = Boolean(storyImageSrc);
  const hasMetadata = metadataFields.length > 0;
  const quotes = Array.isArray(data?.quotes) ? data.quotes : [];
  const testimonial = quotes[0];
  const quoteImage = data?.quoteImage ?? null;
  const hasTestimonial = Boolean(testimonial?.content && testimonial?.from);
  const pageTitle = story.title ?? data?.title ?? 'Jenkins User Story';

  return (
    <>
      <div className="story-navigation">
        {data?.prev && (
          <Link to={`/user-story/${data.prev.slug}`} className="story-link">
            ←{' '}
            {data.prev.title.replace('Jenkins is the way', '') ||
              'Previous story'}
          </Link>
        )}

        {data?.next && (
          <Link
            to={`/user-story/${data.next.slug}`}
            className="story-link next-link"
          >
            {data.next.title.replace('Jenkins is the way', '') || 'Next story'}{' '}
            →
          </Link>
        )}
      </div>

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="breadcrumb-link" aria-label="Home">
          <svg
            className="breadcrumb-home-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
          </svg>
        </Link>
        <span className="breadcrumb-separator" aria-hidden="true">/</span>
        <Link to="/all" className="breadcrumb-link">
          User stories
        </Link>
        <span className="breadcrumb-separator" aria-hidden="true">/</span>
        <span className="breadcrumb-current" aria-current="page">{pageTitle}</span>
      </nav>

      <main className="story-container">
        <header className="story-header">
          <h1 className="story-title">
            {story.title ?? data?.title ?? 'Untitled'}
          </h1>

          {tagLine && <p className="story-tagline">{tagLine}</p>}

          <p className="story-author">
            Authored by <strong>{authoredBy || 'Unknown'}</strong>
          </p>
        </header>

        {metadata.title && (
          <section className="metadata-title-box">
            <strong>{metadata.title}</strong>
          </section>
        )}

        {(hasImage || hasMetadata) && (
          <section className="metadata-with-image">
            {hasImage && (
              <div className="story-image-wrapper">
                <img
                  src={storyImageSrc}
                  alt={story.title ?? data?.title ?? 'Story image'}
                  className="story-image"
                  loading="lazy"
                />
              </div>
            )}

            {hasMetadata && (
              <div className="metadata-grid">
                {metadataFields.map(field => (
                  <div key={field} className="metadata-row">
                    <strong>{titles[field] || field}:</strong>{' '}
                    <span>{formatValue(metadata[field])}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="story-content">
          {body.title && <h2 className="story-content-title">{body.title}</h2>}

          {htmlParagraphs.map((paragraph, index) => (
            <div
              key={index}
              className="story-paragraph"
              dangerouslySetInnerHTML={{
                __html: paragraph,
              }}
            />
          ))}

          {hasTestimonial && (
            <Testimonial from={testimonial.from} image={quoteImage}>
              {testimonial.content}
            </Testimonial>
          )}
        </section>
      </main>
    </>
  );
}
