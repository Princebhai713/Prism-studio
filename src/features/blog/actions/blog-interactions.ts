'use server';

import { query } from '@/lib/db';
import { revalidatePath } from 'next/cache';

/**
 * Handles Social Interactions for Blogs (Likes, Comments, Bookmarks).
 * Uses visitorId for cross-session persistence.
 */

export async function toggleLike(blogId: number, visitorId: string) {
  try {
    const safeVisitorId = visitorId?.trim() || 'anonymous';
    const existing = await query(
      'SELECT id FROM blog_likes WHERE blog_id = $1 AND session_id = $2',
      [blogId, safeVisitorId]
    );

    if (existing.rows.length > 0) {
      await query('DELETE FROM blog_likes WHERE id = $1', [existing.rows[0].id]);
      return { success: true, action: 'unliked' as const };
    } else {
      await query(
        'INSERT INTO blog_likes (blog_id, session_id) VALUES ($1, $2)',
        [blogId, safeVisitorId]
      );
      return { success: true, action: 'liked' as const };
    }
  } catch (e) {
    console.error('Like toggle error:', e);
    return { success: false, error: 'Unable to update like right now. Please try again.' };
  }
}

export async function toggleBookmark(blogId: number, visitorId: string) {
  try {
    const safeVisitorId = visitorId?.trim() || 'anonymous';
    const existing = await query(
      'SELECT id FROM blog_bookmarks WHERE blog_id = $1 AND session_id = $2',
      [blogId, safeVisitorId]
    );

    if (existing.rows.length > 0) {
      await query('DELETE FROM blog_bookmarks WHERE id = $1', [existing.rows[0].id]);
      return { success: true, action: 'unbookmarked' as const };
    } else {
      await query(
        'INSERT INTO blog_bookmarks (blog_id, session_id) VALUES ($1, $2)',
        [blogId, safeVisitorId]
      );
      return { success: true, action: 'bookmarked' as const };
    }
  } catch (e) {
    console.error('Bookmark toggle error:', e);
    return { success: false, error: 'Unable to update bookmark right now. Please try again.' };
  }
}

export async function addComment(blogId: number, authorName: string, content: string) {
  const cleanName = authorName?.trim();
  const cleanContent = content?.trim();

  if (!cleanName || !cleanContent) {
    return { success: false, error: 'Please enter both your name and comment.' };
  }

  try {
    await query(
      'INSERT INTO blog_comments (blog_id, author_name, content, status) VALUES ($1, $2, $3, $4)',
      [blogId, cleanName.slice(0, 100), cleanContent.slice(0, 2000), 'approved']
    );
    revalidatePath('/blog');
    return { success: true };
  } catch (e) {
    console.error('Comment error:', e);
    return { success: false, error: 'Unable to post your comment right now. Please try again.' };
  }
}

export async function getBlogStats(blogId: number, visitorId?: string) {
  try {
    const likes = await query('SELECT COUNT(*) FROM blog_likes WHERE blog_id = $1', [blogId]);
    const comments = await query(
      'SELECT * FROM blog_comments WHERE blog_id = $1 AND status = $2 ORDER BY created_at DESC',
      [blogId, 'approved']
    );

    let isLiked = false;
    let isBookmarked = false;

    if (visitorId) {
      const likedRes = await query(
        'SELECT id FROM blog_likes WHERE blog_id = $1 AND session_id = $2',
        [blogId, visitorId]
      );
      isLiked = likedRes.rows.length > 0;

      const bookRes = await query(
        'SELECT id FROM blog_bookmarks WHERE blog_id = $1 AND session_id = $2',
        [blogId, visitorId]
      );
      isBookmarked = bookRes.rows.length > 0;
    }

    return {
      likeCount: parseInt(likes.rows[0]?.count || '0', 10) || 0,
      comments: comments.rows || [],
      userInteractions: { isLiked, isBookmarked },
    };
  } catch (e) {
    console.error('Blog stats error:', e);
    return { likeCount: 0, comments: [], userInteractions: { isLiked: false, isBookmarked: false } };
  }
}
