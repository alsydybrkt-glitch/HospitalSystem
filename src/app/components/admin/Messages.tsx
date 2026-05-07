import { useState } from 'react';
import { Search, Send, Inbox, Star, Archive, Trash2, Reply, Filter } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';




interface Message {
  id: string;
  from: string;
  fromRole: 'admin' | 'doctor' | 'patient' | 'staff';
  subject: string;
  preview: string;
  fullMessage: string;
  date: string;
  time: string;
  isRead: boolean;
  isStarred: boolean;
  category: 'inquiry' | 'complaint' | 'feedback' | 'appointment' | 'other';
}

const mockMessages: Message[] = [
  {
    id: '1',
    from: 'محمد عبدالله',
    fromRole: 'patient',
    subject: 'استفسار عن موعد',
    preview: 'أود الاستفسار عن إمكانية تغيير موعدي مع د. أحمد محمد...',
    fullMessage: 'أود الاستفسار عن إمكانية تغيير موعدي مع د. أحمد محمد المحدد يوم الخميس القادم إلى يوم آخر بسبب ظرف طارئ.',
    date: '2024-05-06',
    time: '14:30',
    isRead: false,
    isStarred: true,
    category: 'appointment',
  },
  {
    id: '2',
    from: 'سارة أحمد',
    fromRole: 'patient',
    subject: 'طلب نسخة من التقرير الطبي',
    preview: 'أحتاج نسخة من التقرير الطبي الخاص بزيارتي الأخيرة...',
    fullMessage: 'أحتاج نسخة من التقرير الطبي الخاص بزيارتي الأخيرة مع د. فاطمة علي بتاريخ 28/04/2024 لتقديمه للتأمين.',
    date: '2024-05-06',
    time: '13:15',
    isRead: false,
    isStarred: false,
    category: 'inquiry',
  },
  {
    id: '3',
    from: 'د. خالد سعيد',
    fromRole: 'doctor',
    subject: 'طلب تحديث صلاحيات',
    preview: 'أرجو تحديث صلاحياتي في النظام للوصول إلى سجلات المرضى...',
    fullMessage: 'أرجو تحديث صلاحياتي في النظام للوصول إلى سجلات المرضى في قسم العلاج الطبيعي حيث أنني بدأت العمل في هذا القسم أيضاً.',
    date: '2024-05-06',
    time: '12:00',
    isRead: true,
    isStarred: false,
    category: 'other',
  },
  {
    id: '4',
    from: 'فاطمة يوسف',
    fromRole: 'patient',
    subject: 'شكر وتقدير',
    preview: 'أود أن أشكر د. نورا حسن على الرعاية الممتازة...',
    fullMessage: 'أود أن أشكر د. نورا حسن على الرعاية الممتازة والاهتمام البالغ الذي تلقيته خلال زيارتي الأخيرة. خدمة رائعة وأطباء محترفون.',
    date: '2024-05-05',
    time: '16:45',
    isRead: true,
    isStarred: true,
    category: 'feedback',
  },
  {
    id: '5',
    from: 'علي حسن',
    fromRole: 'patient',
    subject: 'ملاحظة على الفاتورة',
    preview: 'لاحظت خطأ في الفاتورة رقم INV-2024-003...',
    fullMessage: 'لاحظت خطأ في الفاتورة رقم INV-2024-003 حيث تم احتساب مبلغ أكبر من المتفق عليه. أرجو المراجعة والتصحيح.',
    date: '2024-05-05',
    time: '15:20',
    isRead: true,
    isStarred: false,
    category: 'complaint',
  },
];

export function Messages() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'inquiry' | 'complaint' | 'feedback' | 'appointment' | 'other'>('all');
  const [filterRead, setFilterRead] = useState<'all' | 'read' | 'unread'>('all');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const filteredMessages = mockMessages.filter(message => {
    const matchesSearch = message.subject.includes(searchTerm) ||
                         message.from.includes(searchTerm) ||
                         message.preview.includes(searchTerm);
    const matchesCategory = filterCategory === 'all' || message.category === filterCategory;
    const matchesRead = filterRead === 'all' ||
                       (filterRead === 'read' && message.isRead) ||
                       (filterRead === 'unread' && !message.isRead);
    return matchesSearch && matchesCategory && matchesRead;
  });

  const unreadCount = mockMessages.filter(m => !m.isRead).length;
  const starredCount = mockMessages.filter(m => m.isStarred).length;

  const getCategoryLabel = (category: string) => {
    const labels = {
      inquiry: 'استفسار',
      complaint: 'شكوى',
      feedback: 'تقييم',
      appointment: 'موعد',
      other: 'أخرى',
    };
    return labels[category as keyof typeof labels];
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      inquiry: 'bg-primary/20 dark:bg-blue-900/30 text-primary',
      complaint: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
      feedback: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      appointment: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      other: 'bg-muted dark:bg-gray-700 text-muted-foreground',
    };
    return colors[category as keyof typeof colors];
  };

  const getRoleBadge = (role: string) => {
    const configs = {
      admin: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      doctor: 'bg-primary/20 dark:bg-blue-900/30 text-primary',
      patient: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      staff: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
    };
    const labels = {
      admin: 'مدير',
      doctor: 'طبيب',
      patient: 'مريض',
      staff: 'موظف',
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${configs[role as keyof typeof configs]}`}>
        {labels[role as keyof typeof labels]}
      </span>
    );
  };

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>الرسائل</>}
        description={<>إدارة التواصل مع المرضى والأطباء</>}
        action={(
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30">
                    <Send className="w-5 h-5" />
                    رسالة جديدة
                  </button>
        )}
      />

      {/* Stats Cards */}
      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Inbox className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">إجمالي الرسائل</div>
          </div>
          <div className="text-3xl font-bold">{mockMessages.length}</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">غير مقروءة</div>
          <div className="text-3xl font-bold">{unreadCount}</div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">مميزة</div>
          </div>
          <div className="text-3xl font-bold">{starredCount}</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">مقروءة</div>
          <div className="text-3xl font-bold">{mockMessages.length - unreadCount}</div>
        </div>
      </ResponsiveGrid>

      {/* Filters */}
      <AppCard>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="البحث في الرسائل..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as any)}
              className="px-4 py-3 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-xl text-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              <option value="all">كل الفئات</option>
              <option value="inquiry">استفسار</option>
              <option value="complaint">شكوى</option>
              <option value="feedback">تقييم</option>
              <option value="appointment">موعد</option>
              <option value="other">أخرى</option>
            </select>
          </div>

          {/* Read Filter */}
          <select
            value={filterRead}
            onChange={(e) => setFilterRead(e.target.value as any)}
            className="px-4 py-3 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-xl text-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="all">الكل</option>
            <option value="unread">غير مقروءة</option>
            <option value="read">مقروءة</option>
          </select>
        </div>
      </AppCard>

      {/* Messages List */}
      <ResponsiveGrid variant="sidebar">
        {/* Messages Sidebar */}
        <AppCard size="none" className="lg:col-span-1 overflow-hidden">
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => setSelectedMessage(message)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedMessage?.id === message.id
                    ? 'bg-primary/10 dark:bg-blue-900/20'
                    : 'hover:bg-accent hover:text-accent-foreground/30'
                } ${!message.isRead ? 'bg-primary/10/50 dark:bg-blue-900/10' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold text-foreground ${!message.isRead ? 'font-bold' : ''}`}>
                      {message.from}
                    </span>
                    {getRoleBadge(message.fromRole)}
                  </div>
                  {message.isStarred && (
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  )}
                </div>
                <div className={`text-sm mb-1 ${!message.isRead ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                  {message.subject}
                </div>
                <div className="text-sm text-muted-foreground mb-2 truncate">
                  {message.preview}
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(message.category)}`}>
                    {getCategoryLabel(message.category)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </AppCard>

        {/* Message Detail */}
        <AppCard className="lg:col-span-2">
          {selectedMessage ? (
            <div>
              {/* Message Header */}
              <div className="border-b border-border dark:border-border pb-4 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-2xl font-bold text-foreground">
                    {selectedMessage.subject}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-muted dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <Star className={`w-5 h-5 ${selectedMessage.isStarred ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`} />
                    </button>
                    <button className="p-2 hover:bg-muted dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <Archive className="w-5 h-5 text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{selectedMessage.from}</span>
                    {getRoleBadge(selectedMessage.fromRole)}
                  </div>
                  <span>•</span>
                  <span>{selectedMessage.date} {selectedMessage.time}</span>
                  <span>•</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${getCategoryColor(selectedMessage.category)}`}>
                    {getCategoryLabel(selectedMessage.category)}
                  </span>
                </div>
              </div>

              {/* Message Body */}
              <div className="mb-6">
                <p className="text-muted-foreground leading-relaxed">
                  {selectedMessage.fullMessage}
                </p>
              </div>

              {/* Reply Button */}
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors">
                  <Reply className="w-5 h-5" />
                  رد
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-muted dark:bg-gray-700 text-muted-foreground rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                  <Send className="w-5 h-5" />
                  إعادة توجيه
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Inbox className="w-16 h-16 text-gray-300 dark:text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                اختر رسالة لعرضها
              </h3>
              <p className="text-muted-foreground">
                حدد رسالة من القائمة لعرض محتواها
              </p>
            </div>
          )}
        </AppCard>
      </ResponsiveGrid>
    </PageContent>
  );
}
