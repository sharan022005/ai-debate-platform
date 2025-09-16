-- Function to increment user XP
CREATE OR REPLACE FUNCTION increment_user_xp(user_id UUID, xp_amount INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE users 
  SET 
    total_xp = total_xp + xp_amount,
    total_points = total_points + (xp_amount / 2),
    updated_at = NOW()
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate user level based on XP
CREATE OR REPLACE FUNCTION calculate_user_level(xp INTEGER)
RETURNS VARCHAR(20) AS $$
BEGIN
  CASE 
    WHEN xp < 100 THEN RETURN 'Novice';
    WHEN xp < 500 THEN RETURN 'Apprentice';
    WHEN xp < 1000 THEN RETURN 'Debater';
    WHEN xp < 2500 THEN RETURN 'Advanced';
    WHEN xp < 5000 THEN RETURN 'Expert';
    ELSE RETURN 'Master';
  END CASE;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update user level when XP changes
CREATE OR REPLACE FUNCTION update_user_level()
RETURNS TRIGGER AS $$
BEGIN
  NEW.user_level = calculate_user_level(NEW.total_xp);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_user_level
  BEFORE UPDATE ON users
  FOR EACH ROW
  WHEN (OLD.total_xp IS DISTINCT FROM NEW.total_xp)
  EXECUTE FUNCTION update_user_level();

-- Function to get leaderboard
CREATE OR REPLACE FUNCTION get_leaderboard(limit_count INTEGER DEFAULT 10)
RETURNS TABLE (
  id UUID,
  username VARCHAR(50),
  full_name VARCHAR(100),
  user_level VARCHAR(20),
  total_xp INTEGER,
  total_points INTEGER,
  total_achievements BIGINT,
  rank INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.username,
    u.full_name,
    u.user_level,
    u.total_xp,
    u.total_points,
    COUNT(ua.id) as total_achievements,
    ROW_NUMBER() OVER (ORDER BY u.total_xp DESC)::INTEGER as rank
  FROM users u
  LEFT JOIN user_achievements ua ON u.id = ua.user_id AND ua.is_earned = true
  GROUP BY u.id, u.username, u.full_name, u.user_level, u.total_xp, u.total_points
  ORDER BY u.total_xp DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
