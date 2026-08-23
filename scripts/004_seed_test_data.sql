-- Seed test data for development

-- Insert test categories
INSERT INTO categories (name, slug, description) VALUES
('Politics', 'politics', 'Political news, analysis, and commentary'),
('Current Affairs', 'current-affairs', 'National and international current affairs'),
('Sports', 'sports', 'Sports news, scores, and analysis'),
('Others', 'others', 'Stories that fall outside the main sections'),
('Technology', 'technology', 'Latest developments in tech, AI, and innovation'),
('Business', 'business', 'Business, finance, and market news'),
('Science', 'science', 'Scientific discoveries and research'),
('Health', 'health', 'Health, medicine, and wellness news'),
('Culture', 'culture', 'Arts, entertainment, and cultural events')
ON CONFLICT (slug) DO NOTHING;

-- Insert test tags
INSERT INTO tags (name, slug) VALUES
('Breaking News', 'breaking-news'),
('Analysis', 'analysis'),
('Opinion', 'opinion'),
('Feature', 'feature'),
('Interview', 'interview'),
('Investigation', 'investigation')
ON CONFLICT (slug) DO NOTHING;

-- Insert test settings
INSERT INTO settings (key, value) VALUES
('site_title', 'Voice of Truth'),
('site_description', 'In-depth reporting and analysis on the stories that shape our world'),
('posts_per_page', '10'),
('enable_comments', 'false')
ON CONFLICT (key) DO NOTHING;
