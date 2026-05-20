import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import toast, { Toaster } from 'react-hot-toast'
import { Trash2, Check, X, ShieldCheck, Eye, Ban, UserCheck, LogOut } from 'lucide-react'
import { fetchAllUsers, removeUser, setBanStatus, fetchAllBlogs, changeBlogStatus } from '../services/adminService'
import { getBlogImageUrl } from '../services/blogService'
import { logout } from '../services/authService'

const STATUS_CONFIG = {
  draft:    { key: 'draft', cls: 'bg-gray-100 text-gray-500' },
  pending:  { key: 'pending', cls: 'bg-amber-100 text-amber-700' },
  approved: { key: 'approved', cls: 'bg-green-100 text-green-700' },
  rejected: { key: 'rejected', cls: 'bg-red-100 text-red-600' },
  deleted:  { key: 'deleted', cls: 'bg-gray-200 text-gray-400' },
}

function StatusBadge({ status }) {
  const { t } = useTranslation('admin')
  const cfg = STATUS_CONFIG[status] ?? { key: status, cls: 'bg-gray-100 text-gray-500' }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.cls}`}>
      {t(`page.status.${cfg.key}`, { defaultValue: status })}
    </span>
  )
}

function RoleBadge({ role }) {
  const isAdmin = role === 'Admin'
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
      isAdmin ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-500'
    }`}>
      {isAdmin && <ShieldCheck className="size-3" />}
      {role}
    </span>
  )
}

function formatDate(dateStr, locale = 'en-GB') {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString(locale, {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

function DeleteButton({ onConfirm }) {
  const { t } = useTranslation('admin')
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <span className="flex items-center gap-1.5 text-xs">
        <button onClick={() => { onConfirm(); setConfirming(false) }} className="font-medium text-red-600 hover:text-red-700 transition-colors">
          {t('page.actions.confirm')}
        </button>
        <span className="text-gray-300">|</span>
        <button onClick={() => setConfirming(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
          {t('page.actions.cancel')}
        </button>
      </span>
    )
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="p-1.5 rounded-md text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
      title={t('page.actions.delete')}
    >
      <Trash2 className="size-4" />
    </button>
  )
}

function BanButton({ banned, onConfirm }) {
  const { t } = useTranslation('admin')
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <span className="flex items-center gap-1.5 text-xs">
        <button
          onClick={() => { onConfirm(); setConfirming(false) }}
          className={`font-medium transition-colors ${banned ? 'text-green-600 hover:text-green-700' : 'text-red-600 hover:text-red-700'}`}
        >
          {t('page.actions.confirm')}
        </button>
        <span className="text-gray-300">|</span>
        <button onClick={() => setConfirming(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
          {t('page.actions.cancel')}
        </button>
      </span>
    )
  }

  return banned ? (
    <button
      onClick={() => setConfirming(true)}
      className="p-1.5 rounded-md text-green-400 hover:text-green-600 hover:bg-green-50 transition-colors"
      title={t('page.actions.unban')}
    >
      <UserCheck className="size-4" />
    </button>
  ) : (
    <button
      onClick={() => setConfirming(true)}
      className="p-1.5 rounded-md text-gray-300 hover:text-orange-500 hover:bg-orange-50 transition-colors"
      title={t('page.actions.ban')}
    >
      <Ban className="size-4" />
    </button>
  )
}

function BlogDetailModal({ blog, onClose, onStatusChange }) {
  const { t, i18n } = useTranslation('admin')
  const imageUrl = getBlogImageUrl(blog.image_url)
  const authorName = blog.author
    ? [[blog.author.firstName, blog.author.lastName].filter(Boolean).join(' '), blog.author.username].find(Boolean)
    : t('page.unknown')

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[760px] rounded-2xl overflow-hidden bg-white flex flex-col"
        style={{ maxHeight: '90vh', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white border border-gray-200 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <X className="size-4" />
        </button>

        {/* Cover image */}
        {imageUrl ? (
          <div className="flex-shrink-0 overflow-hidden" style={{ height: 240 }}>
            <img
              src={imageUrl}
              alt={blog.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="flex-shrink-0 h-2 bg-gradient-to-r from-blue-200 via-sky-300 to-blue-200" />
        )}

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-8 py-6">

          {/* Status + meta */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <StatusBadge status={blog.status} />
            <span className="text-xs text-gray-400">{formatDate(blog.created_at, i18n.language)}</span>
          </div>

          {/* Author */}
          <div className="mb-4 px-4 py-3 rounded-xl bg-gray-50 border border-gray-100">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-1">{t('page.blogs.columns.author')}</p>
            <p className="text-sm font-semibold text-gray-800">{authorName}</p>
            {blog.author?.email && (
              <p className="text-xs text-gray-500">{blog.author.email}</p>
            )}
          </div>

          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 leading-tight mb-4">{blog.title}</h2>

          <hr className="border-gray-100 mb-4" />

          {/* Content */}
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{blog.content}</p>
        </div>

        {/* Action footer */}
        <div className="flex-shrink-0 flex items-center justify-between gap-3 px-8 py-4 border-t border-gray-100 bg-gray-50/60 flex-wrap">
          <div className="flex items-center gap-2">
            {blog.status !== 'approved' && blog.status !== 'deleted' && (
              <button
                onClick={() => onStatusChange(blog.id, 'approved')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                <Check className="size-4" />
                {t('page.actions.approve')}
              </button>
            )}
            {blog.status !== 'rejected' && blog.status !== 'deleted' && (
              <button
                onClick={() => onStatusChange(blog.id, 'rejected')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition-colors"
              >
                <X className="size-4" />
                {t('page.actions.reject')}
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {t('page.actions.close')}
          </button>
        </div>
      </div>
    </div>
  )
}

const TH = 'px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-widest text-gray-400'
const TD = 'px-4 py-3.5 text-sm'

export default function AdminPage() {
  const navigate = useNavigate()
  const { t, i18n } = useTranslation('admin')
  const [activeTab,   setActiveTab]   = useState('users')
  const [users,       setUsers]       = useState([])
  const [blogs,       setBlogs]       = useState([])
  const [loading,     setLoading]     = useState(true)
  const [forbidden,   setForbidden]   = useState(false)
  const [error,       setError]       = useState(null)
  const [detailBlog,  setDetailBlog]  = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')
    if (!token) { navigate('/admin-login', { replace: true }); return }
    if (role !== 'Admin') { navigate('/landing', { replace: true }); return }
    loadData()
  }, [])

  function handleLogout() {
    logout()
    navigate('/admin-login', { replace: true })
  }

  async function loadData() {
    setLoading(true)
    setError(null)
    try {
      const [u, b] = await Promise.all([fetchAllUsers(), fetchAllBlogs()])
      setUsers(u)
      setBlogs(b)
    } catch (err) {
      if (err.status === 401) {
        logout()
        navigate('/admin-login', { replace: true })
      } else if (err.status === 403) setForbidden(true)
      else setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteUser(id) {
    try {
      await removeUser(id)
      setUsers(prev => prev.filter(u => u.id !== id))
      toast.success(t('page.toasts.userDeleted'))
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function handleBanUser(id, banned) {
    try {
      const updated = await setBanStatus(id, banned)
      setUsers(prev => prev.map(u => u.id === id ? updated : u))
      toast.success(banned ? t('page.toasts.userBanned') : t('page.toasts.userUnbanned'))
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function handleBlogStatus(id, status) {
    try {
      const updated = await changeBlogStatus(id, status)
      setBlogs(prev => prev.map(b => b.id === id ? updated : b))
      if (detailBlog?.id === id) setDetailBlog(updated)
      toast.success(t('page.toasts.blogMarked', { status: t(`page.status.${status}`) }))
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-sm text-gray-400">{t('page.loading')}</p>
      </div>
    )
  }

  if (forbidden) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">{t('page.forbidden')}</h2>
          <p className="text-sm text-gray-500">{t('page.forbiddenDescription')}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-red-500 mb-3">{error}</p>
          <button onClick={loadData} className="text-sm text-gray-500 underline hover:text-gray-700">{t('page.retry')}</button>
        </div>
      </div>
    )
  }

  const pendingCount = blogs.filter(b => b.status === 'pending').length

  const tabs = [
    { id: 'users', label: t('page.tabs.users'), count: users.length },
    { id: 'blogs', label: t('page.tabs.blogs'), count: blogs.length, badge: pendingCount > 0 ? pendingCount : null },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />

      {detailBlog && (
        <BlogDetailModal
          blog={detailBlog}
          onClose={() => setDetailBlog(null)}
          onStatusChange={(id, status) => handleBlogStatus(id, status)}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-10">

        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{t('page.title')}</h1>
            <p className="text-sm text-gray-400 mt-1">{t('page.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-red-500 px-4 text-[11px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:bg-red-600"
          >
            <LogOut className="size-4" />
            {t('page.actions.logout')}
          </button>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 border-b border-gray-100 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              <span className={`text-xs rounded-full px-2 py-0.5 transition-colors ${
                activeTab === tab.id ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {tab.count}
              </span>
              {tab.badge && (
                <span className="text-xs rounded-full px-2 py-0.5 bg-amber-100 text-amber-700 font-semibold">
                  {t('page.pendingBadge', { count: tab.badge })}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Users table */}
        {activeTab === 'users' && (
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className={TH}>#</th>
                  <th className={TH}>{t('page.users.columns.username')}</th>
                  <th className={TH}>{t('page.users.columns.email')}</th>
                  <th className={TH}>{t('page.users.columns.name')}</th>
                  <th className={TH}>{t('page.users.columns.phone')}</th>
                  <th className={TH}>{t('page.users.columns.role')}</th>
                  <th className={TH}>{t('page.users.columns.status')}</th>
                  <th className={TH}>{t('page.users.columns.joined')}</th>
                  <th className={TH} />
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-sm text-gray-400">{t('page.users.empty')}</td>
                  </tr>
                ) : users.map((user, idx) => {
                  const banner = user.bannedBy ? users.find(u => u.id === user.bannedBy) : null
                  return (
                    <tr
                      key={user.id}
                      className={`border-b border-gray-50 transition-colors last:border-0 ${
                        user.banned ? 'bg-red-50/30 hover:bg-red-50/50' : 'hover:bg-gray-50/60'
                      }`}
                    >
                      <td className={`${TD} text-gray-400 tabular-nums w-10`}>{idx + 1}</td>
                      <td className={`${TD} font-medium ${user.banned ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{user.username}</td>
                      <td className={`${TD} text-gray-500`}>{user.email}</td>
                      <td className={`${TD} text-gray-500`}>{[user.firstName, user.lastName].filter(Boolean).join(' ') || '—'}</td>
                      <td className={`${TD} text-gray-500`}>{user.phone || '—'}</td>
                      <td className={TD}><RoleBadge role={user.role} /></td>
                      <td className={TD}>
                        {user.banned ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-red-100 text-red-600 w-fit">
                              <Ban className="size-3" /> {t('page.users.banned')}
                            </span>
                            {banner && (
                              <span className="text-[10px] text-gray-400 pl-0.5">
                                {t('page.users.bannedBy', { username: banner.username })}{user.bannedAt ? ` · ${formatDate(user.bannedAt, i18n.language)}` : ''}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-700">
                            {t('page.users.active')}
                          </span>
                        )}
                      </td>
                      <td className={`${TD} text-gray-400`}>{formatDate(user.createdAt, i18n.language)}</td>
                      <td className={`${TD} text-right`}>
                        <div className="flex items-center justify-end gap-0.5">
                          {user.role !== 'Admin' && (
                            <BanButton
                              banned={user.banned}
                              onConfirm={() => handleBanUser(user.id, !user.banned)}
                            />
                          )}
                          <DeleteButton onConfirm={() => handleDeleteUser(user.id)} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Blog posts table */}
        {activeTab === 'blogs' && (
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className={TH}>#</th>
                  <th className={TH}>{t('page.blogs.columns.title')}</th>
                  <th className={TH}>{t('page.blogs.columns.author')}</th>
                  <th className={TH}>{t('page.blogs.columns.status')}</th>
                  <th className={TH}>{t('page.blogs.columns.created')}</th>
                  <th className={TH}>{t('page.blogs.columns.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {blogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-gray-400">{t('page.blogs.empty')}</td>
                  </tr>
                ) : blogs.map((blog, idx) => (
                  <tr
                    key={blog.id}
                    className={`border-b border-gray-50 transition-colors last:border-0 ${
                      blog.status === 'pending' ? 'bg-amber-50/40 hover:bg-amber-50/60' : 'hover:bg-gray-50/60'
                    }`}
                  >
                    <td className={`${TD} text-gray-400 tabular-nums w-10`}>{idx + 1}</td>
                    <td className={`${TD} font-medium text-gray-900 max-w-xs`}>
                      <span className="line-clamp-1 block">{blog.title}</span>
                    </td>
                    <td className={`${TD} text-gray-500`}>{blog.author?.username || '—'}</td>
                    <td className={TD}><StatusBadge status={blog.status} /></td>
                    <td className={`${TD} text-gray-400`}>{formatDate(blog.created_at, i18n.language)}</td>
                    <td className={TD}>
                      <div className="flex items-center gap-0.5">
                        <button
                          onClick={() => setDetailBlog(blog)}
                          className="p-1.5 rounded-md text-gray-300 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                          title={t('page.actions.viewDetails')}
                        >
                          <Eye className="size-4" />
                        </button>
                        {blog.status !== 'approved' && blog.status !== 'deleted' && (
                          <button
                            onClick={() => handleBlogStatus(blog.id, 'approved')}
                            className="p-1.5 rounded-md text-gray-300 hover:text-green-600 hover:bg-green-50 transition-colors"
                            title={t('page.actions.approve')}
                          >
                            <Check className="size-4" />
                          </button>
                        )}
                        {blog.status !== 'rejected' && blog.status !== 'deleted' && (
                          <button
                            onClick={() => handleBlogStatus(blog.id, 'rejected')}
                            className="p-1.5 rounded-md text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title={t('page.actions.reject')}
                          >
                            <X className="size-4" />
                          </button>
                        )}
                        {blog.status !== 'deleted' && (
                          <DeleteButton onConfirm={() => handleBlogStatus(blog.id, 'deleted')} />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}
