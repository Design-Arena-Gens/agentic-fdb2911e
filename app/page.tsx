'use client'

import { useState, useEffect } from 'react'
import { Calendar, Sparkles, Send, Clock, TrendingUp, MessageSquare, Image as ImageIcon, ChevronDown, Plus, Edit2, Trash2, Copy, BarChart3 } from 'lucide-react'
import { format, addDays } from 'date-fns'

type Platform = 'twitter' | 'linkedin' | 'instagram' | 'facebook'
type PostStatus = 'draft' | 'scheduled' | 'published'

interface Post {
  id: string
  content: string
  platforms: Platform[]
  scheduledTime: Date | null
  status: PostStatus
  hashtags: string[]
  imageUrl?: string
  aiGenerated?: boolean
}

interface ContentIdea {
  id: string
  title: string
  description: string
  category: string
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [currentPost, setCurrentPost] = useState<Post>({
    id: '',
    content: '',
    platforms: [],
    scheduledTime: null,
    status: 'draft',
    hashtags: [],
  })
  const [selectedTab, setSelectedTab] = useState<'create' | 'calendar' | 'analytics'>('create')
  const [showAIPanel, setShowAIPanel] = useState(false)
  const [aiPrompt, setAiPrompt] = useState('')
  const [contentIdeas, setContentIdeas] = useState<ContentIdea[]>([
    { id: '1', title: 'Behind the Scenes', description: 'Share your team\'s daily workflow', category: 'Engagement' },
    { id: '2', title: 'Industry Tips', description: 'Quick tips for your audience', category: 'Educational' },
    { id: '3', title: 'User Success Story', description: 'Highlight a customer win', category: 'Social Proof' },
    { id: '4', title: 'Product Update', description: 'Announce new features', category: 'Announcement' },
    { id: '5', title: 'Ask Me Anything', description: 'Engage with Q&A format', category: 'Engagement' },
  ])

  useEffect(() => {
    const savedPosts = localStorage.getItem('socialPosts')
    if (savedPosts) {
      const parsed = JSON.parse(savedPosts)
      setPosts(parsed.map((p: any) => ({
        ...p,
        scheduledTime: p.scheduledTime ? new Date(p.scheduledTime) : null
      })))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('socialPosts', JSON.stringify(posts))
  }, [posts])

  const generateAIContent = () => {
    const templates = [
      `🚀 Excited to share: ${aiPrompt}\n\nThis is a game-changer for our community! What do you think? 💭`,
      `📢 Announcement time!\n\n${aiPrompt}\n\nDrop a comment if you have questions! 👇`,
      `💡 Pro tip: ${aiPrompt}\n\nTry this out and let me know how it goes! ✨`,
      `🎯 ${aiPrompt}\n\nDouble tap if you agree! 💪\n\n#productivity #success #growth`,
      `Here's something interesting:\n\n${aiPrompt}\n\nTag someone who needs to see this! 🔥`,
    ]

    const randomTemplate = templates[Math.floor(Math.random() * templates.length)]
    const hashtags = ['socialmedia', 'content', 'marketing', 'digital', 'strategy']

    setCurrentPost({
      ...currentPost,
      content: randomTemplate,
      hashtags: hashtags.slice(0, 3),
      aiGenerated: true,
    })
    setAiPrompt('')
    setShowAIPanel(false)
  }

  const togglePlatform = (platform: Platform) => {
    setCurrentPost({
      ...currentPost,
      platforms: currentPost.platforms.includes(platform)
        ? currentPost.platforms.filter(p => p !== platform)
        : [...currentPost.platforms, platform]
    })
  }

  const savePost = () => {
    if (!currentPost.content.trim()) return

    const post: Post = {
      ...currentPost,
      id: currentPost.id || Date.now().toString(),
      status: currentPost.scheduledTime ? 'scheduled' : 'draft',
    }

    if (currentPost.id) {
      setPosts(posts.map(p => p.id === post.id ? post : p))
    } else {
      setPosts([...posts, post])
    }

    setCurrentPost({
      id: '',
      content: '',
      platforms: [],
      scheduledTime: null,
      status: 'draft',
      hashtags: [],
    })
  }

  const deletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id))
  }

  const duplicatePost = (post: Post) => {
    const newPost = {
      ...post,
      id: Date.now().toString(),
      status: 'draft' as PostStatus,
      scheduledTime: null,
    }
    setPosts([...posts, newPost])
  }

  const editPost = (post: Post) => {
    setCurrentPost(post)
    setSelectedTab('create')
  }

  const getPlatformIcon = (platform: Platform) => {
    const icons: Record<Platform, string> = {
      twitter: '𝕏',
      linkedin: 'in',
      instagram: '📷',
      facebook: 'f',
    }
    return icons[platform]
  }

  const getPlatformColor = (platform: Platform) => {
    const colors: Record<Platform, string> = {
      twitter: 'bg-black',
      linkedin: 'bg-blue-600',
      instagram: 'bg-gradient-to-br from-purple-600 to-pink-500',
      facebook: 'bg-blue-700',
    }
    return colors[platform]
  }

  const scheduledPosts = posts.filter(p => p.status === 'scheduled').sort((a, b) =>
    (a.scheduledTime?.getTime() || 0) - (b.scheduledTime?.getTime() || 0)
  )

  const draftPosts = posts.filter(p => p.status === 'draft')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Social Agent</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">AI-Powered Content Manager</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-green-700 dark:text-green-300">
                  {posts.length} posts managed
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setSelectedTab('create')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === 'create'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Edit2 className="w-4 h-4" />
                <span>Create</span>
              </div>
            </button>
            <button
              onClick={() => setSelectedTab('calendar')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === 'calendar'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Calendar</span>
              </div>
            </button>
            <button
              onClick={() => setSelectedTab('analytics')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === 'analytics'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedTab === 'create' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Content Creator */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Create Content</h2>
                  <button
                    onClick={() => setShowAIPanel(!showAIPanel)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">AI Assist</span>
                  </button>
                </div>

                {showAIPanel && (
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      What do you want to post about?
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g., Our new product feature, Industry insights..."
                        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        onKeyPress={(e) => e.key === 'Enter' && generateAIContent()}
                      />
                      <button
                        onClick={generateAIContent}
                        disabled={!aiPrompt.trim()}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Generate
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Content
                    </label>
                    <textarea
                      value={currentPost.content}
                      onChange={(e) => setCurrentPost({ ...currentPost, content: e.target.value })}
                      placeholder="What's on your mind?"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={6}
                    />
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {currentPost.content.length} characters
                      </span>
                      {currentPost.aiGenerated && (
                        <span className="flex items-center space-x-1 text-xs text-purple-600 dark:text-purple-400">
                          <Sparkles className="w-3 h-3" />
                          <span>AI Generated</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Platforms
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(['twitter', 'linkedin', 'instagram', 'facebook'] as Platform[]).map((platform) => (
                        <button
                          key={platform}
                          onClick={() => togglePlatform(platform)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all ${
                            currentPost.platforms.includes(platform)
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-slate-300 dark:border-slate-600 hover:border-slate-400'
                          }`}
                        >
                          <span className={`w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold ${getPlatformColor(platform)}`}>
                            {getPlatformIcon(platform)}
                          </span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                            {platform}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Hashtags
                    </label>
                    <input
                      type="text"
                      value={currentPost.hashtags.join(' #')}
                      onChange={(e) => setCurrentPost({
                        ...currentPost,
                        hashtags: e.target.value.split('#').map(t => t.trim()).filter(Boolean)
                      })}
                      placeholder="#marketing #content #socialmedia"
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Schedule Post (Optional)
                    </label>
                    <input
                      type="datetime-local"
                      value={currentPost.scheduledTime ? format(currentPost.scheduledTime, "yyyy-MM-dd'T'HH:mm") : ''}
                      onChange={(e) => setCurrentPost({
                        ...currentPost,
                        scheduledTime: e.target.value ? new Date(e.target.value) : null
                      })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <button
                    onClick={savePost}
                    disabled={!currentPost.content.trim() || currentPost.platforms.length === 0}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    <Send className="w-5 h-5" />
                    <span>{currentPost.id ? 'Update Post' : currentPost.scheduledTime ? 'Schedule Post' : 'Save Draft'}</span>
                  </button>
                </div>
              </div>

              {/* Drafts */}
              {draftPosts.length > 0 && (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Drafts</h2>
                  <div className="space-y-3">
                    {draftPosts.map((post) => (
                      <div key={post.id} className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm text-slate-700 dark:text-slate-300 flex-1 line-clamp-2">{post.content}</p>
                          <div className="flex items-center space-x-1 ml-2">
                            <button
                              onClick={() => editPost(post)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => duplicatePost(post)}
                              className="p-1.5 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 rounded transition-colors"
                              title="Duplicate"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deletePost(post.id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {post.platforms.map((platform) => (
                            <span key={platform} className={`w-5 h-5 rounded flex items-center justify-center text-white text-xs font-bold ${getPlatformColor(platform)}`}>
                              {getPlatformIcon(platform)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Content Ideas Sidebar */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Content Ideas</h2>
                </div>
                <div className="space-y-3">
                  {contentIdeas.map((idea) => (
                    <div
                      key={idea.id}
                      className="p-3 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/10 dark:to-blue-900/10 rounded-lg border border-purple-200 dark:border-purple-800 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setAiPrompt(idea.description)}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{idea.title}</h3>
                        <span className="text-xs px-2 py-0.5 bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 rounded-full">
                          {idea.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{idea.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <TrendingUp className="w-8 h-8 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Pro Tip</h3>
                <p className="text-sm text-blue-100">
                  Post consistently at peak engagement times: 9-11 AM and 2-4 PM on weekdays for best results!
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'calendar' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Scheduled Posts</h2>
                <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span>{scheduledPosts.length} upcoming</span>
                </div>
              </div>

              {scheduledPosts.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No scheduled posts</h3>
                  <p className="text-slate-500 dark:text-slate-400">Schedule posts to see them here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {scheduledPosts.map((post) => (
                    <div key={post.id} className="p-5 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Clock className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                              {post.scheduledTime && format(post.scheduledTime, 'MMM dd, yyyy - h:mm a')}
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 mb-3">{post.content}</p>
                          <div className="flex items-center space-x-2">
                            {post.platforms.map((platform) => (
                              <span key={platform} className={`w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold ${getPlatformColor(platform)}`}>
                                {getPlatformIcon(platform)}
                              </span>
                            ))}
                            {post.hashtags.length > 0 && (
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                #{post.hashtags.join(' #')}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 ml-4">
                          <button
                            onClick={() => editPost(post)}
                            className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => duplicatePost(post)}
                            className="p-2 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 rounded transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deletePost(post.id)}
                            className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {selectedTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-blue-100">Total Posts</h3>
                  <MessageSquare className="w-5 h-5 text-blue-200" />
                </div>
                <p className="text-3xl font-bold">{posts.length}</p>
                <p className="text-sm text-blue-100 mt-2">+{posts.filter(p => p.status === 'scheduled').length} scheduled</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-purple-100">Platforms</h3>
                  <TrendingUp className="w-5 h-5 text-purple-200" />
                </div>
                <p className="text-3xl font-bold">{new Set(posts.flatMap(p => p.platforms)).size}</p>
                <p className="text-sm text-purple-100 mt-2">Active channels</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-green-100">AI Assisted</h3>
                  <Sparkles className="w-5 h-5 text-green-200" />
                </div>
                <p className="text-3xl font-bold">{posts.filter(p => p.aiGenerated).length}</p>
                <p className="text-sm text-green-100 mt-2">AI-generated posts</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Platform Distribution</h2>
              <div className="space-y-4">
                {(['twitter', 'linkedin', 'instagram', 'facebook'] as Platform[]).map((platform) => {
                  const count = posts.filter(p => p.platforms.includes(platform)).length
                  const percentage = posts.length > 0 ? (count / posts.length) * 100 : 0
                  return (
                    <div key={platform}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className={`w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold ${getPlatformColor(platform)}`}>
                            {getPlatformIcon(platform)}
                          </span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">{platform}</span>
                        </div>
                        <span className="text-sm text-slate-500 dark:text-slate-400">{count} posts</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${getPlatformColor(platform)}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
