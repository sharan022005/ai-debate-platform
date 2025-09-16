-- Insert sample modules
INSERT INTO modules (id, title, description, difficulty, grade_level, total_lessons, total_xp, icon, order_index) VALUES
('fundamentals', 'Debate Fundamentals', 'Learn the basic structure, formats, and rules of formal debating', 'Beginner', 'Middle School', 8, 800, 'BookOpen', 1),
('arguments', 'Argument Construction', 'Master the art of building compelling arguments and effective rebuttals', 'Intermediate', 'High School', 10, 1200, 'Target', 2),
('fallacies', 'Logical Fallacies', 'Learn to identify and avoid common logical fallacies in debates', 'Advanced', 'High School', 12, 1500, 'AlertTriangle', 3);

-- Insert sample lessons for fundamentals module
INSERT INTO lessons (id, module_id, title, type, difficulty, grade_level, duration, xp_reward, content, order_index) VALUES
('what-is-debate', 'fundamentals', 'What is Debate?', 'content', 'Beginner', 'Middle School', 10, 50, 
'{"text": "Debate is a structured argument where two or more parties present opposing viewpoints on a specific topic.", "keyPoints": ["Structured format with specific rules", "Two opposing sides: Affirmative and Negative", "Evidence-based arguments", "Time limits for speeches", "Judged on logic, evidence, and delivery"]}', 1),

('debate-structure', 'fundamentals', 'Basic Debate Structure', 'interactive', 'Beginner', 'Middle School', 15, 100,
'{"question": "In a standard debate format, what comes after the opening statements?", "options": ["Closing arguments", "Cross-examination", "Rebuttals", "Audience questions"], "correct": 2, "explanation": "After opening statements, debaters typically present rebuttals where they address and counter the opposing side arguments."}', 2),

('debate-formats', 'fundamentals', 'Types of Debate Formats', 'content', 'Beginner', 'Middle School', 20, 150,
'{"text": "There are several popular debate formats, each with its own rules and structure:", "keyPoints": ["Parliamentary Debate: British and American styles", "Policy Debate: Focus on government policy changes", "Lincoln-Douglas: Value-based philosophical debates", "Public Forum: Accessible format for general audiences", "Oxford Style: Traditional formal debate format"]}', 3);

-- Insert sample achievements
INSERT INTO achievements (id, title, description, icon, points, rarity, criteria) VALUES
('first-debate', 'First Steps', 'Complete your first debate practice session', 'BookOpen', 50, 'Common', '{"type": "debate_sessions", "count": 1}'),
('perfect-score', 'Perfect Debater', 'Score 100% on a practice session', 'Star', 200, 'Rare', '{"type": "perfect_score", "count": 1}'),
('fallacy-hunter', 'Fallacy Hunter', 'Identify 10 logical fallacies in opponent arguments', 'Target', 100, 'Uncommon', '{"type": "fallacies_detected", "count": 10}'),
('master-debater', 'Master Debater', 'Complete all learning modules', 'Award', 500, 'Legendary', '{"type": "modules_completed", "count": 3}'),
('social-butterfly', 'Social Butterfly', 'Participate in 5 group debates', 'Users', 150, 'Uncommon', '{"type": "group_debates", "count": 5}'),
('champion', 'Debate Champion', 'Win 10 competitive debates', 'Trophy', 300, 'Epic', '{"type": "debates_won", "count": 10}');
