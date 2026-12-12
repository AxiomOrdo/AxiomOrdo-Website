-- Run with read-only access to the Signal portal database, in UTC.
-- Counts by day of check creation. Later outcomes update the original cohort.
-- Each check counts at most once per stage, even with multiple orders.
WITH outcomes AS (
  SELECT assessment_id,
         MAX(CASE WHEN session_id <> '' THEN 1 ELSE 0 END) AS checkout,
         MAX(CASE WHEN paid_at IS NOT NULL THEN 1 ELSE 0 END) AS paid
    FROM signal_portal_order
   WHERE payment_mode = 'live' AND item = 'auto_report'
   GROUP BY assessment_id
)
SELECT DATE(c.created) AS check_day,
       COUNT(*) AS checks_created,
       SUM(CASE WHEN s.state = 'complete' AND s.grade IN ('A','B','C','D','E')
                THEN 1 ELSE 0 END) AS checks_graded,
       SUM(COALESCE(o.checkout, 0)) AS checks_with_checkout,
       SUM(COALESCE(o.paid, 0)) AS checks_with_payment
  FROM signal_portal_check c
  JOIN signal_portal_scan s ON s.id = c.scan_id
  LEFT JOIN outcomes o ON o.assessment_id = c.id
 WHERE s.page_limit = 50
 GROUP BY DATE(c.created)
 ORDER BY check_day DESC;
