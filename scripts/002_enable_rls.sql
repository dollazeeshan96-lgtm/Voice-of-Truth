-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Categories: Public read, admin write
CREATE POLICY "categories_select_public" ON categories FOR SELECT USING (true);
CREATE POLICY "categories_insert_admin" ON categories FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "categories_update_admin" ON categories FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "categories_delete_admin" ON categories FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Tags: Public read, admin write
CREATE POLICY "tags_select_public" ON tags FOR SELECT USING (true);
CREATE POLICY "tags_insert_admin" ON tags FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "tags_update_admin" ON tags FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "tags_delete_admin" ON tags FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Media: Users can view all, upload own
CREATE POLICY "media_select_public" ON media FOR SELECT USING (true);
CREATE POLICY "media_insert_authenticated" ON media FOR INSERT WITH CHECK (auth.uid() = uploaded_by);
CREATE POLICY "media_update_own" ON media FOR UPDATE USING (auth.uid() = uploaded_by);
CREATE POLICY "media_delete_own" ON media FOR DELETE USING (auth.uid() = uploaded_by);

-- Articles: Public read published, authors can manage own
CREATE POLICY "articles_select_published" ON articles FOR SELECT USING (
  status = 'published' OR auth.uid() = author_id OR
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
);
CREATE POLICY "articles_insert_authenticated" ON articles FOR INSERT WITH CHECK (
  auth.uid() = author_id AND
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'editor', 'author'))
);
CREATE POLICY "articles_update_own" ON articles FOR UPDATE USING (
  auth.uid() = author_id OR
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
);
CREATE POLICY "articles_delete_own" ON articles FOR DELETE USING (
  auth.uid() = author_id OR
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Article tags: Public read, authors can manage
CREATE POLICY "article_tags_select_public" ON article_tags FOR SELECT USING (true);
CREATE POLICY "article_tags_insert_author" ON article_tags FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM articles a
    WHERE a.id = article_id AND (
      a.author_id = auth.uid() OR
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
    )
  )
);
CREATE POLICY "article_tags_delete_author" ON article_tags FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM articles a
    WHERE a.id = article_id AND (
      a.author_id = auth.uid() OR
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'editor'))
    )
  )
);

-- Analytics: Public insert, admin read
CREATE POLICY "analytics_insert_public" ON analytics FOR INSERT WITH CHECK (true);
CREATE POLICY "analytics_select_admin" ON analytics FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Settings: Public read, admin write
CREATE POLICY "settings_select_public" ON settings FOR SELECT USING (true);
CREATE POLICY "settings_update_admin" ON settings FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Profiles: Users can view all, manage own
CREATE POLICY "profiles_select_public" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (auth.uid() = id);
