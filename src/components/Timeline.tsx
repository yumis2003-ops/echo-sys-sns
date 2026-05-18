import React, { useState } from 'react';
import { useAppContext } from '../lib/AppContext';
import { generateMockResponses } from '../lib/mockGenerator';
import { Heart, Repeat, MessageSquare, Send } from 'lucide-react';

export const Timeline: React.FC = () => {
  const { profile, posts, addPost } = useAppContext();
  const [postContent, setPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = () => {
    if (!postContent.trim()) return;
    
    setIsPosting(true);
    
    // Simulate network delay
    setTimeout(() => {
      const mockResponses = generateMockResponses();
      addPost(postContent, mockResponses);
      setPostContent('');
      setIsPosting(false);
    }, 600);
  };

  const formatNumber = (num: number) => {
    if (num >= 10000) return (num / 10000).toFixed(1) + '万';
    return new Intl.NumberFormat('ja-JP').format(num);
  };

  const formatTime = (timestamp: number) => {
    return new Intl.DateTimeFormat('ja-JP', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(timestamp));
  };

  return (
    <div className="flex-col" style={{ gap: '48px' }}>
      
      {/* Post Input Area */}
      <div className="card">
        <div className="flex-row" style={{ alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
          {profile.avatarUrl ? (
            <img src={profile.avatarUrl} alt="Avatar" className="avatar" />
          ) : (
            <div className="avatar" />
          )}
          <textarea
            className="textarea-field"
            placeholder="今何してる？"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            rows={3}
            style={{ resize: 'none' }}
          />
        </div>
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <button 
            className="btn-primary flex-row gap-2" 
            onClick={handlePost}
            disabled={!postContent.trim() || isPosting}
          >
            {isPosting ? 'POSTING...' : 'POST'}
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Timeline Posts */}
      <div className="flex-col" style={{ gap: '24px' }}>
        {posts.length === 0 ? (
          <div className="text-small" style={{ textAlign: 'center', marginTop: '48px' }}>
            まだ投稿がありません。最初の投稿をしてみましょう。
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} className="card flex-col" style={{ gap: '24px' }}>
              
              {/* Post Header */}
              <div className="flex-row gap-4" style={{ alignItems: 'flex-start' }}>
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt="Avatar" className="avatar" />
                ) : (
                  <div className="avatar" />
                )}
                <div className="flex-col" style={{ gap: '4px', flex: 1 }}>
                  <div className="flex-row gap-2" style={{ alignItems: 'baseline' }}>
                    <span style={{ fontWeight: 600 }}>{profile.name}</span>
                    <span className="text-small">{profile.handle}</span>
                    <span className="text-small">·</span>
                    <span className="text-small">{formatTime(post.createdAt)}</span>
                  </div>
                  <div style={{ fontSize: '18px', whiteSpace: 'pre-wrap' }}>
                    {post.content}
                  </div>
                </div>
              </div>

              {/* Engagement Stats */}
              <div className="flex-row gap-4" style={{ borderTop: '1px solid var(--border-default)', borderBottom: '1px solid var(--border-default)', padding: '12px 0' }}>
                <div className="flex-row gap-2 text-secondary hover-dim" style={{ cursor: 'pointer' }}>
                  <Heart size={18} />
                  <span className="display-text">{formatNumber(post.likes)}</span>
                </div>
                <div className="flex-row gap-2 text-secondary hover-dim" style={{ cursor: 'pointer', marginLeft: '24px' }}>
                  <Repeat size={18} />
                  <span className="display-text">{formatNumber(post.reposts)}</span>
                </div>
                <div className="flex-row gap-2 text-secondary hover-dim" style={{ cursor: 'pointer', marginLeft: '24px' }}>
                  <MessageSquare size={18} />
                  <span className="display-text">{formatNumber(post.comments.length * 100)}</span> {/* Make it look like there are tons of comments */}
                </div>
              </div>

              {/* Comments Section */}
              <div className="flex-col gap-4">
                <span className="text-small" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Recent Replies
                </span>
                {post.comments.slice(0, 5).map(comment => (
                  <div key={comment.id} className="flex-row gap-4" style={{ alignItems: 'flex-start' }}>
                    <div className="avatar" style={{ width: '32px', height: '32px' }} />
                    <div className="flex-col" style={{ gap: '2px' }}>
                      <div className="flex-row gap-2" style={{ alignItems: 'baseline' }}>
                        <span className="text-small" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{comment.author}</span>
                        <span className="text-small">· {formatTime(comment.createdAt)}</span>
                      </div>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        {comment.content}
                      </div>
                    </div>
                  </div>
                ))}
                {post.comments.length > 5 && (
                  <div className="text-small" style={{ color: 'var(--focus-ring)', cursor: 'pointer' }}>
                    Show more replies...
                  </div>
                )}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};
