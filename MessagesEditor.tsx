import React, { useState, useEffect } from 'react';
import { ContactMessage, MessageReply } from '../../../types';
import {
  getMessages,
  updateMessage,
  deleteMessage,
  subscribeMessages,
  sendAdminReply,
  resendAdminNotification
} from '../../../services/dataService';
import {
  Mail,
  MailOpen,
  Search,
  Trash2,
  Archive,
  Reply,
  CheckCircle2,
  Clock,
  User,
  AlertTriangle,
  Send,
  Filter,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  ShieldAlert,
  Server,
  RotateCw
} from 'lucide-react';

export const MessagesEditor: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read' | 'replied' | 'archived'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);
  const [resendingNotification, setResendingNotification] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorAlert, setErrorAlert] = useState<string | null>(null);

  // Email service health state
  const [emailServiceStatus, setEmailServiceStatus] = useState<{
    configured: boolean;
    adminEmail: string;
    service: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    loadMessages();
    checkEmailStatus();
    const unsubscribe = subscribeMessages((updated) => {
      setMessages(updated);
      if (selectedMsg) {
        const found = updated.find((m) => m.id === selectedMsg.id);
        if (found) setSelectedMsg(found);
      }
    });
    return () => unsubscribe();
  }, []);

  const loadMessages = async () => {
    const data = await getMessages();
    setMessages(data);
  };

  const checkEmailStatus = async () => {
    try {
      const res = await fetch('/api/email/status');
      const data = await res.json();
      setEmailServiceStatus(data);
    } catch (e) {
      console.warn('Failed to check email service status:', e);
    }
  };

  const handleSelectMessage = async (msg: ContactMessage) => {
    setSelectedMsg(msg);
    if (!msg.read) {
      await updateMessage(msg.id, { read: true });
      setSelectedMsg({ ...msg, read: true });
    }
  };

  const handleToggleRead = async (msg: ContactMessage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newRead = !msg.read;
    await updateMessage(msg.id, { read: newRead });
    if (selectedMsg?.id === msg.id) {
      setSelectedMsg({ ...msg, read: newRead });
    }
  };

  const handleToggleReplied = async (msg: ContactMessage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newStatus = msg.replyStatus === 'replied' ? 'none' : 'replied';
    const patch = {
      replyStatus: newStatus as 'none' | 'replied',
      repliedAt: newStatus === 'replied' ? new Date().toISOString() : undefined
    };
    await updateMessage(msg.id, patch);
    if (selectedMsg?.id === msg.id) {
      setSelectedMsg({ ...msg, ...patch });
    }
  };

  const handleToggleArchive = async (msg: ContactMessage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newArchived = !msg.archived;
    await updateMessage(msg.id, { archived: newArchived });
    if (selectedMsg?.id === msg.id) {
      setSelectedMsg({ ...msg, archived: newArchived });
    }
    setSuccessMsg(`Message ${newArchived ? 'archived' : 'unarchived'}.`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDelete = async (id: string) => {
    await deleteMessage(id);
    if (selectedMsg?.id === id) {
      setSelectedMsg(null);
    }
    setDeleteConfirmId(null);
    setSuccessMsg('Message deleted permanently.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // Real Server-side Reply dispatch
  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMsg || !replyText.trim()) return;
    setSendingReply(true);
    setReplyError(null);
    setErrorAlert(null);

    const result = await sendAdminReply(selectedMsg, replyText);

    if (result.success) {
      setIsReplying(false);
      setReplyText('');
      setSuccessMsg(`Reply delivered successfully to ${selectedMsg.senderEmail}!`);
      setTimeout(() => setSuccessMsg(null), 5000);
    } else {
      setReplyError(result.error || 'Email delivery failed. Message preserved for retry.');
      setErrorAlert(`Failed to send reply email: ${result.error || 'Server error'}`);
    }

    setSendingReply(false);
  };

  // Resend admin notification
  const handleResendNotification = async (msg: ContactMessage) => {
    setResendingNotification(true);
    setErrorAlert(null);
    const res = await resendAdminNotification(msg);
    if (res.success) {
      setSuccessMsg(`Notification email resent to ${emailServiceStatus?.adminEmail || 'pallavirpallavir154@gmail.com'}!`);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      setErrorAlert(`Failed to resend notification: ${res.error}`);
    }
    setResendingNotification(false);
  };

  // Stats Counters
  const unreadCount = messages.filter((m) => !m.read && !m.archived).length;
  const totalCount = messages.filter((m) => !m.archived).length;
  const repliedCount = messages.filter((m) => m.replyStatus === 'replied' && !m.archived).length;

  // Filtering & searching
  let filteredMessages = messages.filter((m) => {
    if (filter === 'unread' && (m.read || m.archived)) return false;
    if (filter === 'read' && (!m.read || m.archived)) return false;
    if (filter === 'replied' && (m.replyStatus !== 'replied' || m.archived)) return false;
    if (filter === 'archived' && !m.archived) return false;
    if (filter !== 'archived' && m.archived) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = m.senderName?.toLowerCase().includes(q);
      const matchEmail = m.senderEmail?.toLowerCase().includes(q);
      const matchSub = m.subject?.toLowerCase().includes(q);
      const matchBody = m.message?.toLowerCase().includes(q);
      return matchName || matchEmail || matchSub || matchBody;
    }
    return true;
  });

  // Sorting
  filteredMessages = filteredMessages.sort((a, b) => {
    const timeA = new Date(a.createdAt).getTime();
    const timeB = new Date(b.createdAt).getTime();
    return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
  });

  return (
    <div className="space-y-6 max-w-6xl">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Messages & Recruiter Inbox</h2>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-xs shadow-md shadow-emerald-500/20">
                {unreadCount} New
              </span>
            )}
          </div>
          <p className="text-slate-400 text-xs">
            Real-time messages submitted via portfolio contact form with server-side email notifications & visitor replies.
          </p>
        </div>

        <button
          onClick={() => {
            loadMessages();
            checkEmailStatus();
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
          <span>Refresh Inbox</span>
        </button>
      </div>

      {/* Email Transporter Status Bar */}
      {emailServiceStatus && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs gap-3 ${
          emailServiceStatus.configured
            ? 'bg-slate-900/90 border-emerald-500/40 text-emerald-300'
            : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
        }`}>
          <div className="flex items-center gap-2.5">
            <Server className={`w-4 h-4 shrink-0 ${emailServiceStatus.configured ? 'text-emerald-400' : 'text-amber-400'}`} />
            <div>
              <span className="font-bold">Email Transporter Status: </span>
              <span>{emailServiceStatus.message}</span>
            </div>
          </div>
          <span className="font-mono text-[11px] shrink-0 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
            Target: {emailServiceStatus.adminEmail}
          </span>
        </div>
      )}

      {/* Stat Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-xs text-slate-400 font-medium">Unread Messages</p>
            <p className="text-2xl font-black text-emerald-400">{unreadCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <Mail className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-xs text-slate-400 font-medium">Total Messages</p>
            <p className="text-2xl font-black text-white">{totalCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-slate-300" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-xs text-slate-400 font-medium">Replied Messages</p>
            <p className="text-2xl font-black text-teal-400">{repliedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
            <Reply className="w-5 h-5 text-teal-400" />
          </div>
        </div>
      </div>

      {/* Alert Banners */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center gap-3 text-emerald-300 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorAlert && (
        <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/50 flex items-center justify-between text-red-200 text-xs">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
            <span>{errorAlert}</span>
          </div>
          <button
            onClick={() => setErrorAlert(null)}
            className="text-xs font-mono underline hover:text-white ml-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Inbox Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left List Pane */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Search & Filter Bar */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search sender, email, subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Filter Tabs & Sort Selector */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium overflow-x-auto">
                <button
                  onClick={() => setFilter('all')}
                  className={`flex-1 py-1.5 px-2 rounded-lg transition-all text-center whitespace-nowrap ${
                    filter === 'all'
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`flex-1 py-1.5 px-2 rounded-lg transition-all text-center whitespace-nowrap ${
                    filter === 'unread'
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
                <button
                  onClick={() => setFilter('read')}
                  className={`flex-1 py-1.5 px-2 rounded-lg transition-all text-center whitespace-nowrap ${
                    filter === 'read'
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Read
                </button>
                <button
                  onClick={() => setFilter('replied')}
                  className={`flex-1 py-1.5 px-2 rounded-lg transition-all text-center whitespace-nowrap ${
                    filter === 'replied'
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Replied ({repliedCount})
                </button>
                <button
                  onClick={() => setFilter('archived')}
                  className={`flex-1 py-1.5 px-2 rounded-lg transition-all text-center whitespace-nowrap ${
                    filter === 'archived'
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Archive
                </button>
              </div>

              <div className="flex items-center justify-between text-xs px-1 text-slate-400">
                <span className="text-[11px] font-mono">Showing {filteredMessages.length} entries</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Sort:</span>
                  <button
                    onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
                    className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-[10px] hover:border-emerald-500"
                  >
                    {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Message List Stack */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredMessages.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
                <Mail className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-slate-400 text-xs font-medium">No messages found in this view.</p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = selectedMsg?.id === msg.id;
                return (
                  <div
                    key={msg.id}
                    onClick={() => handleSelectMessage(msg)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 relative ${
                      isSelected
                        ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-950'
                        : !msg.read
                        ? 'bg-slate-900/90 border-slate-700/80 hover:border-slate-600'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {!msg.read && (
                      <span className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    )}

                    <div className="flex items-center justify-between text-xs pr-4">
                      <span className={`font-bold ${!msg.read ? 'text-emerald-300' : 'text-slate-200'}`}>
                        {msg.senderName || 'Anonymous Visitor'}
                      </span>
                      <span className="text-slate-500 text-[10px] font-mono">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-white truncate">
                      {msg.subject || 'Portfolio Inquiry'}
                    </h4>

                    <p className="text-slate-400 text-[11px] line-clamp-2 leading-relaxed">
                      {msg.message}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[10px]">
                      <span className="font-mono text-slate-400 truncate max-w-[150px]">{msg.senderEmail}</span>
                      
                      <div className="flex items-center gap-2">
                        {/* Notification Status Indicator */}
                        {msg.notificationEmailStatus === 'sent' && (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1" title="Admin Email Notification Sent">
                            <CheckCircle2 className="w-3 h-3" /> Notified
                          </span>
                        )}
                        {msg.notificationEmailStatus === 'failed' && (
                          <span className="text-amber-400 font-semibold flex items-center gap-1" title="Notification Email Failed">
                            <AlertTriangle className="w-3 h-3" /> Failed
                          </span>
                        )}

                        {/* Reply Status Indicator */}
                        {msg.replyStatus === 'replied' && (
                          <span className="text-teal-400 font-semibold flex items-center gap-1">
                            <Reply className="w-3 h-3" /> Replied
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Detail Pane */}
        <div className="lg:col-span-7">
          {selectedMsg ? (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
              
              {/* Toolbar Actions */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => handleToggleRead(selectedMsg)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all border border-slate-700 flex items-center gap-1.5"
                    title={selectedMsg.read ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    {selectedMsg.read ? <Mail className="w-4 h-4 text-emerald-400" /> : <MailOpen className="w-4 h-4 text-emerald-400" />}
                    <span>{selectedMsg.read ? 'Mark Unread' : 'Mark Read'}</span>
                  </button>

                  <button
                    onClick={() => handleToggleReplied(selectedMsg)}
                    className={`p-2 rounded-xl text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                      selectedMsg.replyStatus === 'replied'
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    }`}
                  >
                    <Reply className="w-4 h-4 text-teal-400" />
                    <span>{selectedMsg.replyStatus === 'replied' ? 'Replied' : 'Mark Replied'}</span>
                  </button>

                  <button
                    onClick={() => handleToggleArchive(selectedMsg)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all border border-slate-700 flex items-center gap-1.5"
                  >
                    <Archive className="w-4 h-4 text-emerald-400" />
                    <span>{selectedMsg.archived ? 'Unarchive' : 'Archive'}</span>
                  </button>
                </div>

                <button
                  onClick={() => setDeleteConfirmId(selectedMsg.id)}
                  className="p-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-300 text-xs font-semibold transition-all border border-red-800/40 flex items-center gap-1.5"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>

              {/* Email Delivery Status Badges Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs">
                
                {/* 1. Admin Email Notification Status */}
                <div className="space-y-1">
                  <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                    Email Notification:
                  </span>
                  {selectedMsg.notificationEmailStatus === 'sent' ? (
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>✓ Sent to Admin</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                        <AlertTriangle className="w-4 h-4" />
                        <span>⚠ Failed / Pending</span>
                      </div>
                      <button
                        onClick={() => handleResendNotification(selectedMsg)}
                        disabled={resendingNotification}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] font-mono border border-slate-700 flex items-center gap-1 disabled:opacity-50"
                      >
                        <RotateCw className={`w-3 h-3 ${resendingNotification ? 'animate-spin' : ''}`} />
                        <span>Resend</span>
                      </button>
                    </div>
                  )}
                  {selectedMsg.notificationEmailError && (
                    <p className="text-[10px] text-amber-400 font-mono mt-0.5 truncate">
                      {selectedMsg.notificationEmailError}
                    </p>
                  )}
                </div>

                {/* 2. Visitor Reply Email Status */}
                <div className="space-y-1 sm:border-l sm:border-slate-800/80 sm:pl-3">
                  <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                    Visitor Reply:
                  </span>
                  {selectedMsg.replyEmailStatus === 'sent' || selectedMsg.replyStatus === 'replied' ? (
                    <div className="flex items-center gap-1.5 text-teal-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>✓ Sent to Visitor</span>
                    </div>
                  ) : selectedMsg.replyEmailStatus === 'failed' ? (
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-red-400 font-bold">
                        <AlertTriangle className="w-4 h-4" />
                        <span>⚠ Delivery Failed</span>
                      </div>
                      <button
                        onClick={() => {
                          setIsReplying(true);
                          setReplyText(selectedMsg.replyText || '');
                        }}
                        className="px-2 py-1 rounded bg-red-950 hover:bg-red-900 text-red-200 text-[10px] font-mono border border-red-800 flex items-center gap-1"
                      >
                        <RotateCw className="w-3 h-3" />
                        <span>Retry Reply</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-500 font-mono text-[11px]">Not replied yet</span>
                  )}
                  {selectedMsg.replyEmailError && (
                    <p className="text-[10px] text-red-400 font-mono mt-0.5 truncate">
                      {selectedMsg.replyEmailError}
                    </p>
                  )}
                </div>

              </div>

              {/* Sender Details Header */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{selectedMsg.subject || 'Portfolio Contact Inquiry'}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <User className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-bold text-slate-200">{selectedMsg.senderName}</span>
                      <a
                        href={`mailto:${selectedMsg.senderEmail}`}
                        className="text-xs text-emerald-400 hover:underline font-mono"
                      >
                        &lt;{selectedMsg.senderEmail}&gt;
                      </a>
                    </div>
                  </div>
                  <div className="text-right text-xs text-slate-500 font-mono">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                    {new Date(selectedMsg.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Original Message Body */}
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2 border-b border-slate-800/80 pb-1 flex items-center justify-between">
                    <span>Visitor Original Message</span>
                    <span>{selectedMsg.senderName}</span>
                  </div>
                  {selectedMsg.message}
                </div>
              </div>

              {/* Complete Conversation Reply Thread History */}
              {((selectedMsg.replies && selectedMsg.replies.length > 0) || selectedMsg.replyText) && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Reply className="w-4 h-4 text-teal-400" />
                    <span>Conversation Thread & Replies History</span>
                  </h4>

                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {selectedMsg.replies && selectedMsg.replies.length > 0 ? (
                      selectedMsg.replies.map((r, i) => (
                        <div key={r.id || i} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between text-xs border-b border-slate-800/60 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[10px]">
                                Pallavi R (Admin)
                              </span>
                              <span className="text-slate-400 font-mono text-[11px]">&rarr; {selectedMsg.senderEmail}</span>
                            </div>
                            <span className="text-slate-500 font-mono text-[10px]">
                              {new Date(r.sentAt).toLocaleString()}
                            </span>
                          </div>

                          <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                            {r.message}
                          </p>

                          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500 font-mono">
                            <span>Status:</span>
                            {r.emailStatus === 'sent' ? (
                              <span className="text-teal-400 font-bold flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Delivered
                              </span>
                            ) : (
                              <span className="text-red-400 font-bold flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" /> Delivery Failed ({r.emailError || 'Server Error'})
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between text-xs border-b border-slate-800/60 pb-2">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[10px]">
                            Pallavi R (Admin)
                          </span>
                          <span className="text-slate-500 font-mono text-[10px]">
                            {selectedMsg.repliedAt ? new Date(selectedMsg.repliedAt).toLocaleString() : ''}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                          {selectedMsg.replyText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Reply Button Trigger */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsReplying(true);
                    setReplyError(null);
                    setReplyText(selectedMsg.replyText || '');
                  }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Real Email Reply to Visitor</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
              <Mail className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">Select a Message</h3>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">
                Click on any message in the list to review details, reply, check delivery statuses, or delete.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Explicit Server Reply Composer Modal */}
      {isReplying && selectedMsg && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleSendReply} className="max-w-xl w-full bg-slate-900 border border-emerald-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Send className="w-5 h-5 text-emerald-400" />
                <span>Send Actual Email Reply</span>
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsReplying(false);
                  setReplyError(null);
                }}
                className="text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>

            {replyError && (
              <div className="p-4 rounded-2xl bg-red-950/90 border border-red-500/60 space-y-1 text-red-200 text-xs">
                <div className="flex items-center gap-2 font-bold text-red-400">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Email Delivery Error</span>
                </div>
                <p className="leading-relaxed pl-6">{replyError}</p>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 font-semibold block">To (Visitor Email):</label>
                <input
                  type="email"
                  disabled
                  value={selectedMsg.senderEmail}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold block">Subject:</label>
                <input
                  type="text"
                  disabled
                  value={selectedMsg.subject?.startsWith('Re:') ? selectedMsg.subject : `Re: ${selectedMsg.subject || 'Portfolio Inquiry'}`}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold block">Message Body *</label>
                <textarea
                  required
                  rows={6}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Hi ${selectedMsg.senderName},\n\nThank you for reaching out regarding...`}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsReplying(false);
                  setReplyError(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sendingReply || !replyText.trim()}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 disabled:opacity-50 flex items-center gap-2"
              >
                {sendingReply ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Transmitting Email...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Reply Email</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal Confirmation Dialog */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-400">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Message?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete this message from your inbox? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/20"
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
