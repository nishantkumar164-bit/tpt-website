
import { Helmet } from "react-helmet-async";

const SITE_NAME = "The Power of Tarot";
const SITE_URL = "https://thepoweroftarot.com";

const SEO = ({
  title,
  description,
  path = "/",
  noIndex = false,
}) => {
  // Normalize the page path
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // Build canonical URL
  const canonicalUrl =
    normalizedPath === "/"
      ? SITE_URL
      : `${SITE_URL}${normalizedPath.replace(/\/+$/, "")}`;

  const pageTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Tarot Readings, Numerology & Spiritual Guidance`;

  const pageDescription =
    description ||
    "Explore tarot readings, numerology, Vastu guidance, and spiritual services with The Power of Tarot.";

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Search engine indexing */}
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large"
        }
      />

      {/* Open Graph - Facebook, WhatsApp etc. */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
    </Helmet>
  );
};

export default SEO;
